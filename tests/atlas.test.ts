import { test } from "node:test";
import assert from "node:assert/strict";
import {
  analisar, approachYears, absoluteMagnitude, distanceModulus,
  lightTravelYears, sizeRatio, ErroAtlas,
} from "../src/atlas.ts";
import { executarDemo, GALAXIAS_DEMO } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("distance modulus and absolute magnitude for Andromeda", () => {
  // 2.537 Mly = 777,956 pc -> mu = 5*log10(777956)-5 ≈ 24.454
  const mu = distanceModulus(2.537);
  assert.ok(mu !== null && Math.abs(mu - 24.454) < 0.01, `mu=${mu}`);
  const M = absoluteMagnitude(3.44, 2.537);
  assert.ok(M !== null && Math.abs(M - -21.014) < 0.01, `M=${M}`);
  // 10 pc exactly -> mu = 0
  assert.ok(Math.abs((distanceModulus(10 / 0.306601 / 1e6) as number)) < 0.001);
});

test("distance zero (Milky Way) has no modulus/absolute magnitude", () => {
  assert.equal(distanceModulus(0), null);
  assert.equal(absoluteMagnitude(-6.5, 0), null);
  assert.equal(lightTravelYears(0), 0);
});

test("light travel time is the distance in years", () => {
  assert.equal(lightTravelYears(2.537), 2_537_000);
  assert.equal(lightTravelYears(0.163), 163_000);
});

test("approach estimate only for negative radial velocity, Andromeda ~2.5 Gyr", () => {
  const y = approachYears(2.537, -301);
  assert.ok(y !== null && y > 2.4e9 && y < 2.7e9, `approach=${y}`);
  assert.equal(approachYears(0.163, 278), null);
  assert.equal(approachYears(1, 0), null);
  assert.equal(approachYears(0, -100), null);
  // twice the speed, half the time (linear estimate)
  const fast = approachYears(2.537, -602) as number;
  assert.ok(Math.abs(fast * 2 - (y as number)) <= 2);
});

test("size ratio vs the 100 kly Milky Way reference", () => {
  assert.equal(sizeRatio(152), 1.52);
  assert.equal(sizeRatio(61), 0.61);
  assert.equal(sizeRatio(50, 50), 1);
});

test("demo catalogue: sorted, summary and rankings", () => {
  const a = executarDemo();
  assert.equal(a.summary.galaxyCount, 15);
  assert.equal(a.summary.withinFilterCount, 15);
  assert.equal(a.galaxies[0].id, "MW");
  assert.equal(a.summary.nearestId, "LMC");
  assert.equal(a.summary.farthestId, "WLM");
  assert.equal(a.summary.largestId, "M31");
  assert.equal(a.summary.brightestAbsoluteId, "M31");
  assert.equal(a.summary.fastestApproachingId, "IC10");
  assert.equal(a.rankings.nearest[1], "LMC");
  assert.equal(a.rankings.largest[0], "M31");
  assert.ok(a.summary.approachingCount >= 8);
  const m31 = a.galaxies.find((g) => g.id === "M31");
  assert.equal(m31?.motion, "approaching");
  assert.equal(a.galaxies.find((g) => g.id === "LMC")?.motion, "receding");
  // deterministic
  assert.deepEqual(executarDemo(), a);
});

test("max-distance filter keeps only the inner neighbourhood", () => {
  const a = analisar(GALAXIAS_DEMO, { maxDistanceMly: 1.0 });
  assert.deepEqual(a.galaxies.map((g) => g.id), ["MW", "LMC", "SMC", "FORNAX", "LEO1"]);
  assert.equal(a.summary.withinFilterCount, 5);
  assert.equal(a.summary.galaxyCount, 15);
  const b = analisar({ galaxies: GALAXIAS_DEMO, maxDistanceMly: 0.2 });
  assert.deepEqual(b.galaxies.map((g) => g.id), ["MW", "LMC"]);
});

test("invalid input is rejected with ErroAtlas", () => {
  assert.throws(() => analisar([]), ErroAtlas);
  assert.throws(() => analisar({}), ErroAtlas);
  assert.throws(() => analisar([{ id: "X", distanceMly: -1, apparentMagnitude: 1, diameterKly: 1, radialVelocityKmS: 0 }]), ErroAtlas);
  assert.throws(() => analisar([{ id: "X", distanceMly: 1, apparentMagnitude: 1, diameterKly: 0, radialVelocityKmS: 0 }]), ErroAtlas);
  assert.throws(() => analisar([{ id: "X", distanceMly: "far", apparentMagnitude: 1, diameterKly: 1, radialVelocityKmS: 0 }]), ErroAtlas);
  const dup = { id: "X", name: "X", type: "dE", distanceMly: 1, apparentMagnitude: 1, diameterKly: 1, radialVelocityKmS: 0 };
  assert.throws(() => analisar([dup, dup]), ErroAtlas);
  assert.throws(() => analisar(GALAXIAS_DEMO, { maxDistanceMly: -1 }), ErroAtlas);
});

test("chart is deterministic SVG with rings and galaxy labels", () => {
  const svg = gerarGrafico();
  assert.equal(gerarGrafico(), svg);
  assert.ok(svg.startsWith("<svg"));
  assert.ok(svg.includes("M31") && svg.includes("2.5 Mly") && svg.includes("#a78bfa"));
});
