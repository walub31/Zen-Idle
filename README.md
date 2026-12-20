# Zen Idle — Orbital (Version 1.9.3)

A calm, self-contained gravity idle game. Balls fall through peg fields, bounce through payout zones and generate currency that can be reinvested into map-specific upgrades.

## Run locally

- Open `index.html` in a modern browser.
- For PWA installation and offline caching, serve the folder over HTTPS (for example with GitHub Pages).
- No external libraries, build tools or dependencies are required.

## Publish with GitHub Pages

Upload all six project files to the repository root. The PWA now checks for updates on launch and whenever the installed app returns to the foreground, and reloads once automatically after a new service worker takes control. While online, the app shell is fetched network-first; offline launches continue using the cached shell. GitHub Pages deployment still needs time to finish before the new files are available at the URL.


1. Open the existing `zen-idle` repository.
2. Upload all files from this folder to the repository root, replacing the older versions: `index.html`, `manifest.webmanifest`, `sw.js`, `icon.svg`, `README.md` and `CHANGELOG.md`.
3. Confirm **Settings → Pages** is configured to deploy from the `main` branch and `/ (root)`.
4. Open the Pages URL. On an iPhone, fully close and relaunch the installed PWA once after the update if the older cached build remains visible.

## Gameplay

- **Two maps:** Obsidian Garden is the starting map. Aurora Foundry unlocks at 25,000 ◈ lifetime earnings; no purchase is required. Each map has a different peg layout and payout multipliers.
- **Independent upgrades:** Each map has its own Ball Energy, Gentle Current, Lucky Orbs, Resonance, Double Impulse, Dream Flow, Gravity Field and Auto Double levels. Upgrading one map never upgrades the other. The currency balance is shared.
- **Parallel production:** Every unlocked map continues earning while you play on the other. Switching back shows how much that map earned while you were away; this amount is already included in your shared balance.
- **Balanced upgrade curve (v1.9):** Early Ball Energy upgrades are affordable and noticeably improve the value of each ball. Gentle Current adds more frequent drops. Lucky Orbs, Resonance, Double Impulse and Gravity Field provide supporting gains. Dream Flow improves offline efficiency from 50% to 100%; Auto Double remains a 10,000,000 ◈ end-game upgrade on each map. Upgrade costs rise with each level so later progression takes longer without making the opening feel sluggish.
- **Dream Flow:** This upgrade is individual to each map. Level 0 starts at 50%. Levels 1–5 provide 60%, 70%, 80%, 90% and 100% offline efficiency. The per-map offline time cap grows from 8 to 26 hours: 8, 12, 16, 20, 24 and 26 hours.
- **Welcome back:** When you switch to another iPhone app and return to Zen Idle, the game checkpoints on `visibilitychange` / `pagehide`, calculates both unlocked maps immediately on `visibilitychange` / `pageshow`, and presents a combined Welcome Back summary. You do not need to force-quit and reopen the game. Cold starts after closing the app or restarting the phone use the same saved timestamp calculation. Brief app switches of at least one second are included.
- **Auto Double:** A 10,000,000 ◈ end-game upgrade, available after Aurora Foundry unlocks. It launches a two-ball bonus burst every 2 seconds on the map where it was purchased. It is retained through Prestige.
- **Prestige:** Prestige unlocks at 100,000 ◈ earned in the current run. Gravity Core rewards use `floor((run earnings / 100,000)^1.05)`. Examples: 100,000 ◈ = 1 Core; 400,000 ◈ = 4 Cores; 1,000,000 ◈ = 11 Cores. Each Core adds exactly 10% income. The Prestige panel now shows current run earnings, the next Core threshold and progress toward that reward. Cores are permanent; map unlocks and purchased Auto Double upgrades remain, while the other upgrade levels reset separately on each map.
- **Tap bonus:** Tap the arena or the DOUBLE TAP button to launch an extra ball manually.
- **Help:** The in-game English Help & FAQ explains the game systems.

## Saves and offline progress

The game stores progress locally in the browser (`localStorage`). It automatically saves about every 12 seconds, when the app goes into the background, and when the player chooses Save Now. Offline income is calculated separately for every unlocked map using its saved production rate, Dream Flow level and offline time cap. The current build handles both app backgrounding/foregrounding and full app restarts.

Use **Export Save** to create a JSON backup. Import it from Settings. Saves are local to the browser/device, so export a backup before clearing browser data or switching devices.

## Compatibility

- Existing saves from previous versions are supported.
- v1.9 keeps player balances, lifetime earnings, current-run earnings, Gravity Cores, unlocked maps and each map's upgrade levels.
- Because v1.9 changes the economy formula, offline checkpoints saved by earlier versions are recalculated with the new v1.9 production rates when first loaded.

## Technical details

- Plain HTML, CSS and JavaScript; no external dependencies.
- Responsive layout for mobile and desktop.
- PWA manifest and service worker for installability and offline asset caching on HTTPS hosting.
- Service worker cache is versioned to `v1-9`.


## Update behavior (v1.9.2)
The app checks for a new service worker on launch, when returning to the foreground, and every 30 seconds while visible. A new version displays an in-app **UPDATE NOW** prompt. The update is activated and the page reloads only after the player taps the button.

## Physics fix (v1.9.3)
- Moved the outer peg columns inward on both Obsidian Garden and Aurora Foundry, leaving safe clearance between the pegs and side rails.
- Added a side-rail collision resolver before and after peg collisions. Balls are pushed back into the playable area with a reliable inward rebound instead of being squeezed against an outer peg.
- Economy, upgrade levels, Prestige, saves, offline income and the manual `UPDATE NOW` flow are unchanged.
