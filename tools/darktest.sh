#!/bin/bash
# 0.9.25 (#276): dark-mode check on the emulator — system night mode ON + Android "override force-dark" ON,
# then the app's own self-test (probe) and screenshots of every main screen. Also two forced cases to prove
# the self-test sees darkening: 1 = old dark theme + darkening allowed, 2 = new light theme + darkening allowed.
set -x
API=$1
APK=$(ls app/build/outputs/apk/release/*.apk | head -1)
P=com.tomstechsolutions.car
mkdir -p shots
adb wait-for-device
for i in $(seq 1 60); do [ "$(adb shell getprop sys.boot_completed | tr -d '\r')" = "1" ] && break; sleep 5; done
sleep 40
ok=0
for i in 1 2 3; do
  until adb shell pm path android >/dev/null 2>&1; do sleep 5; done
  if adb install -r -g "$APK" 2>&1 | grep -q Success; then ok=1; break; fi
  sleep 30
done
[ $ok = 1 ] || { echo "INSTALL FAILED"; exit 1; }
adb shell settings put secure immersive_mode_confirmations confirmed
adb shell settings put system accelerometer_rotation 0
adb shell settings put system user_rotation 1
adb shell cmd uimode night yes
adb shell setprop debug.hwui.force_dark true
adb shell dumpsys package com.google.android.webview | grep -m1 versionName > shots/api${API}_webview.txt || true
timeout 10 adb emu geo fix 144.7352 -37.7445 2>/dev/null || true
shoot() { timeout 20 adb exec-out screencap -p > "shots/api${API}_$1.png"; }
tour() {  # $1 = label, $2 = tour kind, $3 = steps, extra am args after
  local L=$1 K=$2 N=$3; shift 3
  adb shell am force-stop $P; sleep 2; adb logcat -c
  adb shell am start -W -n $P/.MainActivity --es tcTour $K "$@"
  for s in $(seq 0 $((N-1))); do
    for t in $(seq 1 60); do adb logcat -d | grep -q "\[tour\] $s " && break; sleep 1; done
    sleep 3; NM=$(adb logcat -d | grep -o "\[tour\] $s [a-z-]*" | tail -1 | awk '{print $3}'); shoot "${L}_${s}_${NM}"
  done
  sleep 2; adb logcat -d | grep -o "\[probe\].*" | tail -3 > "shots/api${API}_${L}_probe.txt"
  adb logcat -d | grep -i "chromium\|console" | tail -40 > "shots/api${API}_${L}_console.txt"
}
# 0.9.29: basic checks first — car arrow with GPS, "Về vị trí xe", route preview, driving view, music
timeout 10 adb emu geo fix 144.7352 -37.7445 2>/dev/null || true
tour basic basic 24
adb logcat -d | grep -o "\[check\].*" > shots/api${API}_basic_checks.txt || true
cat shots/api${API}_basic_checks.txt
# real night time in Melbourne first (emulator clock), then the clock set to 1 pm Melbourne for the day look
tour night full 18
adb root >/dev/null 2>&1; sleep 3; adb wait-for-device
adb shell setprop persist.sys.timezone Australia/Melbourne; adb shell cmd alarm set-timezone Australia/Melbourne 2>/dev/null || true
adb shell "date -u 120202002026.00" || adb shell "toybox date -u 120202002026.00" || true
adb shell date
tour dayforce full 18
tour dt1 short 4 --ei tcDarkTest 1
tour dt2 short 4 --ei tcDarkTest 2
adb shell cmd uimode night no
adb shell setprop debug.hwui.force_dark false
tour day short 4
grep -A 30 "FATAL EXCEPTION" <(adb logcat -d) > shots/api${API}_crash.txt || true
# any failed basic check (or none ran) → this run fails, the build is not handed over
if ! grep -q "PASS" shots/api${API}_basic_checks.txt || grep -q "FAIL" shots/api${API}_basic_checks.txt; then echo "BASIC CHECKS FAILED"; ls -la shots; exit 1; fi
ls -la shots
