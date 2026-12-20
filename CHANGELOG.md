# Changelog

## Version 1.9.3 — Side-rail physics fix
- Fixed a geometry issue that could trap balls between the outer peg columns and the left/right boundaries.
- Moved outer peg columns inward with safe clearance on both maps.
- Added a robust side-rail resolver before and after peg collisions, with a reliable inward rebound.
- Kept the economy, upgrades, Prestige, offline income, map progression and manual `UPDATE NOW` behavior unchanged.

# Changelog

## Version 1.9.2 — Automatic PWA Updates
- Added automatic service-worker update checks when the app launches, returns from another app, receives focus, and periodically while visible.
- New service workers activate immediately; existing app sessions reload once under the new worker after saving the current game state.
- The update process displays a brief “NEW VERSION FOUND · UPDATING…” notice.
- Changed app-shell requests to network-first with offline cache fallback, so a published `index.html` is not stuck behind a stale cache while online.
- Service-worker precaching now bypasses the browser HTTP cache, and registration uses `updateViaCache: none`.
- Preserved localStorage saves and all v1.9 gameplay/economy behavior.


## Version 1.9
- Rebalanced the economy for a more rewarding opening: the starting map now produces a little more often and early Ball Energy levels give a clearer payout increase.
- Reworked upgrade prices and growth rates across Ball Energy, Gentle Current, Lucky Orbs, Resonance, Double Impulse, Dream Flow and Gravity Field. Early upgrades are easier to reach; costs compound more steadily for the mid- and late-game.
- Tuned ball value, drop speed, lucky-ball chance, double-launch chance and Gravity Field bonuses to keep upgrades meaningful without removing long-term goals.
- Added a live Prestige progress display showing current run earnings, the next Core threshold and progress toward the next Gravity Core.
- Kept the 100,000 ◈ Prestige minimum, progressive Core formula, +10% income per Core and Aurora Foundry unlock at 25,000 ◈ lifetime earnings.
- Existing saves remain compatible. Older offline-rate snapshots are recalculated using the new v1.9 economy curve; cash, lifetime earnings, run earnings, cores, unlocked maps and per-map upgrade levels are preserved.
- Updated the service-worker cache to v1.9.


## 1.9.2 – Manual-confirm update prompt
- Checks for updates on launch and foreground return, then every 30 seconds while visible.
- Shows an in-app “NEW UPDATE AVAILABLE” banner when a new service worker is installed.
- Player taps “UPDATE NOW” to activate the waiting worker and reload the app.
- No forced reload while the player is using the current version.
