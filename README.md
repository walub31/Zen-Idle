# Zen Idle — Orbital (Version 1.9.5)

A calm gravity idle game with two independent maps, map-specific upgrades, offline progress and permanent Gravity Core Prestige.

## Publish with GitHub Pages
Upload all six files to the repository root, replacing the previous files: `index.html`, `manifest.webmanifest`, `sw.js`, `icon.svg`, `README.md` and `CHANGELOG.md`. Keep the same Pages URL and repository path.

## Update flow (v1.9.4)
The app checks for a new service worker on launch, foreground return and every 30 seconds while visible. A new version appears as an in-app **UPDATE NOW** prompt. After confirmation, the waiting worker receives `SKIP_WAITING`, activates, claims the app window, and the page reloads on `controllerchange`. The service worker does not navigate clients from inside its `activate` event; this avoids an activation/navigation deadlock that can leave iOS Home Screen PWAs stuck on “UPDATING…”. If activation takes too long, the button resets to **TRY AGAIN** instead of remaining stuck.

Player progress remains in `localStorage` and is not deleted by an app update.

## Home Screen icon (iPhone)
The package includes `apple-touch-icon.png` (180×180), plus 192px and 512px PNG icons. Safari uses the Apple touch icon when the player adds the page to the Home Screen. After publishing, remove the old Home Screen shortcut and add it again from Safari to refresh its saved icon.
