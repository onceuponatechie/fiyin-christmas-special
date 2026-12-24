# The Fiyin Christmas Special
A personal, mobile-first Christmas arcade for Fiyin. Static ES modules, Canvas 2D games, locally stored progress. No backend or account required.

## Run
Serve the `dist` directory with a local static server (e.g. `python3 -m http.server 8000 --directory dist`). Open localhost:8000.

## Score and gifts
Maximum 1,000 points. Reward thresholds and text are in `dist/core.mjs` (draft pending Essy's approval). Dates do not award or cost points. The shareable date ticket is generated locally as a PNG. Progress is saved on this device, not synced.

## Testing
`node --test tests/*.test.mjs`.
