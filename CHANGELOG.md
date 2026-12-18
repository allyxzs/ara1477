# Changelog

## 1.0.0 — 2026-12-18

- First release: ARA 1477 Local Group Atlas, family 14xx Space / Sky /
  Frontiers.
- Approximate Local Group catalogue (15 galaxies, Milky Way as home
  reference): distance modulus, absolute magnitude, light-travel time,
  simple linear approach estimate for negative radial velocity, size
  ratio vs the Milky Way (~100 kly), max-distance filter and rankings
  (nearest, largest, brightest absolute, fastest approaching).
- CLI: `demo`, `atlas exemplo/galaxies.json [--max-distance Mly]`,
  `grafico`, `serve`, `--version`.
- Local API on 127.0.0.1:14770 (`/api/health`, `/api/demo`,
  `POST /api/atlas`) and a trilingual neighbourhood-ring map page
  (EN default, PT, ES) with distance slider, sort pills and a saved
  language preference.
- Deterministic demo and chart; honest limits (rounded values, linear
  approach estimate, not an N-body simulation).
