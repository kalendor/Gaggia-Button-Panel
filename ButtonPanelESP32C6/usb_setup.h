#pragma once
#include <Preferences.h>

// Improv Serial v1. Only the public build accepts configuration over USB.
// The saved credentials are one NVS record and never printed to the console.
namespace PanelUSB {
struct Credentials { char ssid[33]; char pass[65]; };
Credentials saved{}, pending{};
bool joining=false, scanning=false;
uint32_t started=0;
void load() {
  Preferences prefs;
  // A private build can move to the public image without losing its network.
  if (*WIFI_SSID) {
    if (strlen(WIFI_SSID)>32 || strlen(WIFI_PASSWORD)>64) return;
    Credentials configured{};
    strcpy(configured.ssid,WIFI_SSID);
    strcpy(configured.pass,WIFI_PASSWORD);
    if (prefs.begin("panelwifi",false)) {
      Credentials existing{};
      if ((prefs.getBytesLength("wifi")==sizeof(existing) &&
           prefs.getBytes("wifi",&existing,sizeof(existing))==sizeof(existing) &&
           memcmp(&existing,&configured,sizeof(existing))==0) ||
          prefs.putBytes("wifi",&configured,sizeof(configured))==sizeof(configured))
        saved=configured;
      prefs.end();
    }
    return;
  }
  if (prefs.begin("panelwifi",true)) {
    if (prefs.getBytesLength("wifi")==sizeof(saved))
      prefs.getBytes("wifi",&saved,sizeof(saved));
    prefs.end();
  }
  saved.ssid[32]=saved.pass[64]=0;
}
uint8_t checksum(const uint8_t *p,size_t len) {
  uint8_t sum=0;
  while (len--) sum+=*p++;
  return sum;
}
void packet(uint8_t type,const uint8_t *data,uint8_t len) {
  uint8_t buf[266]={'I','M','P','R','O','V',1,type,len};
  memcpy(buf+9,data,len);
  buf[9+len]=checksum(buf,9+len);
  buf[10+len]='\n';
  Serial.write(buf,11+len);
}
void state(uint8_t value) { packet(1,&value,1); }
void error(uint8_t value) { packet(2,&value,1); }
void result(uint8_t cmd,std::initializer_list<String> fields) {
  uint8_t data[255]={cmd,0};
  size_t n=2;
  for (const String &s:fields) {
    if (n+1+s.length()>sizeof(data)) return;
    data[n++]=s.length();
    memcpy(data+n,s.c_str(),s.length());
    n+=s.length();
  }
  data[1]=n-2;
  packet(4,data,n);
}
void url(uint8_t cmd) { result(cmd,{String("http://")+WiFi.localIP().toString()+"/"}); }
void rpc(const uint8_t *p,size_t len,bool locked) {
  if (len<2 || p[1]!=len-2) return error(1);
  const uint8_t cmd=p[0];
  if (cmd==3) return result(3,{"Gaggia Button Panel",PANEL_VERSION,"ESP32-C6","Gaggia"});
  if (cmd==2) {
    if (joining) return state(3);
    if (WiFi.status()==WL_CONNECTED) {state(4); url(2);}
    else state(locked?0:2);
    return;
  }
  if (cmd!=1 && cmd!=4) return error(2);
  if (locked || joining) return error(3);
  if (scanning) {
    if (cmd==4) return;
    WiFi.scanDelete();
    scanning=false;
  }
  if (cmd==4) {
    WiFi.mode(WIFI_STA);
    scanning=WiFi.scanNetworks(true)==WIFI_SCAN_RUNNING;
    if (!scanning) result(4,{});
    return;
  }
  if (len<5 || !p[2] || p[2]>32 || 4U+p[2]>len) return error(1);
  size_t a=p[2], b=p[3+a];
  if (b>64 || 4+a+b!=len || memchr(p+3,0,a) || memchr(p+4+a,0,b)) return error(1);
  pending={};
  memcpy(pending.ssid,p+3,a);
  memcpy(pending.pass,p+4+a,b);
  error(0); state(3);
  WiFi.mode(WIFI_STA);
  WiFi.setAutoReconnect(false);
  if (*saved.ssid) WiFi.disconnect();
  WiFi.begin(pending.ssid,pending.pass);
  started=millis();
  joining=true;
}
void service(bool locked) {
  if (*WIFI_SSID || !Serial) {
    if (!joining && !scanning) return;
  }
  static uint8_t buf[265];
  static size_t n=0;
  static uint32_t last=0;
  if (millis()-last>1000) n=0;
  for (int count=0;count<128 && Serial.available();++count) {
    int v=Serial.read();
    if (v<0) break;
    last=millis();
    if (n<6 && v!="IMPROV"[n]) {n=v=='I'?1:0; buf[0]='I'; continue;}
    buf[n++]=v;
    if (n>=10 && n==10U+buf[8]) {
      if (buf[6]==1 && buf[7]==3 && checksum(buf,n-1)==buf[n-1]) rpc(buf+9,buf[8],locked);
      memset(buf,0,n);
      n=0;
    }
  }
  if (scanning) {
    int count=WiFi.scanComplete();
    if (count==WIFI_SCAN_RUNNING) return;
    for (int i=0;i<count && i<20;++i)
      result(4,{WiFi.SSID(i),String(WiFi.RSSI(i)),WiFi.encryptionType(i)==WIFI_AUTH_OPEN?"NO":"YES"});
    WiFi.scanDelete();
    result(4,{});
    scanning=false;
  }
  if (!joining) return;
  if (WiFi.status()==WL_CONNECTED && WiFi.SSID()==pending.ssid) {
    Preferences prefs;
    bool ok=prefs.begin("panelwifi",false) && prefs.putBytes("wifi",&pending,sizeof(pending))==sizeof(pending);
    prefs.end();
    if (ok) {
      saved=pending; pending={}; joining=false;
      WiFi.setAutoReconnect(true);
      state(4); url(1);
      return;
    }
  } else if (millis()-started<20000) return;
  joining=false; pending={}; WiFi.disconnect();
  if (*saved.ssid) {
    WiFi.setAutoReconnect(true);
    WiFi.begin(saved.ssid,saved.pass);
  }
  error(3); state(2);
}
}
