// atlas.ts — testable core of ARA 1477 Local Group Atlas.
// Pure local computation over galaxy rows supplied by the user (or the
// built-in approximate catalogue): distance modulus, absolute magnitude,
// light-travel time, a simple linear approach estimate for galaxies with
// negative radial velocity, size ratio vs the Milky Way, distance filter
// and rankings. No network, no dependencies.

export class ErroAtlas extends Error {}

export interface GalaxyInput {
  id: string;
  name: string;
  type: string;
  distanceMly: number;
  apparentMagnitude: number;
  diameterKly: number;
  radialVelocityKmS: number;
}

export interface GalaxyResult extends GalaxyInput {
  distanceModulus: number | null;
  absoluteMagnitude: number | null;
  lightTravelYears: number;
  approachYears: number | null;
  sizeRatioVsMilkyWay: number;
  motion: "reference" | "approaching" | "receding" | "still";
}

export interface AtlasSummary {
  galaxyCount: number;
  withinFilterCount: number;
  maxDistanceMly: number;
  referenceDiameterKly: number;
  nearestId: string | null;
  farthestId: string | null;
  largestId: string | null;
  brightestAbsoluteId: string | null;
  fastestApproachingId: string | null;
  approachingCount: number;
  medianDistanceMly: number;
}

export interface AtlasResult {
  referenceDate: string;
  galaxies: GalaxyResult[];
  rankings: {
    nearest: string[];
    largest: string[];
    brightestAbsolute: string[];
    fastestApproaching: string[];
  };
  summary: AtlasSummary;
}

export const MILKY_WAY_DIAMETER_KLY = 100;
const PC_PER_LY = 0.306601;
const KM_PER_LY = 9.4607e12;
const SECONDS_PER_YEAR = 365.25 * 24 * 3600;

const round = (v: number, places = 3): number => {
  const f = 10 ** places;
  return Math.round(v * f) / f;
};

/** Distance modulus mu = 5*log10(d_pc) - 5. Null at distance zero (home). */
export function distanceModulus(distanceMly: number): number | null {
  if (distanceMly <= 0) return null;
  const dPc = distanceMly * 1e6 * PC_PER_LY;
  return round(5 * Math.log10(dPc) - 5);
}

/** Absolute magnitude M = m - mu. Null when mu is undefined (distance 0). */
export function absoluteMagnitude(apparentMagnitude: number, distanceMly: number): number | null {
  const mu = distanceModulus(distanceMly);
  return mu === null ? null : round(apparentMagnitude - mu);
}

/** Years the light we see today has been travelling. */
export function lightTravelYears(distanceMly: number): number {
  return Math.round(distanceMly * 1e6);
}

/**
 * Simple linear approach estimate: distance / |radial velocity|.
 * Only for negative radial velocity; NOT an N-body simulation (it ignores
 * gravity, transverse motion and acceleration entirely).
 */
export function approachYears(distanceMly: number, radialVelocityKmS: number): number | null {
  if (distanceMly <= 0 || radialVelocityKmS >= 0) return null;
  const km = distanceMly * 1e6 * KM_PER_LY;
  return Math.round(km / (Math.abs(radialVelocityKmS) * SECONDS_PER_YEAR));
}

export function sizeRatio(diameterKly: number, referenceKly = MILKY_WAY_DIAMETER_KLY): number {
  return round(diameterKly / referenceKly);
}

function num(v: unknown, field: string, id: string): number {
  if (typeof v !== "number" || !Number.isFinite(v))
    throw new ErroAtlas(`galaxy ${id}: ${field} must be a finite number`);
  return v;
}

function parseGalaxy(raw: unknown, i: number): GalaxyInput {
  if (typeof raw !== "object" || raw === null)
    throw new ErroAtlas(`galaxies[${i}] must be an object`);
  const g = raw as Record<string, unknown>;
  const id = typeof g.id === "string" && g.id.trim() ? g.id.trim() : `G${i + 1}`;
  const name = typeof g.name === "string" && g.name.trim() ? g.name.trim() : id;
  const type = typeof g.type === "string" && g.type.trim() ? g.type.trim() : "unknown";
  const distanceMly = num(g.distanceMly, "distanceMly", id);
  const apparentMagnitude = num(g.apparentMagnitude, "apparentMagnitude", id);
  const diameterKly = num(g.diameterKly, "diameterKly", id);
  const radialVelocityKmS = num(g.radialVelocityKmS, "radialVelocityKmS", id);
  if (distanceMly < 0) throw new ErroAtlas(`galaxy ${id}: distanceMly must be >= 0`);
  if (diameterKly <= 0) throw new ErroAtlas(`galaxy ${id}: diameterKly must be > 0`);
  return { id, name, type, distanceMly, apparentMagnitude, diameterKly, radialVelocityKmS };
}

export interface AtlasOptions {
  maxDistanceMly?: number;
  referenceDiameterKly?: number;
  referenceDate?: string;
}

/**
 * Analyse a galaxy list. Input: an array, or
 * { galaxies: [...], maxDistanceMly?, referenceDiameterKly? }.
 * The filter keeps galaxies with distanceMly <= maxDistanceMly
 * (default: no cut beyond the farthest row).
 */
export function analisar(input: unknown, opts: AtlasOptions = {}): AtlasResult {
  let rows: unknown;
  let maxDistanceMly = opts.maxDistanceMly;
  let referenceDiameterKly = opts.referenceDiameterKly ?? MILKY_WAY_DIAMETER_KLY;
  if (Array.isArray(input)) {
    rows = input;
  } else if (typeof input === "object" && input !== null) {
    const o = input as Record<string, unknown>;
    rows = o.galaxies;
    if (maxDistanceMly === undefined && typeof o.maxDistanceMly === "number")
      maxDistanceMly = o.maxDistanceMly;
    if (opts.referenceDiameterKly === undefined && typeof o.referenceDiameterKly === "number")
      referenceDiameterKly = o.referenceDiameterKly;
  }
  if (!Array.isArray(rows) || rows.length === 0)
    throw new ErroAtlas("input must be a non-empty array of galaxies or {galaxies:[...]}");
  if (referenceDiameterKly <= 0)
    throw new ErroAtlas("referenceDiameterKly must be > 0");
  if (maxDistanceMly !== undefined && (!Number.isFinite(maxDistanceMly) || maxDistanceMly < 0))
    throw new ErroAtlas("maxDistanceMly must be a finite number >= 0");

  const parsed = rows.map(parseGalaxy);
  const seen = new Set<string>();
  for (const g of parsed) {
    if (seen.has(g.id)) throw new ErroAtlas(`duplicate galaxy id: ${g.id}`);
    seen.add(g.id);
  }
  const cut = maxDistanceMly ?? Math.max(...parsed.map((g) => g.distanceMly));
  const kept = parsed.filter((g) => g.distanceMly <= cut);
  if (kept.length === 0) throw new ErroAtlas("no galaxies within maxDistanceMly");

  const galaxies: GalaxyResult[] = kept
    .map((g) => ({
      ...g,
      distanceModulus: distanceModulus(g.distanceMly),
      absoluteMagnitude: absoluteMagnitude(g.apparentMagnitude, g.distanceMly),
      lightTravelYears: lightTravelYears(g.distanceMly),
      approachYears: approachYears(g.distanceMly, g.radialVelocityKmS),
      sizeRatioVsMilkyWay: sizeRatio(g.diameterKly, referenceDiameterKly),
      motion: (g.distanceMly === 0 ? "reference"
        : g.radialVelocityKmS < 0 ? "approaching"
        : g.radialVelocityKmS > 0 ? "receding" : "still") as GalaxyResult["motion"],
    }))
    .sort((a, b) => a.distanceMly - b.distanceMly || a.id.localeCompare(b.id));

  const byId = (list: GalaxyResult[]) => list.map((g) => g.id);
  const nearest = [...galaxies].sort((a, b) => a.distanceMly - b.distanceMly);
  const largest = [...galaxies].sort((a, b) => b.diameterKly - a.diameterKly);
  const brightest = galaxies
    .filter((g) => g.absoluteMagnitude !== null)
    .sort((a, b) => (a.absoluteMagnitude as number) - (b.absoluteMagnitude as number));
  const approaching = galaxies
    .filter((g) => g.radialVelocityKmS < 0 && g.distanceMly > 0)
    .sort((a, b) => a.radialVelocityKmS - b.radialVelocityKmS);

  const distances = galaxies.map((g) => g.distanceMly).sort((a, b) => a - b);
  const mid = Math.floor(distances.length / 2);
  const median = distances.length % 2
    ? distances[mid]
    : round((distances[mid - 1] + distances[mid]) / 2);

  return {
    referenceDate: opts.referenceDate ?? "2026-12-18",
    galaxies,
    rankings: {
      nearest: byId(nearest),
      largest: byId(largest),
      brightestAbsolute: byId(brightest),
      fastestApproaching: byId(approaching),
    },
    summary: {
      galaxyCount: parsed.length,
      withinFilterCount: galaxies.length,
      maxDistanceMly: cut,
      referenceDiameterKly,
      nearestId: nearest.find((g) => g.distanceMly > 0)?.id ?? null,
      farthestId: nearest[nearest.length - 1]?.id ?? null,
      largestId: largest[0]?.id ?? null,
      brightestAbsoluteId: brightest[0]?.id ?? null,
      fastestApproachingId: approaching[0]?.id ?? null,
      approachingCount: approaching.length,
      medianDistanceMly: median,
    },
  };
}
