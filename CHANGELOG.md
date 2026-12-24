## Version 1.21.0 — Restrict Manual Ball Launches
- Removed the arena-wide pointer handler that spawned a bonus ball when tapping anywhere on the playfield.
- Manual bonus-ball spawning is now triggered only by the DOUBLE TAP button.
- Passive idle spawning, purchased Auto Double and Nova's dedicated BALL STORM toggle remain unchanged.
- Preserved the save key, schema, player progress and existing game mechanics outside manual arena taps.
- Updated visible version, README and service-worker cache.

## Version 1.20.0 — Quiet Upgrade Purchases
- Removed the centered toast shown after buying an upgrade, so the upgrade list is no longer covered by a temporary confirmation popup.
- Upgrade levels, balance and purchase buttons still update immediately after a successful purchase.
- Kept other important notifications, including map unlocks, map changes, save feedback, Prestige and Ball Storm status.
- No changes to upgrade costs, gameplay, save key or save schema.
- Updated the visible version, README and service-worker cache.

## Version 1.19.0 — Unified Upgrade Layout
- Unified the upgrade panel, cards, icons and purchase buttons across Obsidian Garden, Aurora Foundry, Eclipse Nexus and Nova Crucible with the same slate-and-mint styling.
- Removed map-specific upgrade card shapes and colors; map-specific arena visuals remain unchanged.
- Removed the two-column upgrade list on smaller screens. Upgrades now use one full-width vertical list, with icon, description and purchase button consistently aligned in each row.
- Preserved upgrade prices, purchase logic, map-specific upgrade levels, player saves, save key and schema.
- Updated the visible version, README and service-worker cache.

## Version 1.18.0 — Map-Specific Upgrade Designs & Nova Ball Storm Toggle
- Gave Obsidian Garden, Aurora Foundry, Eclipse Nexus and Nova Crucible distinct upgrade-console styling, including map-specific panel treatments, upgrade-card shapes, icon styles and purchase-button colors.
- Replaced the separate below-arena press-and-hold button with a glowing BALL STORM toggle in the top-right of Nova Crucible's arena.
- Tap once to start the existing twelve-ball burst every 0.10 seconds (up to 120 balls per second); tap again to stop. Pointer release no longer interrupts the storm.
- Preserved the normal single-ball arena tap, 400-ball cap, Hold Launch save ID, save key and save schema. The storm still stops on map change, app backgrounding, focus loss and Prestige.
- Updated in-game instructions, visible version, README and service-worker cache.

## Version 1.17.0 — Dedicated Nova Ball Storm Button
- Added a dedicated BALL STORM button directly below the Nova Crucible arena. It is visible while Nova is selected and remains disabled until its Hold Launch upgrade has been purchased.
- Hold the button to run the existing 12-ball burst every 0.10 seconds (up to 120 balls per second); releasing the button, cancelling the pointer, losing focus, switching maps or entering Prestige stops the stream.
- Removed continuous-launch activation from pointer presses on the arena. Tapping the arena continues to launch only the normal single bonus ball; the DOUBLE TAP overlay also remains a single bonus-ball action.
- Preserved the 400-ball safety cap, save key, save schema and existing ball-storm rate.
- Updated in-game instructions, upgrade text, version badge and service-worker cache.

## Version 1.16.0 — Quadruple Nova Ball Storm
- Quadrupled the Hold Launch burst from 3 to 12 balls every 0.10 seconds: up to 120 balls per second while held.
- Increased the simultaneous active-ball cap from 100 to 400 so the higher firing rate is not immediately throttled.
- Updated normal spawning, burst spawning, save snapshots and save restoration to use the 400-ball cap; existing save key and schema remain unchanged.
- Added a batched dense-swarm renderer above 120 active balls, reducing per-ball gradients, shadows and trails for smoother mobile rendering.
- Updated the visible version, player guide, upgrade description and service-worker cache.

## Version 1.15.0 — Nova Crucible Ball Storm
- Reworked Hold Launch from a single ball every 0.45 seconds into a three-ball burst every 0.10 seconds (up to 30 balls per second) while pressed and held.
- Added randomized horizontal spawn spread and lateral velocity so the balls fan out into a dense swarm instead of stacking into one narrow column.
- Moving the pointer/finger while holding sweeps the stream across the arena; releasing, pointer cancellation, focus loss, app backgrounding, map switching or Prestige still stops it.
- Preserved the 100-ball active safety cap, normal ball value/payout logic, existing upgrade ID, save key and save schema.
- Updated in-game instructions, visible version, PWA description and service-worker cache.

## Version 1.14.0 — Nova Crucible Hold Launch
- Added a one-time, Nova-only upgrade named Hold Launch (base cost 25,000,000 ◈, scaled by Nova's 1.34× map factor to 33,500,000 ◈).
- After purchase, pressing and holding anywhere on the Nova Crucible arena launches one ball immediately and another every 0.45 seconds. Releasing, pointer cancellation, focus loss, app backgrounding, map switching or Prestige stops the stream.
- Hold Launch uses the existing 100-ball arena safety cap and normal ball value, payout and collision systems. It does not run in the background or affect offline income estimates.
- Added a visible active indicator and Help & FAQ instructions. Other maps do not show the upgrade or activate the hold behavior.
- Updated save schema to version 12 while retaining the existing localStorage key; old saves default the new upgrade to level 0 without losing existing map progress.
- Updated visible version, PWA cache, manifest, README and changelog.

## Version 1.13.0 — Nova Crucible, the fourth map
- Added Nova Crucible, unlocked at 100,000,000 ◈ lifetime earnings.
- Four high-speed tri-rotor assemblies (12 rotating blades total) physically redirect balls with rotational momentum.
- Dedicated amber palette, open rotor sweep envelopes, distinct peg pattern and payout profile: 0.35×, 0.75×, 1.20×, 2.10×, 4.00×.
- Map upgrade cost scales: 1.00× / 1.08× / 1.18× / 1.34× for Obsidian / Aurora / Eclipse / Nova.
- Auto Double now unlocks after all four maps are available.
- Updated FAQ, PWA cache, visible version, README and changelog.
- Existing saves migrate by adding the fourth map state; first three map states and balances are preserved.

## Version 1.12.0 — Aurora Foundry pendulum sweepers
- Added three moving pendulum obstacles to Aurora Foundry, with animated mint-metal arms, visible pivots and glowing tips.
- Added capsule collision detection and transfer of the pendulums' tangential motion to balls, causing brief sideways deflections without a queue or full-width barrier.
- Reserved clear swing arcs in Aurora's peg layout to prevent pegs from overlapping the moving arms.
- Obsidian Garden remains peg-only; Eclipse Nexus keeps its four gears and moving SHIFT GATE.
- Updated in-game Help & FAQ, app description, visible version, README and service-worker cache.
- No changes to payouts, upgrades, unlock thresholds, Prestige, saved map state or the local save key.

## Version 1.11.2 — Pressure gate edge coverage
- Widened the moving pressure gate's sweep so its 104px opening reaches both outer ball lanes.
- Prevents balls near the side rails from becoming permanently held outside the gate's travel range.
- No changes to payout values, upgrades, map unlocks, Prestige or save data.

## Version 1.11.1 — Eclipse Nexus obstacle expansion
- Expanded Eclipse Nexus from three to four rotating physical gear obstacles.
- Added a moving pressure gate with a sweeping 104px opening. Balls can rest on the rail, form temporary queues through gentle ball-to-ball collisions, then pass when the gap moves underneath.
- Added collision resolution for the gate and ball-to-ball contacts, with two correction passes and a permanent-clearance design to avoid wedging.
- Reserved a clear lane around the gate and gear housings; Obsidian Garden and Aurora Foundry are unchanged.
- Updated Help & FAQ, PWA description, visible version and service-worker cache to 1.11.1.
- No changes to map unlock costs, payout multipliers, upgrade prices, Prestige or save schema.

## Version 1.11.0 — Eclipse Nexus and three-map progression
- Added the third map, Eclipse Nexus, unlocked at 2,500,000 ◈ lifetime earnings, with its own map-specific upgrade track and payout profile.
- Added three rotating physical gear obstacles to Eclipse Nexus. Their teeth deflect and slow balls briefly; they do not permanently trap balls. Obsidian Garden and Aurora Foundry retain their original peg-only arenas.
- Added Eclipse Nexus payout zones (0.40×, 0.75×, 1.15×, 1.85×, 3.20×) and weighted probability estimates for background/offline production.
- Introduced modest map-specific regular-upgrade cost scaling: Obsidian 1.00×, Aurora 1.08×, Eclipse 1.18×. Auto Double remains 10,000,000 ◈ per map and is available for new purchases after all three maps unlock.
- Preserved previously purchased Auto Double upgrades through the new unlock requirement and through Prestige.
- Fixed Gentle Current so levels above 16 continue to improve launch speed gradually instead of becoming ineffective at the old 480ms floor.
- Aligned Double Impulse's actual chance with its description and production estimate: 5 percentage points per level, capped at 60%.
- Changed Gravity Field steering to a gentle rightward bias, matching its higher-zone bonus.
- Expanded map state, income history, save migration and Prestige reset handling from two maps to three. Kept the existing localStorage key so existing two-map saves migrate without deleting progress.
- Bumped the visible app version, PWA cache and documentation to 1.11.0.

## Version 1.10.5 — Unified brand name
- Standardized the public-facing product name as “ZEN IDLE ORBITAL” without a dash or dot between IDLE and ORBITAL.
- Updated the Help & FAQ kicker to “ZEN IDLE ORBITAL · PLAYER GUIDE”.
- Updated the footer to “© 2026 ZEN IDLE ORBITAL · ALL RIGHTS RESERVED”.
- Updated the HTML title, iPhone web-app title, PWA name, orientation notice, update messages and in-game save/error messages.
- Kept the header lockup visually unchanged: “ZEN IDLE” above “ORBITAL”. The PWA short name remains “ZEN IDLE” to fit Home Screen labels.
- Preserved the existing localStorage save key, icons, maps, gameplay, economy and upgrade data.

## Version 1.10.4 — Clean brand subtitle
- Removed the small decorative dash before ORBITAL in the top-left brand lockup.
- Kept the ZEN IDLE and ORBITAL typography, spacing, app emblem and header controls otherwise unchanged.
- Updated the visible version badge and service-worker cache to 1.10.4.
- No gameplay, save data, icon assets or economy changes.

## Version 1.10.3 — Unified app icon
- Replaced the legacy circular target icon with a static version of the exact Orbital emblem used in the in-game top-left brand mark.
- Applied the same mint orbital ring, central core, satellite and dark teal glass-style tile to the SVG favicon, Apple touch icon, Android/PWA 192px icon and 512px icon.
- Kept the emblem static for app icons; the in-game brand mark remains animated.
- Updated the service-worker cache version so installed Home Screen apps can detect the new icon assets.
- No gameplay, save data, income, upgrades, maps or economy changes.

## Version 1.10.2 — Compact balance and stable mobile header
- Added compact short-scale number suffixes for large values (K, M, B, T, Qa, Qi, Sx, Sp, Oc, No and Dc) so late-game balances and statistics remain readable.
- Reworked the top header into a constrained responsive layout; the balance has a fixed responsive width and cannot push the version, help or settings controls out of position.
- Added safe overflow handling and a narrow-screen fallback while retaining the existing brand, version badge and controls.
- Preserved all game logic, balances, upgrades, maps, payout values, measured-income tracking and saved progress.
- Updated the service-worker cache version for the player-confirmed update flow.

## Version 1.10.1 — Measured income statistics and payout labels
- Replaced the theoretical equal-probability INCOME / MIN figures with rolling, credited-income averages over up to five minutes.
- Active-map measurements use actual ball payouts and their landed payout-zone multipliers.
- Background-map and offline measurements use the time-distributed simulated earnings actually credited to the shared balance.
- The top TOTAL INCOME / MIN adds the measured rates of every unlocked map; the arena tile and map cards show the selected/individual map rate.
- Shows CALCULATING… until at least one minute of measurement is available for a map.
- Changed the highest payout-zone caption from AURORA to MAX on both maps; FLOW and BONUS remain unchanged.
- Preserves existing saves and does not change payout multipliers, physics, upgrade prices, or the economy.

## Version 1.10.0 — Touch protection, portrait play and copyright
- Disabled text selection, iOS copy/look-up callouts, context menus and dragging throughout the game interface while keeping regular taps and controls functional.
- Strengthened gesture handling against pinch zoom and double-tap zoom; the arena continues to support vertical page scrolling.
- Enforced portrait-only play on touch devices with a dedicated landscape blocking screen, and retained the portrait orientation preference in the PWA manifest.
- Added a subtle copyright footer: © 2026 ZEN IDLE · ORBITAL · ALL RIGHTS RESERVED.
- Kept the version badge in the top header and removed the duplicate version number from the footer.
- No changes to game economy, maps, upgrades, offline progress, prestige or saved data.

## Version 1.9.9 — Minimal arena backgrounds
- Removed all decorative gear/cog drawings from the background of both maps.
- Preserved the arena grid, pegs, balls, payout chambers, map colors and gameplay effects.
- Kept motion-related ball trails and particles unchanged.
- Updated the service-worker cache version for the player-confirmed app update flow.
- No changes to production, upgrades, offline progress, prestige or save data.

## Version 1.9.8 — Map-specific income statistic
- Added an INCOME / MIN tile to the arena statistics.
- The displayed value is calculated from the selected map's own upgrades, production rate and payout multipliers.
- Switching between Obsidian Garden and Aurora Foundry updates the tile to that map's income rate.
- Kept the global TOTAL INCOME / MIN statistic as the combined rate across all unlocked maps.
- Arranged the four arena statistics in a balanced 2×2 grid.
- No changes to payouts, upgrades, offline progress, prestige or save data.

## Version 1.9.7 — Cleaner arena statistics
- Removed the redundant AUTO DOUBLE / READY TO BUY status tile from the arena footer.
- Kept the Auto Double upgrade, its purchase flow and its automatic bonus-ball behavior unchanged.
- Reflowed the remaining three statistics into a three-column desktop layout.
- Updated the service-worker cache version so the app can detect and install this release.

# Changelog

## Version 1.9.6 — Cleaner map header
- Removed the redundant “MAP 01” label and “SIMULATION RUNNING” status from the arena header.
- The selected map name remains visible and changes when switching maps.
- Kept the map switcher and all map status, unlock, income and gameplay behavior unchanged.
- Preserved the existing save data and gameplay systems.

# Changelog

## Version 1.9.5 — iPhone Home Screen icon
- Added a static PNG version of the in-game Orbital emblem for iOS Home Screen icons.
- Added 192px and 512px PNG icons to the PWA manifest.
- Added the `apple-touch-icon` link for Safari on iPhone.
- Added all icon assets to the service-worker app shell cache.
- No gameplay, economy, update flow, or save data changes.


## Version 1.9.4 — Update activation fix
- Fixed the manual update flow that could remain stuck on “UPDATING…” in an iOS Home Screen web app.
- Removed `client.navigate()` from the service-worker `activate` event to avoid an activation/navigation deadlock.
- Reloads the page after `controllerchange`, with a worker-state fallback.
- Added a 15-second failure timeout and restores a usable “TRY AGAIN” button if activation does not complete.
- Preserves manual confirmation, 30-second update checks, local saves, gameplay and economy.

## Version 1.9.3 — Side-rail physics fix
- Moved outer peg columns inward on both maps and strengthened side-rail collision resolution.
