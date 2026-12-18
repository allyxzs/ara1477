# ARA 1477 · Local Group Atlas

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1477 demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1477 logo" width="120">

**Our galactic neighbourhood, ring by ring.** A local, private atlas of the
nearby galaxies of the Local Group — the Milky Way as home reference,
Andromeda (M31), Triangulum (M33), the Large and Small Magellanic Clouds,
Barnard's Galaxy (NGC 6822), IC 1613, M32, M110, WLM and their dwarf
neighbours — with the numbers that make the neighbourhood real: distance
modulus, absolute magnitude, light-travel time, a simple linear approach
estimate, size ratio vs the Milky Way, a max-distance filter and rankings.

TypeScript on Node 22+ (native type stripping), **zero dependencies**,
server bound to `127.0.0.1:14770` only. Nothing leaves your machine.

![Neighbourhood ring map](assets/print.png)

## What it computes

For each galaxy (type, distance in Mly, apparent magnitude, diameter in
kly, radial velocity in km/s):

- **Distance modulus** μ = 5·log₁₀(d_pc) − 5 and **absolute magnitude**
  M = m − μ (undefined at distance zero — we live inside the Milky Way).
- **Light-travel time**: the light arriving today left `distance` years ago.
- **Linear approach estimate** for galaxies with negative radial velocity:
  distance ÷ |velocity|. Andromeda at −301 km/s → ≈ **2.53 Gyr**.
- **Size ratio** vs the Milky Way reference diameter (~100 kly):
  Andromeda ≈ 1.52×, Triangulum ≈ 0.61×, LMC ≈ 0.14×.
- **Filter** by maximum distance and **rankings**: nearest, largest,
  brightest (absolute), fastest approaching.

## Demo (real output)

```text
$ ./bin/ara1477 demo
ARA 1477 Local Group Atlas — demo (approximate Local Group catalogue) (2026-12-18)
Galaxies: 15/15 within 3.04 Mly · median distance 2.2 Mly · approaching: 10
Nearest neighbour: LMC · Farthest: WLM · Largest: M31 · Brightest (absolute): M31 · Fastest approaching: IC10

Galaxies by distance (Mly · abs. mag · light time · approach estimate · size vs Milky Way):
  MW       Milky Way                           0.000 Mly  M=  —    light      0 yr  approach         —  1.00x MW  reference
  LMC      Large Magellanic Cloud              0.163 Mly  M=-17.59  light 163000 yr  approach         —  0.14x MW  receding
  ...
  M31      Andromeda (M31)                     2.537 Mly  M=-21.01  light  2.54 Myr  approach  2.53 Gyr  1.52x MW  approaching
  M33      Triangulum (M33)                    2.730 Mly  M=-18.89  light  2.73 Myr  approach  4.57 Gyr  0.61x MW  approaching
  WLM      Wolf-Lundmark-Melotte (WLM)         3.040 Mly  M=-13.85  light  3.04 Myr  approach  7.47 Gyr  0.08x MW  approaching
```

The demo is deterministic and offline: a fixed, approximate catalogue of
15 galaxies with a fixed reference date (2026-12-18).

![Neighbourhood rings chart](assets/grafico.svg)

## Run it

Requires Node 22+ (for native TypeScript type stripping). No install step.

```bash
./bin/ara1477 demo                                   # offline demo
./bin/ara1477 demo --json                            # same, as JSON
./bin/ara1477 atlas exemplo/galaxies.json            # analyse your galaxies
./bin/ara1477 atlas exemplo/galaxies.json --max-distance 1   # inner 1 Mly only
./bin/ara1477 grafico > assets/grafico.svg           # deterministic chart
./bin/ara1477 serve                                  # http://127.0.0.1:14770/
./bin/ara1477 --version
make check                                           # tests + chart diff + demo + example
```

Input JSON: an array of galaxies, or
`{"galaxies":[...], "maxDistanceMly": 3.2, "referenceDiameterKly": 100}`.
Each galaxy: `id`, `name`, `type`, `distanceMly` (≥ 0),
`apparentMagnitude`, `diameterKly` (> 0), `radialVelocityKmS`
(negative = approaching). See `exemplo/galaxies.json`.

## Web UI

`serve` opens a dark premium neighbourhood map: concentric distance rings
around the Milky Way with galaxies plotted by a golden-angle layout (dot
size = diameter, magenta = approaching), a **max-distance slider**, sort
pills (nearest / largest / brightest / fastest approaching), big-number
stats, a galaxy detail card and neighbour cards. The interface is fully
trilingual — **EN (default) / PT / ES** selector, preference saved in
`localStorage`, document language follows your choice, no CDN.

## API (127.0.0.1:14770 only)

| Route | Description |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1477","porta":14770}` |
| `GET /api/demo` | the approximate catalogue, analysed |
| `POST /api/atlas` | analyse your galaxy JSON (same format as the CLI file) |

## Tests

```bash
node --test tests/*.test.ts   # or: make test
```

Core calculations (modulus, absolute magnitude, light time, approach
estimate, size ratio, filter, rankings, validation), HTTP health/demo/
atlas/page, i18n key parity across EN/PT/ES, and the three READMEs
linking to each other. `make check` also diffs `assets/grafico.svg`
against a fresh `grafico` run (byte-for-byte deterministic).

## Privacy

Local-first by construction: standard library only, zero dependencies, no
network calls, no telemetry, no CDN. The server listens on
`127.0.0.1:14770` and your galaxy lists never leave the machine.

## Honest limits

- Catalogue values are **rounded textbook approximations** (distances,
  magnitudes, diameters and heliocentric radial velocities vary by source
  and keep being refined). Good for exploring the neighbourhood, not for
  research.
- The approach time is a **simple linear estimate** (distance ÷ radial
  speed), **not an N-body simulation**: gravity accelerates Andromeda,
  transverse motion matters, and the real encounter story is richer.
- Apparent magnitudes are as seen from Earth; the Milky Way's own entry is
  a home reference, so its modulus/absolute magnitude are undefined here.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
