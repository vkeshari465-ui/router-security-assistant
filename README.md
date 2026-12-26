# Router Security Assistant

React Native (Expo SDK 58) Android app — Termux setup helper and authorized router security diagnostics UI (English & Hindi).

## Download APK

- **Direct download:** [RouterSecurityAssistant.apk (34 MB)](https://github.com/vkeshari465-ui/router-security-assistant/raw/main/releases/RouterSecurityAssistant.apk)
- **File in repo:** [releases/RouterSecurityAssistant.apk](https://github.com/vkeshari465-ui/router-security-assistant/blob/main/releases/RouterSecurityAssistant.apk)

### APK Details
- **Package Name:** `com.example.routersecurityassistant`
- **Version:** `1.0.0` (`versionCode: 1`)
- **Android Support:** Android 7.0+ (`minSdkVersion 24`, `targetSdkVersion 36`)
- **Architectures:** `arm64-v8a`, `armeabi-v7a`
- **Signed with:** Debug keystore (for direct testing/sideloading)
- **SHA-256:** `1c35707cc546e95bdb79e02883ab35dcdae38b0970021a6678bfa93edc292336`

## Features

- **Home:** Quick access to Diagnostics, Logs, Termux Setup, Launch Framework, and About
- **Network Diagnostics:** Target IP entry, port toggles (`80`, `443`, `22`, `8080`), authorization confirmation modal, and simulated connectivity/port checks
- **Termux Setup & Launch:** Copy setup and launch commands to clipboard (`expo-clipboard`) and open Termux (`termux://`)
- **Logs & Troubleshooting:** View and clear diagnostic logs
- **Language Support:** English and Hindi toggle in About/Settings

## Notes

- Port check diagnostics are currently **simulated** (`Math.random()`).
- For Android 11+ `Linking.canOpenURL("termux://")` support, add `<package android:name="com.termux"/>` and the `termux` intent scheme inside `<queries>` in `android/app/src/main/AndroidManifest.xml` after running `npx expo prebuild --platform android`.

## Build from Source

```bash
npm install
npx expo prebuild --platform android
cd android
./gradlew assembleRelease
```

The built APK will be at `android/app/build/outputs/apk/release/app-release.apk`.
