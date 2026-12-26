#pragma once
#if __has_include("wifi_private.h")
#include "wifi_private.h"
#else
constexpr char WIFI_SSID[] = "";
constexpr char WIFI_PASSWORD[] = "";
#endif
constexpr char HOSTNAME[] = "gaggia";

// ESP HIGH drives PC817C inputs. Set all four relay selectors to LOW.
constexpr char PANEL_VERSION[] = "5.0.2";
constexpr uint32_t BREW_LIMIT_MS = 120000;
constexpr uint32_t BREW_FEEDBACK_MS = 10000;
constexpr bool RELAY_ACTIVE_HIGH = true;
constexpr bool LED_ACTIVE_HIGH = true;
constexpr bool EXTERNAL_ANTENNA = false;

// XIAO board labels, NOT raw GPIO numbers. D6/D9 are left unused.
constexpr uint8_t POWER_BUTTON = D0;
constexpr uint8_t BREW_BUTTON = D1;
constexpr uint8_t STEAM_BUTTON = D2;
constexpr uint8_t POWER_LED = D3;
constexpr uint8_t BREW_LED = D4;
constexpr uint8_t STEAM_LED = D5;
constexpr uint8_t POWER_RELAY = D10;
constexpr uint8_t BREW_RELAY = D7;
constexpr uint8_t STEAM_RELAY = D8;

constexpr uint32_t AUTO_OFF_MS = 45UL * 60UL * 1000UL;
constexpr uint32_t STEAM_OFF_MS = 7UL * 60UL * 1000UL;

