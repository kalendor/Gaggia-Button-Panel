#include <Arduino.h>
#include <esp_system.h>
#include <driver/gpio.h>
#include <WiFi.h>
#include <WebServer.h>
#define ESPALEXA_NO_SUBPAGE
#define ESPALEXA_MAXDEVICES 1
#include <Espalexa.h>
#include <ESPmDNS.h>
#include <Update.h>
#include <mbedtls/sha256.h>
#include <esp_ota_ops.h>

#include <ArduinoJson.h>
#include <atomic>
#include "telemetry.h"
#include "config.h"
#include "usb_setup.h"
#include "web_page.h"

#if !defined(ARDUINO_XIAO_ESP32C6)
#error Select the XIAO_ESP32C6 board in Arduino IDE.
#endif

// This build targets the nine-PC817C board, not direct relay-input wiring.
static_assert(POWER_RELAY == 18 && BREW_RELAY == 17 && STEAM_RELAY == 19,
              "Nine-opto board requires D10/GPIO18, D7/GPIO17, D8/GPIO19");
static_assert(RELAY_ACTIVE_HIGH && LED_ACTIVE_HIGH,
              "ESP outputs drive optocoupler LEDs HIGH; relay module selectors must be LOW");

struct Button {
  uint8_t pin;
  bool stable = HIGH;
  bool last = HIGH;
  uint32_t changed = 0;
};
Button powerButton{POWER_BUTTON}, brewButton{BREW_BUTTON}, steamButton{STEAM_BUTTON};
bool powerState = false;
bool maintenanceMode = false;
const char *lastOffReason = "boot";
uint32_t brewStarted = 0;
bool brewSeenActive = false;
uint8_t brewInactiveSamples = 0;
uint32_t brewLastSample = 0, brewLastValid = 0;
uint32_t brewStream = 0;

uint8_t activeFunction = 0; // 0 idle, 1 brew, 2 steam
uint32_t lastActivity = 0, steamStarted = 0, lastReconnect = 0;
bool networkReady = false, mdnsReady = false;
WebServer server(80);
Espalexa alexa;
bool alexaStarted = false, alexaConnected = false;
uint32_t alexaRetryAt = 0;
bool updateLocked = false, uploadComplete = false, rebootPending = false;
bool acceptingFirmware = false;
uint32_t uploadTouched = 0, rebootAt = 0;
mbedtls_sha256_context otaHash{};
String expectedHash;
size_t expectedFirmwareSize = 0;
String uploadError;
size_t otaBytes = 0, otaLogBytes = 0;
uint32_t otaStarted = 0, otaMaxWriteMs = 0;
const char *otaStage = "idle";
void logOta(const char *stage) {
  otaStage = stage;
  Serial.printf("[OTA] %s bytes=%u expected=%u elapsed=%lu maxWrite=%lu heap=%u rssi=%d wifi=%d error=%u\n",
    stage, (unsigned)otaBytes, (unsigned)expectedFirmwareSize,
    (unsigned long)(millis()-otaStarted), (unsigned long)otaMaxWriteMs,
    ESP.getFreeHeap(), WiFi.RSSI(), (int)WiFi.status(), Update.getError());
}

void releaseUpdateLock() {
  mbedtls_sha256_free(&otaHash);
  expectedHash = "";
  if (Update.isRunning()) Update.abort();
  for (Button *button : {&powerButton, &brewButton, &steamButton}) {
    button->stable = button->last = digitalRead(button->pin);
    button->changed = millis();
  }
  updateLocked = false;
  acceptingFirmware = false;
}

void writeOutput(uint8_t pin, bool on, bool activeHigh) {
  digitalWrite(pin, on == activeHigh ? HIGH : LOW);
}

void initializeOutputOff(uint8_t pin, bool activeHigh) {
  const uint32_t offLevel = activeHigh ? 0 : 1;
  // Arduino 3.x ignores digitalWrite before pinMode. Preload the hardware
  // output latch directly, then enable GPIO output and reaffirm OFF.
  // This cannot suppress ROM/bootloader activity before setup() runs.
  gpio_set_level(static_cast<gpio_num_t>(pin), offLevel);
  pinMode(pin, OUTPUT);
  digitalWrite(pin, offLevel);
}

void updateOutputs() {
  // Release the previous function before energizing its replacement.
  if (!powerState || activeFunction != 1) writeOutput(BREW_RELAY, false, RELAY_ACTIVE_HIGH);
  if (!powerState || activeFunction != 2) writeOutput(STEAM_RELAY, false, RELAY_ACTIVE_HIGH);
  writeOutput(POWER_RELAY, powerState, RELAY_ACTIVE_HIGH);
  if (powerState && activeFunction == 1) writeOutput(BREW_RELAY, true, RELAY_ACTIVE_HIGH);
  if (powerState && activeFunction == 2) writeOutput(STEAM_RELAY, true, RELAY_ACTIVE_HIGH);
  writeOutput(POWER_LED, powerState, LED_ACTIVE_HIGH);
  writeOutput(BREW_LED, powerState && activeFunction == 1, LED_ACTIVE_HIGH);
  writeOutput(STEAM_LED, powerState && activeFunction == 2, LED_ACTIVE_HIGH);
}

void setPower(bool on, const char *source) {
  if (on && updateLocked) return;
  // Repeated remote ON requests must not defeat the inactivity timer.
  if (on == powerState) return;
  if (!on) lastOffReason = source;
  powerState = on;
  telemetryEnabled.store(false);
  // Gaggimate owns its startup heating mode; the panel only switches power.
  telemetryEpoch.fetch_add(1);
  maintenanceMode = false;
  activeFunction = 0;

  brewSeenActive = false;
  brewInactiveSamples = 0;
  steamStarted = 0;
  lastActivity = millis();
  updateOutputs();
  if (alexa.getDevice(0)) alexa.getDevice(0)->setValue(powerState ? 255 : 0);
  Serial.printf("Power %s via %s\n", on ? "ON" : "OFF", source);
}



void alexaPower(EspalexaDevice *device) {
  const auto property = device->getLastChangedProperty();
  if (!updateLocked && (property == EspalexaDeviceProperty::on || property == EspalexaDeviceProperty::off))
    setPower(property == EspalexaDeviceProperty::on, "Alexa");
  // Reflect actual power, including rejected commands during firmware updates.
  device->setValue(powerState ? 255 : 0);
}

bool buttonPressed(Button &button) {
  bool reading = digitalRead(button.pin);
  uint32_t now = millis();
  if (reading != button.last) {
    button.last = reading;
    button.changed = now;
  }
  if (now - button.changed >= 40 && reading != button.stable) {
    button.stable = reading;
    return reading == LOW;
  }
  return false;
}

bool inStandby() {
  const Telemetry t = telemetrySnapshot();
  return t.epoch == telemetryEpoch.load() && t.standby && millis()-t.frameAt < 5000;
}

void toggleFunction(uint8_t function) {
  if (function == 1 && activeFunction != 1 && inStandby()) return;
  activeFunction = activeFunction == function ? 0 : function;
  // Keep the WebSocket open. Ignore process frames predating this press.
  brewStarted = millis();
  brewStream = telemetrySnapshot().stream;
  brewSeenActive = false;
  brewInactiveSamples = 0;
  brewLastSample = 0;
  brewLastValid = millis();
  steamStarted = activeFunction == 2 ? millis() : 0;
  lastActivity = millis();
  updateOutputs();
}

void serviceBrewCompletion() {
  if (!powerState || activeFunction != 1 || updateLocked) return;
  const Telemetry sample = telemetrySnapshot();
  const uint32_t now = millis();
  const char *reason = nullptr;
  if (now - brewStarted >= BREW_LIMIT_MS) reason = "time limit";
  else if (inStandby()) reason = "standby";
  else if (brewSeenActive && now - brewLastValid >= BREW_FEEDBACK_MS) reason = "lost feedback";
  else {
    if (sample.stream != brewStream || !sample.brewValid) {
      brewStream = sample.stream;
      brewInactiveSamples = 0;
    }
    if (!sample.brewValid || sample.epoch != telemetryEpoch.load() ||
        sample.received == brewLastSample || now - sample.received >= 5000 ||
        now - sample.received >= now - brewStarted) return;
    brewLastSample = sample.received;
    brewLastValid = now;
    if (sample.brewActive) {
      brewSeenActive = true;
      brewInactiveSamples = 0;
    } else if (brewSeenActive && ++brewInactiveSamples >= 2) reason = "shot finished";
    else if (!brewSeenActive && now - brewStarted >= BREW_FEEDBACK_MS) reason = "no shot detected";
  }
  if (reason) {
    toggleFunction(1);
    Serial.printf("Brew released: %s\n", reason);
  }
}

void serviceControls() {
  // Sample all buttons even while OFF so stale presses cannot start brewing.
  bool powerPressed = buttonPressed(powerButton);
  bool brewPressed = buttonPressed(brewButton);
  bool steamPressed = buttonPressed(steamButton);
  if (updateLocked) return;
  if (powerPressed) setPower(!powerState, "button");
  if (powerState && !powerPressed) {
    if (brewPressed) toggleFunction(1);
    else if (steamPressed) toggleFunction(2);
  }
  serviceBrewCompletion();
  uint32_t now = millis();
  if (powerState && !maintenanceMode && now - lastActivity >= AUTO_OFF_MS) setPower(false, "inactivity");
  if (activeFunction == 2 && now - steamStarted >= STEAM_OFF_MS) {
    activeFunction = 0;
    updateOutputs();
  }
}

void sendStatus() {
  uint32_t elapsed = millis() - lastActivity;
  uint32_t remaining = powerState && elapsed < AUTO_OFF_MS ? (AUTO_OFF_MS - elapsed) / 1000 : 0;
  String json = String("{\"usbWifi\":") + (*PanelUSB::saved.ssid ? "true" : "false") + ",\"power\":" + (powerState ? "true" : "false") +
    ",\"function\":\"" + (activeFunction == 1 ? "brew" : activeFunction == 2 ? "steam" : "idle") +
    "\",\"remainingSeconds\":" + String(remaining) +
    ",\"updating\":" + (updateLocked ? "true" : "false") +
    ",\"maintenance\":" + (maintenanceMode ? "true" : "false") +
    ",\"autoOffSeconds\":" + String(AUTO_OFF_MS / 1000) +
    ",\"telemetry\":" + telemetryJson(powerState && !updateLocked) +
    ",\"lastOffReason\":\"" + String(lastOffReason) + "\",\"version\":\"" + PANEL_VERSION + "\",\"maxFirmwareBytes\":" +
    String(esp_ota_get_next_update_partition(nullptr) ? esp_ota_get_next_update_partition(nullptr)->size : 0) + "}";
  server.sendHeader("Cache-Control", "no-store");
  server.send(200, "application/json", json);
}

void receiveFirmware() {
  HTTPUpload &upload = server.upload();
  uploadTouched = millis();
  if (upload.status == UPLOAD_FILE_START) {
    otaBytes = otaLogBytes = 0; otaStarted = millis(); otaMaxWriteMs = 0;
    server.client().setTimeout(30000); // Allow pauses in a firmware upload without changing other requests.
    logOta("start");
    acceptingFirmware = false;
    // Require the panel request header before allocating or writing flash.
    if (server.header("X-Panel-Request") != "1") return;
    if (updateLocked) { uploadError = "An update is already in progress or contains multiple files."; return; }
    uploadError = "";
    uploadComplete = false;
    if (powerState) { uploadError = "Turn the machine off before updating."; return; }
    String length = server.header("X-Firmware-Size");
    expectedFirmwareSize = 0;
    if (!length.length() || length.length() > 8) { uploadError = "Invalid firmware size."; return; }
    for (size_t i = 0; i < length.length(); ++i) {
      if (length[i] < '0' || length[i] > '9') { uploadError = "Invalid firmware size."; return; }
      expectedFirmwareSize = expectedFirmwareSize * 10 + (length[i] - '0');
    }
    const esp_partition_t *partition = esp_ota_get_next_update_partition(nullptr);
    if (!partition || expectedFirmwareSize < 32 || expectedFirmwareSize > partition->size ||
        upload.name != "firmware" || !upload.filename.endsWith(".bin")) {
      uploadError = "Choose an application firmware.bin that fits the OTA slot."; return;
    }
    expectedHash = server.header("X-Firmware-SHA256");
    {
      if (expectedHash.length()!=64) {uploadError="Invalid checksum."; return;}
      mbedtls_sha256_init(&otaHash);
      if (mbedtls_sha256_starts(&otaHash,0)!=0) {uploadError="Checksum unavailable."; return;}
    }
    updateLocked = true;
    updateOutputs();
    logOta("begin");
    if (!Update.begin(expectedFirmwareSize, U_FLASH)) {
      logOta("begin-failed");
      uploadError = "Cannot start firmware update.";
      releaseUpdateLock();
    }
    if (updateLocked && !uploadError.length()) acceptingFirmware = true;
  } else if (upload.status == UPLOAD_FILE_WRITE && acceptingFirmware && updateLocked && !uploadError.length()) {
    const uint32_t writeStarted = millis();
    const size_t written = uploadComplete ? 0 : Update.write(upload.buf, upload.currentSize);
    if (expectedHash.length() && mbedtls_sha256_update(&otaHash,upload.buf,written)!=0)
      uploadError="Checksum calculation failed.";
    otaBytes += written;
    otaMaxWriteMs = max(otaMaxWriteMs, millis()-writeStarted);
    if (otaBytes-otaLogBytes >= 32768) { otaLogBytes = otaBytes; logOta("writing"); }
    if (uploadComplete || written != upload.currentSize) {
      logOta("write-failed");
      uploadError = "Invalid image or flash write failed.";
      if (Update.isRunning()) Update.abort();
    }
  } else if (upload.status == UPLOAD_FILE_END && acceptingFirmware && updateLocked && !uploadError.length()) {
    logOta("file-end");
    if (upload.totalSize != expectedFirmwareSize) uploadError = "Incomplete firmware upload.";
    else uploadComplete = true; // Commit only after the entire HTTP request completes.
  } else if (upload.status == UPLOAD_FILE_ABORTED && updateLocked && !rebootPending) {
    logOta("aborted");
    uploadError = "Upload interrupted. Previous firmware retained.";
    releaseUpdateLock();
  }
}

void finishFirmware() {
  logOta("http-finish");
  if (server.header("X-Panel-Request") != "1") { server.send(403, "text/plain", "Missing request header"); return; }
  if (rebootPending) { server.send(409, "text/plain", "Restart pending"); return; }
  if (!updateLocked || !uploadComplete || uploadError.length()) {
    releaseUpdateLock();
    server.send(400, "text/plain", uploadError.length() ? uploadError : "No complete firmware received.");
    return;
  }
  if (expectedHash.length()) {
    uint8_t digest[32];
    char hex[65];
    bool ok=mbedtls_sha256_finish(&otaHash,digest)==0;
    if (ok) for (size_t i=0;i<32;i++) snprintf(hex+2*i,3,"%02x",digest[i]);
    if (!ok || !expectedHash.equalsIgnoreCase(hex)) {
      releaseUpdateLock();
      server.send(400,"text/plain","Checksum mismatch. Previous firmware retained.");
      return;
    }
    mbedtls_sha256_free(&otaHash);
  }
  if (!Update.end()) {
    releaseUpdateLock();
    server.send(400, "text/plain", "Firmware validation failed. Previous firmware retained.");
    return;
  }
  logOta("committed");
  rebootPending = true;
  rebootAt = millis();
  server.sendHeader("Connection", "close");
  server.send(200, "text/plain", "Firmware installed. Restarting with machine off.");
}


void setupNetwork() {
  if (!*WIFI_SSID && !*PanelUSB::saved.ssid) {
    Serial.println("Wi-Fi disabled: configure SSID.");
    return;
  }
  const char *headers[] = {"X-Panel-Request", "X-Firmware-Size","X-Firmware-SHA256"};
  server.collectHeaders(headers, 3);
  server.on("/", HTTP_GET, []() {
    server.sendHeader("Cache-Control", "no-store");
    server.sendHeader("X-Frame-Options", "DENY");
    server.send(200, "text/html", PAGE);
  });
  server.on("/api/status", HTTP_GET, []() { sendStatus(); });
  server.on("/api/ota-diagnostic", HTTP_GET, []() {
    String json = String("{\"stage\":\"") + otaStage + "\",\"bytes\":" + String(otaBytes) +
      ",\"expected\":" + String(expectedFirmwareSize) + ",\"maxWriteMs\":" + String(otaMaxWriteMs) +
      ",\"uptimeMs\":" + String(millis()) + ",\"resetReason\":" + String((int)esp_reset_reason()) +
      ",\"rssi\":" + String(WiFi.RSSI()) + ",\"heap\":" + String(ESP.getFreeHeap());
    json += ",\"updateError\":" + String(Update.getError()) + "}";
    server.sendHeader("Cache-Control", "no-store"); server.send(200,"application/json",json);
  });
  server.on("/api/update", HTTP_POST, finishFirmware, receiveFirmware);
  server.on("/api/maintenance", HTTP_POST, []() {
      if (server.header("X-Panel-Request") != "1") {
      server.send(403, "text/plain", "Missing request header"); return;
    }
    if (updateLocked || !powerState) {
      server.send(409, "text/plain", "Maintenance requires power on and no firmware update."); return;
    }
    String state = server.arg("state");
    if (state != "on" && state != "off") {
      server.send(400, "text/plain", "state must be on or off"); return;
    }
    bool enabled = state == "on";
    if (maintenanceMode && !enabled) lastActivity = millis();
    maintenanceMode = enabled;
    sendStatus();
  });
  server.on("/api/function", HTTP_POST, []() {
      if (server.header("X-Panel-Request") != "1") {
      server.send(403, "text/plain", "Missing request header"); return;
    }
    if (updateLocked || !powerState) {
      server.send(409, "text/plain", "Requires power on and no firmware update."); return;
    }
    String name = server.arg("function"), state = server.arg("state");
    if ((name != "brew" && name != "steam") || (state != "on" && state != "off")) {
      server.send(400, "text/plain", "Invalid function or state"); return;
    }
    uint8_t requested = name == "brew" ? 1 : 2;
    if (requested == 1 && state == "on" && activeFunction != 1 && inStandby()) {
      server.send(409, "text/plain", "Wake Gaggimate before brewing."); return;
    }
    // Explicit ON/OFF makes retries safe and avoids stopping a different function.
    if ((state == "on" && activeFunction != requested) ||
        (state == "off" && activeFunction == requested)) toggleFunction(requested);
    sendStatus();
  });
  server.on("/api/power", HTTP_POST, []() {
      if (updateLocked) { server.send(409, "text/plain", "Firmware update in progress"); return; }
    // Custom header blocks cross-origin form submissions; no CORS is enabled.
    if (server.header("X-Panel-Request") != "1") {
      server.send(403, "text/plain", "Missing request header"); return;
    }
    String state = server.arg("state");
    if (state != "on" && state != "off") {
      server.send(400, "text/plain", "state must be on or off"); return;
    }
    setPower(state == "on", "web");
    sendStatus();
  });
  alexa.addDevice("Gaggia", alexaPower, EspalexaDeviceType::onoff, 0);
  server.onNotFound([]() {
    // Only the Hue namespace reaches Espalexa; panel API routes retain their own request validation.
    const String uri = server.uri();
    if (alexaStarted && ((uri == "/api" && server.method() == HTTP_POST) ||
        (uri.startsWith("/api/2WLEDHardQrI3WHYTHoMcXHgEspsM8ZZRpSKtBQr") &&
         (server.method() == HTTP_GET || server.method() == HTTP_PUT)))) {
      if (updateLocked) { server.send(503, "text/plain", "Firmware update in progress"); return; }
      if (alexa.handleAlexaApiCall(uri, server.arg("plain"))) return;
    }
    server.send(404, "text/plain", "Not found");
  });
  WiFi.mode(WIFI_STA);
  WiFi.setHostname(HOSTNAME);
  WiFi.setAutoReconnect(true);
  WiFi.setSleep(false);
  if (*WIFI_SSID) WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  else if (WiFi.status()!=WL_CONNECTED) WiFi.begin(PanelUSB::saved.ssid,PanelUSB::saved.pass);
  lastReconnect = millis();
  networkReady = true;
  server.begin();
}

void setup() {
  // First application action: preload OFF before enabling each output.
  for (uint8_t pin : {POWER_RELAY, BREW_RELAY, STEAM_RELAY}) {
    initializeOutputOff(pin, RELAY_ACTIVE_HIGH);
  }
  for (uint8_t pin : {POWER_LED, BREW_LED, STEAM_LED}) {
    initializeOutputOff(pin, LED_ACTIVE_HIGH);
  }
  for (Button *button : {&powerButton, &brewButton, &steamButton}) {
    pinMode(button->pin, INPUT_PULLUP);
    button->stable = button->last = digitalRead(button->pin);
    button->changed = millis();
  }
  Serial.begin(115200);
  Serial.printf("[BOOT] version=%s resetReason=%d heap=%u\n", PANEL_VERSION, (int)esp_reset_reason(), ESP.getFreeHeap());
  pinMode(3, OUTPUT); // XIAO RF switch enable
  digitalWrite(3, LOW);
  pinMode(14, OUTPUT);
  digitalWrite(14, EXTERNAL_ANTENNA ? HIGH : LOW);
  updateOutputs();
  WiFi.persistent(false);
  PanelUSB::load();
  setupNetwork();
  if (networkReady) xTaskCreate(telemetryTask, "telemetry", 8192, nullptr, 1, nullptr);
}

void loop() {
  if (rebootPending && millis() - rebootAt >= 1500) ESP.restart();
  if (updateLocked && !rebootPending && millis() - uploadTouched >= 30000) releaseUpdateLock();
  serviceControls();
  PanelUSB::service(powerState || updateLocked);
  if (!networkReady && *PanelUSB::saved.ssid) {
    setupNetwork();
    xTaskCreate(telemetryTask, "telemetry", 8192, nullptr, 1, nullptr);
  }
  if (networkReady) {

    if (WiFi.status() == WL_CONNECTED) {
      if (!mdnsReady) {
        mdnsReady = MDNS.begin(HOSTNAME);
        if (mdnsReady) MDNS.addService("http", "tcp", 80);
      }
      if (!alexaConnected && (alexaRetryAt == 0 || millis() - alexaRetryAt >= 5000)) {
        alexaRetryAt = millis();
        alexaConnected = alexaStarted ? alexa.reconnectUdp() : alexa.begin(&server);
        if (alexaConnected) alexaStarted = true;
      }
      if (alexaStarted) alexa.loop();
      else server.handleClient();
    } else {
      alexaConnected = false;
      if (mdnsReady) { MDNS.end(); mdnsReady = false; }
      if (!PanelUSB::joining && millis()-lastReconnect >= 30000) { lastReconnect = millis(); WiFi.reconnect(); }

    }
  }
  serviceControls();
  telemetryEnabled.store(powerState && !updateLocked);
  delay(1);
}

