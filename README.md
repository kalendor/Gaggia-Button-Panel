# Gaggia front panel controller · 5.0

A three-button controller for a Gaggia Classic E24 with GaggiMate Pro. A Seeed Studio XIAO ESP32-C6 latches the switches through relays and reads GaggiMate status over a local WebSocket to release brew after a shot.

**[Open the illustrated build guide](https://kalendor.github.io/Gaggia-Button-Panel/)** · [Parts](docs/parts.csv) · [Placement](docs/01-components-symbols.svg) · [Jumpers](docs/02-connections-symbols.svg) · [Hole map](docs/holes.csv)

![Gaggia Classic front panel](docs/panel.svg)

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

## Browser installer

[Flash a loose XIAO ESP32-C6 over USB](https://kalendor.github.io/Gaggia-Button-Panel/#install) in desktop Chrome or Edge. Disconnect machine and external power first. The public 5.0 image supports optional Improv Serial setup. USB Wi-Fi settings are stored in NVS and survive normal app updates. Erasing the device clears them. Compiled credentials override USB provisioning.

The site hosts [ESP Web Tools 10.5.2](https://www.npmjs.com/package/esp-web-tools/v/10.5.2) from the upstream dist/web bundle with its Apache 2.0 license. The manifest targets only ESP32-C6. Rebuild the public images only from a clean release tree without wifi_private.h. Never publish personal builds. Keep the bootloader, partition table, boot_app0 and application matched to the same framework and build. **Hardware tested.** The project maintainer successfully installed firmware 5.0 through the browser and connected the XIAO ESP32-C6 to Wi-Fi using the installer.

## Dashboard updates from 5.0.1

Open Firmware update at http://gaggia.local and check for updates. The browser retrieves the public manifest and transfers the application with the machine off. Leave the page open until restart. The ESP32 validates SHA-256 before committing. This is a transfer integrity check, not a signature or access control. Use a trusted LAN. A build with private credentials saves them to panelwifi in NVS so they survive installing a public image without erasing.

For release maintainers, build in a clean checkout without a private header. Publish the new application and manifest together. Use a three-part numeric version matching PANEL_VERSION. Set ota.target to xiao-esp32c6-nine-opto-d10, ota.bytes to the exact firmware.bin length and ota.sha256 to its lowercase SHA-256 digest. Never publish the personalized image.
