# Zen Idle – Orbital (Version 1.8)

A calm, self-contained gravity idle game. Balls fall through peg fields, bounce through payout zones and generate currency that can be reinvested into map-specific upgrades.

## Run locally

- Open `index.html` in a modern browser.
- For PWA installation and offline caching, serve the folder over HTTPS (for example with GitHub Pages).
- No external libraries, build tools or dependencies are required.

## Publish with GitHub Pages

1. Open the existing `zen-idle` repository.
2. Upload all files from this folder to the repository root, replacing the older versions: `index.html`, `manifest.webmanifest`, `sw.js`, `icon.svg`, `README.md` and `CHANGELOG.md`.
3. Confirm **Settings → Pages** is configured to deploy from the `main` branch and `/ (root)`.
4. Open the Pages URL. On an iPhone, fully close and relaunch the installed PWA once after the update if the older cached build remains visible.

## Gameplay

- **Two maps:** Obsidian Garden is the starting map. Aurora Foundry unlocks at 25,000 ◈ lifetime earnings and has a different peg layout and payout multipliers.
- **Independent upgrades:** Each map has its own Ball Energy, Gentle Current, Lucky Orbs, Resonance, Double Impulse, Dream Flow, Gravity Field and Auto Double levels. Upgrading one map never upgrades the other. The currency balance is shared.
- **Parallel production:** Every unlocked map continues earning while you play on the other. Switching back shows how much that map earned while you were away; this amount is already included in your shared balance.
- **Dream Flow:** This upgrade is individual to each map. Level 0 starts at 50%. Levels 1–5 provide 60%, 70%, 80%, 90% and 100% offline efficiency. The per-map offline time cap grows from 8 to 26 hours: 8, 12, 16, 20, 24 and 26 hours.
- **Welcome back:** When you switch to another iPhone app and return to Zen Idle, the game checkpoints on `visibilitychange` / `pagehide`, calculates both unlocked maps immediately on `visibilitychange` / `pageshow`, and presents a combined Welcome Back summary. You do not need to force-quit and reopen the game. Cold starts after closing the app or restarting the phone use the same saved timestamp calculation. Brief app switches of at least one second are included.
- **Auto Double:** A 10,000,000 ◈ end-game upgrade on each map, available after Aurora Foundry unlocks. It launches a two-ball bonus burst every 2 seconds on the map where it was purchased. It is retained through Prestige.
- **Prestige:** Prestige unlocks at 100,000 ◈ run earnings. Gravity Core rewards use `floor((run earnings / 100,000)^1.05)`. Examples: 100,000 ◈ = 1 Core; 400,000 ◈ = 4 Cores; 1,000,000 ◈ = 11 Cores. The slightly progressive formula makes a longer run more rewarding than repeating the minimum Prestige: ten minimum runs grant 10 Cores, while one 1,000,000 ◈ run grants 11. Each Core adds exactly 10% income. Cores are permanent; map unlocks and purchased Auto Double upgrades remain, while other upgrade levels reset separately on each map.
- **Tap bonus:** Tap the arena or the DOUBLE TAP button to launch an extra ball manually.
- **Help:** The in-game English Help & FAQ explains the game systems.

## Saves and offline progress

The game stores progress locally in the browser (`localStorage`). It automatically saves about every 12 seconds, when the app goes into the background, and when the player chooses Save Now. Offline income is calculated separately for every unlocked map using its saved production rate, Dream Flow level and offline time cap. The current build handles both app backgrounding/foregrounding and full app restarts.

Use **Export Save** to create a JSON backup. Import it from Settings. Saves are local to the browser/device, so export a backup before clearing browser data or switching devices.

## Compatibility

- Existing saves from previous versions are supported.
- Version 1.8 migrates in-flight saved balls from earlier builds to prevent the permanent Core bonus being applied twice.

## Technical details

- Plain HTML, CSS and JavaScript; no external dependencies.
- Responsive layout for mobile and desktop.
- PWA manifest and service worker for installability and offline asset caching on HTTPS hosting.
- Service worker cache is versioned to `v1-8`.

## Version 1.8

- Added immediate foreground catch-up when returning from another app, using `visibilitychange` and `pageshow` in addition to the existing `pagehide` checkpoint.
- Short background visits of at least one second now qualify for offline earnings.
- Revised Prestige reward curve to `floor((run earnings / 100,000)^1.05)`: reaching 1,000,000 ◈ in one run grants 11 Cores, slightly better than ten separate minimum Prestige cycles.
- Corrected permanent Gravity Core bonus application so each Core adds exactly 10% income (not an accidental squared multiplier).
- Added save-version migration for in-flight balls and updated the service-worker cache to v1.8.
