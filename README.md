# ZEN IDLE ORBITAL (Version 1.21.0)

## Version 1.21.0
Removed direct ball spawning from pointer taps anywhere on the arena. Manual bonus-ball launches now happen only through the DOUBLE TAP control; passive idle spawning, Auto Double and the dedicated Nova Ball Storm control remain unchanged. Existing saves and progression are preserved.

## Version 1.20.0
Removed the centered pop-up notification shown after every upgrade purchase. Upgrades now apply immediately and refresh the upgrade list and balance without covering the interface. Other useful notifications (map unlocks, map switching, saving, Prestige and Ball Storm) remain available. Player saves and gameplay are unchanged.

## Version 1.19.0
Unified the upgrade interface across all four maps with one shared slate-and-mint color palette, consistent card shapes, icons and purchase buttons. Removed the two-column mobile upgrade layout so each upgrade appears as a full-width, consistently aligned row with its purchase button on the right. Map-specific arena colors and gameplay remain unchanged. Existing player saves, save key, schema, upgrade costs and mechanics are preserved.

## Version 1.18.0
Gave all four maps distinct upgrade-panel visuals, including map-specific card shapes, colors, icon treatments and purchase buttons. Replaced Nova Crucible's below-arena press-and-hold control with a glowing BALL STORM toggle in the arena's top-right corner: tap once to start the 120-ball-per-second storm, tap again to stop. Normal arena taps still launch one bonus ball. Existing save key, schema, upgrade ID and player progress are preserved.

## Version 1.17.0
Added a dedicated BALL STORM press-and-hold button below the Nova Crucible arena. The arena itself no longer triggers continuous Hold Launch; tapping the arena still launches only a regular single bonus ball. The button is visible on Nova Crucible, disabled until the Hold Launch upgrade is purchased, and stops firing immediately when released. Existing 120-ball-per-second rate, 400-ball cap, save key and save schema are preserved.

## Version 1.16.0
Quadrupled the Nova Crucible Hold Launch storm: twelve balls fire every 0.10 seconds (up to 120 balls per second), and up to 400 balls may remain active. Dense swarms use a batched rendering path to reduce per-ball glow/trail work on mobile. Hold Launch still requires a press-and-hold and stops on release. Existing save key and schema are unchanged.

## Version 1.15.0
Reworked Nova-only Hold Launch into a dense ball swarm. While pressed and held, it fires three balls every 0.10 seconds (up to 30 balls per second), with randomized sideways spread. Moving the finger sweeps the launch point; releasing stops the stream. The existing 100-ball arena safety cap remains in place. The existing save data and localStorage key are unchanged.

## Version 1.14.0
Added a Nova-only Hold Launch upgrade. Once purchased, press and hold anywhere in the Nova Crucible arena to release an additional ball immediately and then every 0.45 seconds until release. It is manual-only and does not affect background or offline production. The upgrade uses Nova's 1.34× regular upgrade cost factor and resets with regular upgrades on Prestige. The existing save key is unchanged; save schema version 12 migrates old map upgrades safely.
A calm gravity idle game with four distinct maps, map-specific upgrades, rotating obstacles, offline progress, permanent Gravity Core Prestige and a rapid Nova Crucible ball-storm ability.

## Version 1.10.5
Standardized the public-facing name as ZEN IDLE ORBITAL, with no separator between IDLE and ORBITAL. The Help & FAQ heading, copyright footer, HTML title, iPhone web-app title, PWA name and in-game product references now use the same name. The compact PWA short name remains ZEN IDLE. Existing saves and gameplay are unchanged.

## Version 1.10.4
Removed the small dash before ORBITAL in the top-left brand subtitle. The rest of the header and app icon remain unchanged.

## Version 1.10.3
The app icons now use the same Orbital emblem as the top-left in-game brand mark, rendered as a static icon for iOS, Android and browser/PWA shortcuts. The animated in-game logo is unchanged.

## Version 1.10.1
INCOME / MIN now shows a rolling average of credited income over up to five minutes. Active-map data comes from actual ball payouts; inactive and offline maps use the simulated accrual credited to the wallet. The total adds the measured rates of every unlocked map. The stat displays CALCULATING until one minute of measurement is available. The highest payout-zone caption is now MAX on both maps. Existing saves, payout values, upgrades and the economy are preserved.

## Version 1.10.0
The game interface now blocks text selection, iOS copy/look-up callouts, context menus and browser zoom gestures. Touch devices are restricted to portrait play with a landscape blocking screen as an iOS-compatible fallback. A subtle copyright notice appears at the bottom; the version badge remains only in the top header. Gameplay and save data are unchanged.

## Version 1.9.9
All decorative gear/cog graphics have been removed from the backgrounds of both maps for a cleaner arena. The grid, pegs, balls, payout chambers, map colors, ball trails and particles remain unchanged. No gameplay or save-data behavior changed.

## Version 1.9.8
The arena footer now displays INCOME / MIN for the selected map. It uses that map's own upgrade levels and expected production calculation. Switching maps updates this value; the top TOTAL INCOME / MIN remains the combined income from all unlocked maps. The four arena statistics are arranged in a balanced 2×2 grid.

## Version 1.9.7
The redundant AUTO DOUBLE / READY TO BUY status tile has been removed from the arena statistics. The Auto Double upgrade itself remains available in the Upgrades panel and its gameplay behavior is unchanged.

## Publish with GitHub Pages
Upload all files from this package to the repository root, replacing the previous versions. Keep the same Pages URL and repository path.

## Update flow (v1.9.4)
The app checks for a new service worker on launch, foreground return and every 30 seconds while visible. A new version appears as an in-app **UPDATE NOW** prompt. After confirmation, the waiting worker receives `SKIP_WAITING`, activates, claims the app window, and the page reloads on `controllerchange`. The service worker does not navigate clients from inside its `activate` event; this avoids an activation/navigation deadlock that can leave iOS Home Screen PWAs stuck on “UPDATING…”. If activation takes too long, the button resets to **TRY AGAIN** instead of remaining stuck.

Player progress remains in `localStorage` and is not deleted by an app update.

## Home Screen icon (iPhone and Android)
The package includes `apple-touch-icon.png` (180×180), `icon-192.png`, `icon-512.png` and `icon.svg`, all based on the same Orbital emblem used in the game header. iPhone: after publishing, remove the old Home Screen shortcut, open the GitHub Pages URL in Safari and use Share → Add to Home Screen again. Android: refresh the installed PWA or remove and add the shortcut again if its icon remains cached.
