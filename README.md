# Gaggia front panel controller · 5.0

A three-button controller for a Gaggia Classic E24 with GaggiMate Pro. A Seeed Studio XIAO ESP32-C6 latches the switches through relays and reads GaggiMate status over a local WebSocket to release brew after a shot.

**[Open the illustrated build guide](https://kalendor.github.io/Gaggia-Button-Panel/)** · [Parts](docs/parts.csv) · [Placement](docs/01-components-symbols.svg) · [Jumpers](docs/02-connections-symbols.svg) · [Hole map](docs/holes.csv)

![Panel illustration](docs/panel.svg)

## Before building

This project targets the nine-PC817C D10 layout. Power drives IN1 and IN4 together, brew drives IN2 and steam drives IN3. Use LOW-trigger module inputs through the optocouplers. Verify actual LED and relay input currents, combined operation, reset behavior and rail polarity on an isolated low-voltage bench with all relay loads disconnected. The grounds are shared. No mains on the prototype board. Use a qualified technician for machine integration and retain all protective devices. Never leave heating unattended.

## Firmware

Open the repository root in PlatformIO. Physical controls work with blank Wi-Fi settings. For networking create the ignored file `ButtonPanelESP32C6/wifi_private.h` locally.

```cpp
constexpr char WIFI_SSID[] = "YOUR_WIFI_NAME";
constexpr char WIFI_PASSWORD[] = "YOUR_WIFI_PASSWORD";
```

**Network access is unauthenticated, including OTA and machine controls.** Restrict the panel to trusted devices. Keep private headers and firmware binaries out of public repositories.

Build with `pio run -e seeed_xiao_esp32c6`. For the first installation, connect the loose XIAO by USB only and run `pio run -e seeed_xiao_esp32c6 -t upload`. The dashboard is at http://gaggia.local and listens for machine status via ws://gaggimate.local/ws. See the guide for testing, standby behavior, timeout limits and wireless updates.

## Project files

- `ButtonPanelESP32C6/` contains the application, Milano dashboard and status parser.
- `lib/` includes locally adapted Espalexa and WebSockets sources with upstream licenses and patch notes. PlatformIO installs ArduinoJson.
- `docs/` is the static site. Open index.html locally or serve the folder with GitHub Pages. Checklist progress stays in your browser.

Independent community project. No affiliation with Gaggia or GaggiMate.
