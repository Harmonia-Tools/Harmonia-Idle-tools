# Harmonia Idle Mobile Companion

Fan-made Android app for [Harmonia Idle](https://harmoniaidle.com/play/), made by Dan
for Harmonia Command. Not an official Harmonia Idle product.

## What it does
- Quick-switch between many game accounts; each account is isolated (its own cookies/login).
- Keeps your 4 most recent accounts live in the background.
- Optional auto-login (password stored on the phone in the Android Keystore, never sent anywhere else).
- Hunting time tracker: reads the hunting time shown on screen and estimates it while you are away
  (free/premium rates, cap read from the game). Read-only, no automation of gameplay.
- Highscores, Wiki and News tabs, mute, keep screen on, full screen, reorder accounts.
- In-app updates from GitHub Releases.

## Install
1. Download `app-release.apk` from the latest [Release](../../releases).
2. Open it on your phone and allow "Install unknown apps" if Android asks.
3. Requires Android with WebView 110 or newer (needed for account isolation). If the app says
   "Account isolation unavailable", update Android System WebView / Chrome.

## Updates
The app checks for a newer release at startup (and under the menu: Check for updates).

## Building (developers)
```
flutter pub get
dart run flutter_launcher_icons
dart run flutter_native_splash:create
flutter build apk --release
```
See UPDATES.md for how to publish a release. Always sign with the same key.

## Notes
- Guest "Play now" has a per-network limit set by the game; the app does not bypass it.
- The app does not run bots, macros or play the game for you.
