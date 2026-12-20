# Changelog

## Version 1.7 — Zen Idle: Orbital

- Renamed the game from “Zen Idle · Gravity Garden” to **Zen Idle – Orbital**.
- Removed the “Gravity Garden” subtitle from the top header.
- Redesigned the header with a smoother framed background, a cleaner title/edition lockup and a subtle orbital logo animation.
- Tightened header spacing and typography for narrow iPhone screens while keeping the version badge and wallet visible.
- Updated the PWA name, browser title, footer and service-worker cache to v1.7.
- Preserved all gameplay systems, map-specific upgrades, offline income and existing save data.

## Version 1.6

- Locked the game viewport to its designed scale on mobile devices.
- Disabled browser pinch-to-zoom and double-tap-to-zoom gestures, including iOS Safari gesture events.
- Preserved normal game taps, the DOUBLE TAP bonus button and vertical page scrolling.
- Updated the service worker cache to v1-6 so GitHub Pages clients can receive the new files.

## Version 1.5

- Removed the Milestones/Achievements panel and all milestone reward logic.
- Split every upgrade track by map. Obsidian Garden and Aurora Foundry now have independent levels for Ball Energy, Gentle Current, Lucky Orbs, Resonance, Double Impulse, Dream Flow, Gravity Field and Auto Double.
- Kept a shared ◈ wallet while calculating each map’s production from its own upgrades and payout multipliers.
- Added per-map banked earnings. Returning to a map shows how much it earned while the player was exploring the other map; the amount is informational and is already included in the shared balance.
- Reworked Welcome Back: one combined offline summary displays total earnings plus a separate earnings line for every unlocked map.
- Offline production is calculated independently per map using that map’s saved income rate, Dream Flow efficiency and offline time cap.
- Prestige resets ordinary upgrades independently on both maps, while preserving map unlocks and each map’s purchased Auto Double.
- Added a legacy-save migration: previous shared upgrade levels are retained on Obsidian Garden; Aurora Foundry starts with a fresh upgrade track.
- Kept the entire game and help text in English; no audio or sound effects were added.
- Updated service worker cache to v1-5.

## Version 1.4

- Added a centered animated DOUBLE TAP button with a red pulsing outline.
- Both unlocked maps produce simultaneously while the game is open; inactive maps use background production simulation.
- Added map-running status and combined income display.

## Version 1.3

- Reduced progression to two distinct maps: Obsidian Garden and Aurora Foundry.
- Added subtle animated mechanical gears and ambient particles.
- Reworked Auto Double to launch a two-ball burst every 2 seconds after purchase.
- Added an in-game English Help & FAQ.
- Kept Dream Flow at 50%–100% efficiency with offline caps of 8–26 hours.

## Version 1.2

- Increased Dream Flow to 100% offline efficiency at level 5.
- Added the 10,000,000 ◈ late-game Auto Double upgrade.

## Version 1.1

- Added offline income calculation and the Dream Flow upgrade.

## Version 1.0

- Added gravity-based balls, payout zones, upgrades, maps, Prestige, local saves and PWA support.
