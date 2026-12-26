#pragma once
#include <ArduinoJson.h>
#include <stdint.h>
#include <math.h>
#include <string.h>

// Status frames are partial: absent retains a value, null invalidates it.
struct GaggimateState {
  float temperature = 0, pressure = 0;
  bool temperatureValid = false, pressureValid = false;
  bool modeKnown = false, ready = false, processKnown = false, processActive = false;
  bool brewActive = false, brewKnown = false, linkKnown = false, linkUp = false;
  int mode = -1;
  uint32_t temperatureAt = 0, pressureAt = 0, modeAt = 0;
  uint32_t readyAt = 0, processAt = 0, linkAt = 0;
  static bool number(JsonVariantConst v, float &out) {
    if (v.isNull() || v.is<bool>() || !v.is<float>()) return false;
    out = v.as<float>(); return isfinite(out);
  }
  bool merge(JsonObjectConst doc, uint32_t now) {
    if (strcmp(doc["tp"] | "", "evt:status") != 0) return false;
    if (doc.containsKey("ct")) { temperatureValid = number(doc["ct"], temperature); temperatureAt = now; }
    if (doc.containsKey("pr")) { pressureValid = number(doc["pr"], pressure); pressureAt = now; }
    if (doc.containsKey("m")) {
      modeKnown = doc["m"].is<int>() && !doc["m"].is<bool>();
      mode = modeKnown ? doc["m"].as<int>() : -1; modeAt = now;
    }
    if (doc.containsKey("sys")) {
      ready = strcmp(doc["sys"]["s"] | "", "ready") == 0; readyAt = now;
    }
    if (doc.containsKey("lnk")) {
      linkKnown = true; linkAt = now;
      const char *link = doc["lnk"] | "";
      linkUp = strcmp(link, "ble") == 0 || strcmp(link, "uart") == 0;
    }
    if (doc.containsKey("process")) {
      JsonVariantConst p = doc["process"];
      processKnown = p.isNull() || (p.is<JsonObjectConst>() &&
        (p["a"].is<bool>() || (p["a"].is<int>() && (p["a"].as<int>() == 0 || p["a"].as<int>() == 1))));
      processActive = processKnown && !p.isNull() && p["a"].as<bool>();
      const char *stage = p["s"] | "";
      brewActive = processActive && (strcmp(stage, "brew") == 0 || strcmp(stage, "infusion") == 0);
      brewKnown = processKnown && (!processActive || brewActive || strcmp(stage, "grind") == 0);
      processAt = now;
    }
    return true;
  }
  bool healthy(uint32_t now) const {
    return ready && now-readyAt < 20000 && linkKnown && linkUp && now-linkAt < 5000;
  }
  bool processFresh(uint32_t now) const { return processKnown && now-processAt < 5000; }
  bool standby(uint32_t now) const {
    return healthy(now) && modeKnown && mode == 0 && now-modeAt < 20000;
  }
};
