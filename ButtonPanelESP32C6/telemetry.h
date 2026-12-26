#pragma once
#include <WebSocketsClient.h>
#include "gaggimate_state.h"

constexpr char GAGGIMATE_HOST[] = "gaggimate.local";
std::atomic<bool> telemetryEnabled{false};

std::atomic<uint32_t> telemetryEpoch{0};
portMUX_TYPE telemetryMux = portMUX_INITIALIZER_UNLOCKED;
struct Telemetry {
  float temperature = 0, pressure = 0;
  bool standby = false;
  bool brewValid = false, brewActive = false;
  bool temperatureValid = false, pressureValid = false, connected = false;
  uint32_t frameAt = 0, received = 0, epoch = 0, stream = 0;
};
Telemetry telemetry;

Telemetry telemetrySnapshot() {
  portENTER_CRITICAL(&telemetryMux);
  Telemetry copy = telemetry;
  portEXIT_CRITICAL(&telemetryMux);
  return copy;
}
// Only this task owns the socket. Network stalls never block physical controls.
void telemetryTask(void *) {
  WebSocketsClient ws;
  GaggimateState state;
  bool running = false, connected = false;
  uint32_t epoch = 0, stream = 0, lastFrame = 0;
  auto publish = [&]() {
    const uint32_t now = millis();
    Telemetry next;
    next.temperature = state.temperature; next.pressure = state.pressure;
    next.connected = connected && now-lastFrame < 5000;
    next.temperatureValid = next.connected && state.healthy(now) && state.temperatureValid && now-state.temperatureAt < 5000;
    next.pressureValid = next.connected && state.healthy(now) && state.pressureValid && now-state.pressureAt < 5000;
    next.brewValid = next.connected && state.healthy(now) && state.processFresh(now) && state.brewKnown;
    next.brewActive = state.brewActive;
    next.frameAt = lastFrame; next.standby = next.connected && state.standby(now); next.received = state.processAt;
    next.epoch = epoch; next.stream = stream;
    portENTER_CRITICAL(&telemetryMux); telemetry = next; portEXIT_CRITICAL(&telemetryMux);
  };
  ws.onEvent([&](WStype_t type, uint8_t *payload, size_t length) {
    if (type == WStype_CONNECTED || type == WStype_DISCONNECTED) {
      connected = type == WStype_CONNECTED;
      state = GaggimateState{}; lastFrame = 0; ++stream; publish();
    } else if (type == WStype_TEXT && length <= 8192) {
      DynamicJsonDocument doc(12288);
      if (!deserializeJson(doc, payload, length) && state.merge(doc.as<JsonObjectConst>(), millis())) {
        lastFrame = millis(); publish();
      }
    }
  });
  for (;;) {
    const uint32_t currentEpoch = telemetryEpoch.load();
    const bool enabled = telemetryEnabled.load() && WiFi.status() == WL_CONNECTED;
    if (running && (!enabled || epoch != currentEpoch)) {
      ws.disconnect(); running = false; connected = false; state = GaggimateState{}; ++stream; publish();
    }
    if (enabled && !running) {
      epoch = currentEpoch; state = GaggimateState{};
      ws.begin(GAGGIMATE_HOST, 80, "/ws", "");
      ws.setReconnectInterval(3000); ws.enableHeartbeat(15000, 3000, 2);
      running = true;
    }
    if (running) { ws.loop(); publish(); }
    // Read status only: Gaggimate controls its own startup heating mode.
    vTaskDelay(pdMS_TO_TICKS(20));
  }
}

String telemetryJson(bool enabled) {
  const Telemetry s = telemetrySnapshot();
  const bool fresh = enabled && s.epoch == telemetryEpoch.load() && millis()-s.frameAt < 5000;
  return String("{\"temperature\":") +
    (fresh && s.temperatureValid ? String(s.temperature, 1) : String("null")) +
    ",\"pressure\":" + (fresh && s.pressureValid ? String(s.pressure, 2) : String("null")) +
    ",\"connected\":" + (fresh && s.connected ? "true" : "false") +
    ",\"standby\":" + (fresh && s.standby ? "true" : "false") + "}";
}
