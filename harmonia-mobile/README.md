# Harmonia Command Mobile

Fan-made Android app for [Harmonia Idle](https://harmoniaidle.com/play/), made by Dan.
**Unofficial:** not made by, or affiliated with, the makers of Harmonia Idle.

## What it does

- **Several game accounts in one app.** Quick-switch pills at the top; each account is
  isolated in its own WebView profile (its own cookies and login). Up to 4 stay loaded
  (Settings: 2, 3 or 4).
- **Hunting time** per character: read from the game screen, estimated while you are away
  (free / premium rates, bed bonus). Optional phone notification when a character is full.
- **Stamina planner** with a night plan (hunt at bedtime, put to bed, or rest).
- **Vocation tags** (EK, ED, MS, RP) in the account bar.
- **Item tags** in the stash, Hunt stash and Market: Resident / Imbue / Food Buff / Sell,
  resident upgrades you already have (✓), and whether the Market or the NPC pays more.
  Tap a tag for details.
- **Loot and Market estimate** from prices you have seen in the Market yourself.
- **Refill:** in town, how many supplies to buy for the next hunt, with a checkbox per item
  (remembered per character; rarely used items start unticked).
- Highscores, Wiki and News tabs, mute per account, keep screen on, full screen.
- **In-app updates** from the GitHub releases of this repository.

Every helper can be switched off in **Settings**.

## Privacy: what this app does and doesn't do

- **Everything is stored on the phone only:** accounts, hunting times, prices, settings.
  Android cloud backup is switched off for the app. Uninstalling removes everything.
  In the app: menu → *Privacy and help* → **Delete all data** removes it without
  uninstalling.
- **Passwords** are saved in the phone's encrypted storage (Android Keystore, via
  flutter_secure_storage) and are only filled into the game's own login page, by a script
  that runs on the phone. They are never sent to the maker of this app or to any other
  server. This is optional: don't save a password, or use *Forget saved password* on an
  account.
- **No backend, no analytics, no ads, no tracking, no crash reporter.**
- **The only internet connections** the app makes are to the game (`harmoniaidle.com`,
  `wiki.harmoniaidle.com`) and to GitHub (the update check and the APK download, with no
  personal data). The game page itself loads whatever the game loads.
- **Backups** ("Copy account names") contain account names only, never passwords.
- **Problem reports** are only made when you press *Report a problem*: it copies the app
  version and its recent log to your clipboard (no passwords) for you to paste yourself.

### The parts that act in the game

The helpers only **read** text that is already on the game screen. They do not click,
type or play for you, with two exceptions, both optional:

1. **Auto-login** fills in your saved login on the game's login page and presses
   *Log in*, then picks your saved character (or, if you switch on *Auto-login: enter with
   the last played character* in Settings, the one you played last). If you press *Log out* or *Sign out*
   yourself, it waits for you.
2. **Refill buying** (on by default; switch off in Settings → *Refill: allow buying*): after you press
   **Buy** in the Refill window, it buys the listed supplies in the game's Gold shop with
   the same command as the game's Buy button, one at a time, about 2 seconds apart. Price
   and gold are checked again before each buy.

The app does not bypass the game's guest "Play now" limit or the Cloudflare check.

## Permissions

| Permission | Why |
|---|---|
| Internet | the game and the update check |
| Install apps (`REQUEST_INSTALL_PACKAGES`) | only to install an update you accepted |
| Notifications | only if you turn on "Notify when stamina is full" |
| Run at startup (`RECEIVE_BOOT_COMPLETED`) | keeps those notifications after a restart |
| Vibrate | the notification |

Nothing for contacts, location, SMS, camera, microphone, photos or files. Check it yourself
in Android: *Settings → Apps → Harmonia Command Mobile → Permissions*.

Version 0.4.0 also listed photo, video and audio access, added by a library the app uses.
The app never used it, and 0.5.0 removes it. Newer Android versions may show "Local network"
on their own; the app does not ask for it.

## Check it yourself

- **Network:** a network monitor app such as
  [PCAPdroid](https://github.com/emanuele-f/PCAPdroid) (no root needed) shows which servers
  the app talks to.
- **The APK:** each release lists the SHA-256 checksum of its APK. Compare it with your
  file, for example with `certutil -hashfile <file> SHA256` on Windows or
  `sha256sum <file>` on Linux and macOS.
- **Download the app only from the [releases of this repository](https://github.com/Harmonia-Tools/Harmonia-Idle-tools/releases).**
  Copies from anywhere else may be changed.

| Version | APK | SHA-256 |
|---|---|---|
| 0.5.4 | Harmonia.Command.Mobile.apk | `9dbe28eeae76bc1a6e93cdc478de27e00e25a7c9c672f2d3be934a4b61f24f62` |
| 0.5.2 | Harmonia.Command.Mobile.apk | `2b320c1219d9581835264a02889776f06894ff0285edc121fcb4a0d387c6f0ea` |
| 0.5.1 | Harmonia.Command.Mobile.apk | `233b36ff4327be7197f0032bce9c028fad02a03177373573ad59d96dac14d28c` |
| 0.5.0 | Harmonia.Command.Mobile.apk | `bee9b91dce0036b014f0ac685cb119daf3124feaedf86b4d10aaec1c5882c1e9` |
| 0.4.0 | Harmonia.Command.Mobile.apk | `4f8e23cd5dd01d400383a3a63736c07a41a0f36687d6418ba7721a8bc3d95c2d` |

From 0.5.0 every release is signed with the same key. Its certificate SHA-256 is
`46:99:8F:19:16:54:0C:63:8B:07:06:DA:0E:05:68:C2:8D:51:0E:44:6A:86:BB:FE:6A:60:E8:BA:D0:3A:0E:97`
(check with `apksigner verify --print-certs <file>`). An APK signed with another key is not ours.

## Install

1. Download the `.apk` from the latest [release](https://github.com/Harmonia-Tools/Harmonia-Idle-tools/releases).
2. Open it on your phone and allow "Install unknown apps" if Android asks.
3. Android may warn that the app is from an unknown developer (it is not on Google Play).
4. Needs Android 7 or newer with an up-to-date Android System WebView (for account
   isolation). If the app says isolation is unavailable, update Android System WebView.

## Moving from 0.4.x to 0.5.0 (once)

Version 0.5.0 has a new app ID (`com.harmoniatools.mobile`) and a new signing key, so Android
installs it as a new app next to the old one. This happens only this once.

1. In the old app: menu → **Copy account names**, and paste them somewhere (a note).
2. Install 0.5.0. In the new app: menu → **Add accounts from clipboard** (copy the names
   again first), then type each password once if you use auto-login.
3. **Uninstall the old app.** If both stay open, the game sees two sessions per account and
   logs one of them out.

## Updates

The app checks for a newer release at startup and under menu → *Check for updates*. You
see what's new, tap *Update*, then *Install*. Your accounts and saved logins stay.

## Questions and problems

Open an [issue](https://github.com/Harmonia-Tools/Harmonia-Idle-tools/issues), or ask on Discord. Menu → *Privacy and help* →
**Report a problem** copies the information that helps to find the cause.
