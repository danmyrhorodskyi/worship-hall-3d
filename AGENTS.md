# Project Rules — worship-hall-3d

## Verification Policy (Do NOT Use Browser)
- **Never** verify this project in a browser: do **not** invoke the `browser` subagent and do **not** start a local HTTP server (`python3 -m http.server`, etc.) for QA.
- Verify all changes using non-browser checks instead:
  1. **Syntax & Bundle**: run `node --check` on modified ES modules under `src/` and run `bun run build` (confirm zero errors and fresh `bundle.js`).
  2. **Static Cross-References**: verify `index.html` `?v=` cache-buster matches `CACHE_VER` in `src/main.js`, verify every static `document.getElementById(...)` referenced in `src/main.js` and `src/booth/boothApps.js` exists in `index.html`, and verify removed symbols/elements are absent.
  3. **Headless Three.js Scene & Geometry Verification**: run a headless Bun/Node script (with a lightweight Canvas2D mock) that builds `hall1Definition` and `hall2Definition`, checks bounding boxes / clearances / door cutouts / NaN vertices / camera frustum projections / `Raycaster` picking, and smoke-tests `applyState`, `applyChase`, `updateVisibility`, and `dispose`.
