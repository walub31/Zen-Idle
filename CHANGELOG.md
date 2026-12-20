# Changelog

## Version 1.9.4 — Update activation fix
- Fixed the manual update flow that could remain stuck on “UPDATING…” in an iOS Home Screen web app.
- Removed `client.navigate()` from the service-worker `activate` event to avoid an activation/navigation deadlock.
- Reloads the page after `controllerchange`, with a worker-state fallback.
- Added a 15-second failure timeout and restores a usable “TRY AGAIN” button if activation does not complete.
- Preserves manual confirmation, 30-second update checks, local saves, gameplay and economy.

## Version 1.9.3 — Side-rail physics fix
- Moved outer peg columns inward on both maps and strengthened side-rail collision resolution.
