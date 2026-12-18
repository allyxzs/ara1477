import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1477", porta: 14770 });
});

test("GET /api/demo returns the Local Group catalogue", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.summary.galaxyCount, 15);
  assert.equal(d.summary.nearestId, "LMC");
  const m31 = d.galaxies.find((g: { id: string }) => g.id === "M31");
  assert.ok(m31.approachYears > 2.4e9);
});

test("POST /api/atlas analyses user galaxies with filter", async () => {
  const r = await fetch(`${baseUrl}/api/atlas`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({
      maxDistanceMly: 1,
      galaxies: [
        { id: "HOME", name: "Home", type: "spiral", distanceMly: 0, apparentMagnitude: -6, diameterKly: 100, radialVelocityKmS: 0 },
        { id: "NEAR", name: "Near", type: "irregular", distanceMly: 0.5, apparentMagnitude: 5, diameterKly: 10, radialVelocityKmS: -50 },
        { id: "FAR", name: "Far", type: "spiral", distanceMly: 9, apparentMagnitude: 8, diameterKly: 90, radialVelocityKmS: 300 },
      ],
    }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.deepEqual(d.galaxies.map((g: { id: string }) => g.id), ["HOME", "NEAR"]);
  assert.equal(d.summary.fastestApproachingId, "NEAR");
});

test("POST /api/atlas rejects invalid JSON and invalid galaxies", async () => {
  const bad = await fetch(`${baseUrl}/api/atlas`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/atlas`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ galaxies: [{ id: "Z", distanceMly: -3 }] }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual map page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1477"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  assert.ok(html.includes('id="maxDist"'));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
