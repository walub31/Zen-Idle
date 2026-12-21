# Zen Idle — Orbital (Version 1.10.2)
A calm gravity idle game with two independent maps, map-specific upgrades, offline progress and permanent Gravity Core Prestige.

## Version 1.10.2
Large values now use compact short-scale suffixes, and the mobile header has fixed responsive sizing so the balance cannot overlap the game title, version badge, help button or settings button. All saved progress and game-economy logic are preserved.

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

## Home Screen icon (iPhone)
The package includes `apple-touch-icon.png` (180×180), plus 192px and 512px PNG icons. Safari uses the Apple touch icon when the player adds the page to the Home Screen. After publishing, remove the old Home Screen shortcut and add it again from Safari to refresh its saved icon.
