# Zen Idle – Gravity Garden (Version 1.4)

A small, self-contained gravity idle game. Balls fall through a peg field, bounce through payout zones and generate currency that can be reinvested into upgrades.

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

- **Two maps:** Obsidian Garden is the starting map. Aurora Foundry unlocks at 25,000 lifetime earnings and has its own peg pattern, colors and payout multipliers.
- **Ball upgrades:** Ball Energy, Gentle Current, Lucky Orbs, Resonance, Double Impulse, Dream Flow and Gravity Field.
- **Dream Flow:** Offline efficiency is 50%, 60%, 70%, 80%, 90% and 100% at levels 0–5. The offline time cap grows from 8 to 26 hours (8, 12, 16, 20, 24 and 26 hours).
- **Auto Double:** A 10,000,000 ◈ late-game upgrade available after Aurora Foundry unlocks. It launches a two-ball bonus burst every 2 seconds. It does not double every normal drop and remains unlocked after Prestige.
- **Prestige:** At 100,000 ◈ earned in the current run, Prestige grants permanent Gravity Cores. Each Core adds 10% income. Unlocked maps, achievements and Auto Double are retained.
- **Achievements:** Six milestones grant one-time rewards. Achievement claims are saved immediately and persist across restarts and Prestige.
- **Tap bonus:** Tap the arena to launch an extra ball manually.
- **Help:** The in-game Help & FAQ explains the main systems.

## Saves and offline progress

The game stores progress locally in the browser (`localStorage`). It automatically saves about every 12 seconds, when the page is hidden and when the player chooses Save Now. Offline income is calculated on the next launch using the last saved income rate and the current Dream Flow efficiency/time cap. The game does not need to run continuously while closed.

Use **Export Save** to create a JSON backup. Import a backup in Settings. Saves are local to the browser/device, so export a backup before clearing browser data or switching devices.

## Technical details

- Plain HTML, CSS and JavaScript; no external dependencies.
- Responsive layout for mobile and desktop.
- PWA manifest and service worker for installability and offline asset caching on HTTPS hosting.
- The service worker cache is versioned to `v1-4` so deployed clients can pick up the new release.


## Parallel map production (v1.4)

Both unlocked maps continue earning while the game is open. The selected map uses live ball physics; the other unlocked map accrues its expected income in the background simulation. The income/min display and offline estimate include all unlocked maps. The centered red-pulse DOUBLE TAP button launches a manual bonus ball.
