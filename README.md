# Zen Idle – Orbital (Version 1.7)

A calm, self-contained gravity idle game. Balls fall through peg fields, bounce through payout zones and generate currency that can be reinvested into map-specific upgrades.

## Run locally

- Open `index.html` in a modern browser.
- For PWA installation and offline caching, serve the folder over HTTPS (for example with GitHub Pages).
- No external libraries, build tools or dependencies are required.

## Publish with GitHub Pages

1. Create a repository named `zen-idle` (or your preferred name).
2. Upload all files from this folder to the repository root: `index.html`, `manifest.webmanifest`, `sw.js`, `icon.svg`, `README.md` and `CHANGELOG.md`.
3. Open **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main` and the `/ (root)` folder, then save.
5. Open the Pages URL shown by GitHub.

## Gameplay

- **Two maps:** Obsidian Garden is the starting map. Aurora Foundry unlocks at 25,000 ◈ lifetime earnings and has a different peg pattern and payout multipliers.
- **Independent upgrades:** Each map has its own Ball Energy, Gentle Current, Lucky Orbs, Resonance, Double Impulse, Dream Flow, Gravity Field and Auto Double levels. Upgrading one map never upgrades the other. The currency balance is shared.
- **Parallel production:** Every unlocked map continues earning while you play on the other. Switching back shows how much that map earned while you were away. These earnings are already added to the shared wallet.
- **Dream Flow:** This upgrade is individual to each map. Offline efficiency is 50%, 60%, 70%, 80%, 90% and 100% at levels 0–5. The per-map offline time cap is 8, 12, 16, 20, 24 and 26 hours.
- **Welcome back summary:** When the game is reopened, one summary shows combined earnings across all unlocked maps with a separate line for each map. Each map uses its own saved production rate, Dream Flow level and time cap.
- **Auto Double:** A 10,000,000 ◈ end-game upgrade on each map, available after Aurora Foundry unlocks. It launches a two-ball bonus burst every 2 seconds on the map where it was purchased. It is retained through Prestige.
- **Prestige:** At 100,000 ◈ earned in the current run, Prestige grants permanent Gravity Cores. Each Core adds 10% income. Map unlocks and purchased Auto Double levels are retained; other upgrades reset independently on each map.
- **Tap bonus:** Tap the arena or the DOUBLE TAP button to launch an extra ball manually.
- **Help:** The in-game English Help & FAQ explains the game systems.

## Saves and offline progress

The game stores progress locally in the browser (`localStorage`). It automatically saves about every 12 seconds, when the page is hidden and when the player chooses Save Now. Offline income is calculated separately for every unlocked map when the game is reopened. Saves are local to the browser/device, so export a backup before clearing browser data or switching devices.

Use **Export Save** to create a JSON backup. Import a backup in Settings.

## Upgrade migration

Existing v1.0–v1.4 saves are supported. Their previous shared upgrade levels are transferred to Obsidian Garden. Aurora Foundry starts with a fresh, independent upgrade track, as requested. Existing currency, lifetime earnings, map unlocks, Gravity Cores and the Obsidian upgrade progress are retained.

## Technical details

- Plain HTML, CSS and JavaScript; no external dependencies.
- Responsive layout for mobile and desktop.
- PWA manifest and service worker for installability and offline asset caching on HTTPS hosting.
- Service worker cache is versioned to `v1-7`.

## Mobile zoom lock (v1.6)

- Locks the page to the designed game scale on mobile browsers and installed PWAs.
- Disables browser pinch zoom and double-tap zoom gestures while preserving normal game taps and vertical page scrolling.
- iOS gesture events and multi-touch pinch gestures are prevented as an additional Safari safeguard.
- Device-level accessibility zoom settings may still override page-level controls.


## Version 1.7 — Zen Idle: Orbital

- Renamed the game identity to **Zen Idle – Orbital** across the browser title, app manifest, header and footer.
- Removed the old “Gravity Garden” subtitle.
- Refined the top header with a smoother framed surface, a cleaner brand lockup, a subtle orbital logo motion and tighter mobile sizing.
- Updated the visible version label and service-worker cache to v1.7.
- Core gameplay, map economies, upgrades, offline production and saves remain unchanged.
