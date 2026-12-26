Based on Links2004/arduinoWebSockets 2.6.1, preserving its original license.
Source: https://github.com/Links2004/arduinoWebSockets/tree/2.6.1

Local change: WebSockets.h wraps the ESP32 TLS include and SSL definitions
in `#ifndef WEBSOCKETS_NO_TLS`. PlatformIO defines that flag because this panel
only connects to local ws://gaggimate.local/ws. This avoids linking unused TLS
code into the existing 1.25 MiB OTA slot. Default library behavior is unchanged
when the flag is absent. Client/server SSL cleanup and server SSL initialization
also use HAS_SSL guards so plain ESP32 builds compile. No protocol changes.
