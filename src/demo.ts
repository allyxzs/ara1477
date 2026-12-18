// demo.ts — deterministic offline demo: approximate Local Group catalogue,
// fixed reference date. Values are rounded textbook figures (distance in
// million light-years, apparent magnitude, diameter in thousand
// light-years, heliocentric radial velocity in km/s) — good for exploring
// the neighbourhood, not for research.
import { analisar } from "./atlas.ts";
import type { AtlasResult, GalaxyInput } from "./atlas.ts";

export const DATA_REFERENCIA = "2026-12-18";

export const GALAXIAS_DEMO: GalaxyInput[] = [
  { id: "MW", name: "Milky Way", type: "SBbc barred spiral", distanceMly: 0, apparentMagnitude: -6.5, diameterKly: 100, radialVelocityKmS: 0 },
  { id: "LMC", name: "Large Magellanic Cloud", type: "SBm irregular", distanceMly: 0.163, apparentMagnitude: 0.9, diameterKly: 14, radialVelocityKmS: 278 },
  { id: "SMC", name: "Small Magellanic Cloud", type: "SBm irregular", distanceMly: 0.206, apparentMagnitude: 2.7, diameterKly: 7, radialVelocityKmS: 158 },
  { id: "FORNAX", name: "Fornax Dwarf", type: "dSph dwarf spheroidal", distanceMly: 0.46, apparentMagnitude: 9.3, diameterKly: 2, radialVelocityKmS: 53 },
  { id: "LEO1", name: "Leo I", type: "dSph dwarf spheroidal", distanceMly: 0.82, apparentMagnitude: 11.2, diameterKly: 2, radialVelocityKmS: 282 },
  { id: "NGC6822", name: "Barnard's Galaxy (NGC 6822)", type: "IB irregular", distanceMly: 1.63, apparentMagnitude: 9.3, diameterKly: 7, radialVelocityKmS: -57 },
  { id: "NGC185", name: "NGC 185", type: "dE dwarf elliptical", distanceMly: 2.08, apparentMagnitude: 9.2, diameterKly: 3.5, radialVelocityKmS: -202 },
  { id: "IC10", name: "IC 10", type: "IBm irregular", distanceMly: 2.2, apparentMagnitude: 10.4, diameterKly: 5, radialVelocityKmS: -348 },
  { id: "IC1613", name: "IC 1613", type: "IB irregular", distanceMly: 2.38, apparentMagnitude: 9.2, diameterKly: 10, radialVelocityKmS: -234 },
  { id: "M32", name: "M32", type: "cE compact elliptical", distanceMly: 2.49, apparentMagnitude: 8.08, diameterKly: 6.5, radialVelocityKmS: -200 },
  { id: "M31", name: "Andromeda (M31)", type: "SA(s)b spiral", distanceMly: 2.537, apparentMagnitude: 3.44, diameterKly: 152, radialVelocityKmS: -301 },
  { id: "NGC147", name: "NGC 147", type: "dE dwarf elliptical", distanceMly: 2.58, apparentMagnitude: 9.5, diameterKly: 8, radialVelocityKmS: -193 },
  { id: "M110", name: "M110", type: "dE dwarf elliptical", distanceMly: 2.69, apparentMagnitude: 8.5, diameterKly: 17, radialVelocityKmS: -241 },
  { id: "M33", name: "Triangulum (M33)", type: "SA(s)cd spiral", distanceMly: 2.73, apparentMagnitude: 5.72, diameterKly: 61, radialVelocityKmS: -179 },
  { id: "WLM", name: "Wolf-Lundmark-Melotte (WLM)", type: "IB irregular", distanceMly: 3.04, apparentMagnitude: 11.0, diameterKly: 8, radialVelocityKmS: -122 },
];

export function executarDemo(): AtlasResult {
  return analisar(GALAXIAS_DEMO, { referenceDate: DATA_REFERENCIA });
}

const fmtYears = (y: number | null): string =>
  y === null ? "—" : y >= 1e9 ? `${(y / 1e9).toFixed(2)} Gyr`
  : y >= 1e6 ? `${(y / 1e6).toFixed(2)} Myr` : `${y} yr`;

export function relatorioDemo(a: AtlasResult = executarDemo(), titulo = "demo (approximate Local Group catalogue)"): string {
  const s = a.summary;
  const lines = [
    `ARA 1477 Local Group Atlas — ${titulo} (${a.referenceDate})`,
    `Galaxies: ${s.withinFilterCount}/${s.galaxyCount} within ${s.maxDistanceMly} Mly · median distance ${s.medianDistanceMly} Mly · approaching: ${s.approachingCount}`,
    `Nearest neighbour: ${s.nearestId} · Farthest: ${s.farthestId} · Largest: ${s.largestId} · Brightest (absolute): ${s.brightestAbsoluteId} · Fastest approaching: ${s.fastestApproachingId}`,
    "",
    "Galaxies by distance (Mly · abs. mag · light time · approach estimate · size vs Milky Way):",
    ...a.galaxies.map((g) =>
      `  ${g.id.padEnd(8)} ${g.name.padEnd(34)} ${g.distanceMly.toFixed(3).padStart(6)} Mly  M=${g.absoluteMagnitude === null ? "  —  " : g.absoluteMagnitude.toFixed(2).padStart(6)}  light ${fmtYears(g.lightTravelYears).padStart(9)}  approach ${fmtYears(g.approachYears).padStart(9)}  ${g.sizeRatioVsMilkyWay.toFixed(2)}x MW  ${g.motion}`),
    "",
    `Rankings — nearest: ${a.rankings.nearest.join(", ")}`,
    `Rankings — largest: ${a.rankings.largest.join(", ")}`,
    `Rankings — brightest absolute: ${a.rankings.brightestAbsolute.join(", ")}`,
    `Rankings — fastest approaching: ${a.rankings.fastestApproaching.join(", ")}`,
    "",
    "Note: catalogue values are rounded approximations. The approach time",
    "is a simple linear estimate (distance / radial speed), not an N-body",
    "simulation — gravity and transverse motion will change the real story.",
  ];
  return lines.join("\n") + "\n";
}
