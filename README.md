# Router Security Assistant

React Native (Expo SDK 58) Android app — Termux setup helper and authorized router security diagnostics UI (English & Hindi).

## Download APK (v1.0.1)

- **Direct download:** [RouterSecurityAssistant.apk (17.8 MB)](https://github.com/vkeshari465-ui/router-security-assistant/raw/main/releases/RouterSecurityAssistant.apk)
- **File in repo:** [releases/RouterSecurityAssistant.apk](https://github.com/vkeshari465-ui/router-security-assistant/blob/main/releases/RouterSecurityAssistant.apk)

### APK Details
- **Package Name:** `com.vkeshari.routersecurityassistant`
- **Version:** `1.0.1` (`versionCode: 2`)
- **Android Support:** Android 7.0+ (`minSdkVersion 24`, `targetSdkVersion 35`)
- **Architectures:** `arm64-v8a`, `armeabi-v7a`
- **Native Libraries:** Compressed (`extractNativeLibs="true"`)
- **Permissions:** `INTERNET`, `VIBRATE` (unused `SYSTEM_ALERT_WINDOW`, `READ_EXTERNAL_STORAGE`, `WRITE_EXTERNAL_STORAGE` removed)
- **Signing:** Dedicated release keystore, verified with APK Signature Scheme `v2` & `v3`
- **SHA-256:** `2025a3c6c55e97387454df8e28f4b1dadd5c9b9d70c206f05a9aea`

## Features

- **Home:** Quick access to Diagnostics, Logs, Termux Setup, Launch Framework, and About
- **Network Diagnostics:** Target IP entry, port toggles (`80`, `443`, `22`, `8080`), authorization confirmation modal, and simulated connectivity/port checks
- **Termux Setup & Launch:** Copy setup and launch commands to clipboard (`expo-clipboard`) and open Termux (`termux://`)
- **Logs & Troubleshooting:** View and clear diagnostic logs
- **Language Support:** English and Hindi toggle in About/Settings

## Notes

- Port check diagnostics are currently **simulated** (`Math.random()`).
- If installing on a phone with Play Protect / OEM sideload checks, allow installation from your browser/Files app when prompted.
- For Android 11+ `Linking.canOpenURL("termux://")` support, add `<package android:name="com.termux"/>` and the `termux` intent scheme inside `<queries>` in `android/app/src/main/AndroidManifest.xml` after running `npx expo prebuild --platform android`.

## Build from Source

```bash
npm install
npx expo prebuild --platform android
cd android
./gradlew assembleRelease
```

The built APK will be at `android/app/build/outputs/apk/release/app-release.apk`.
