# Changelog

## Version 1.8
- Fixed app-switch return handling: checkpoint on `visibilitychange` / `pagehide`, then calculate and show Welcome Back earnings immediately on `visibilitychange` / `pageshow`.
- Background visits of at least one second now count toward offline earnings.
- Rebalanced Prestige with a gently progressive formula: `floor((run earnings / 100,000)^1.05)`. Example: 1,000,000 ◈ grants 11 Gravity Cores, compared with 10 Cores from ten separate minimum runs.
- Corrected Gravity Core income application so each Core adds exactly 10% once.
- Added save-version migration for in-flight balls from older versions.
- Updated app version and service-worker cache to 1.8.

## Version 1.7
- Renamed the game identity to Zen Idle – Orbital.
- Refined the header and mobile sizing.
