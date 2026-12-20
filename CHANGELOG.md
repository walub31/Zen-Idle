# Changelog

## Version 1.4

- Replaced the bottom hint with a centered, animated red-outline DOUBLE TAP button that launches a manual bonus ball. It sits above the payout-zone labels and does not cover the numbers.
- Both unlocked maps now produce income simultaneously while the game is open. The selected map uses live physics; the inactive map accrues its expected production in the background simulation.
- The income-per-minute display and offline earnings estimate include all unlocked maps.
- Map cards identify the inactive unlocked map as running in the background.
- Switching maps settles in-flight balls before changing the visible arena, avoiding lost ball value.
- Preserved existing saves and Dream Flow settings.

## Version 1.3

- Reduced progression to two distinct maps: Obsidian Garden and Aurora Foundry.
- Added subtle animated mechanical gears and ambient particles to the map backgrounds.
- Reworked Auto Double: after Aurora Foundry is unlocked, it can be purchased for 10,000,000 ◈ and automatically launches a two-ball bonus burst every 2 seconds. It no longer doubles every regular drop.
- Added an in-game English Help & FAQ covering controls, maps, upgrades, Dream Flow, Auto Double, Prestige and offline progress.
- Fixed achievement persistence by saving immediately when a milestone is claimed; claimed milestones remain saved across restarts and Prestige.
- Converted the entire game interface and PWA metadata to English.
- Kept Dream Flow at 50%, 60%, 70%, 80%, 90% and 100% efficiency, with offline caps of 8, 12, 16, 20, 24 and 26 hours.
- Updated the service worker cache version to v1-3.
- Preserved existing v1.2 save data where possible; legacy map progress is adapted to the two-map structure.

## Version 1.2

- Increased Dream Flow to 100% offline efficiency at level 5.
- Added the 10,000,000 ◈ Echo Tipper end-game upgrade.
- Preserved Auto Double through Prestige.

## Version 1.1

- Added offline income calculation and the Dream Flow upgrade.

## Version 1.0

- Added gravity-based balls, payout zones, upgrades, maps, milestones, Prestige, local saves and PWA support.
