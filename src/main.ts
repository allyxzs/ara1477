// main.ts — CLI of ARA 1477 Local Group Atlas.
//
//   bin/ara1477 demo [--json]
//   bin/ara1477 atlas exemplo/galaxies.json [--json] [--max-distance 1.0]
//   bin/ara1477 grafico [file.svg]
//   bin/ara1477 serve [--porta 14770]
//   bin/ara1477 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analisar, ErroAtlas } from "./atlas.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1477 · Local Group Atlas ${VERSAO}
A neighbourhood map of the Local Group — local and private.

Explores nearby galaxies (Milky Way as reference, Andromeda, Triangulum,
the Magellanic Clouds and their dwarf neighbours): type, distance (Mly),
apparent magnitude, diameter (kly) and radial velocity (km/s) become
distance modulus, absolute magnitude, light-travel time, a simple linear
approach estimate, size ratio vs the Milky Way and rankings.

Usage:
  ./bin/ara1477 demo                              offline demo (approximate catalogue)
  ./bin/ara1477 demo --json                       the same demo as JSON
  ./bin/ara1477 atlas exemplo/galaxies.json       analyse galaxies from a JSON file
  ./bin/ara1477 atlas file.json --json            full analysis as JSON
  ./bin/ara1477 atlas file.json --max-distance 1  keep only galaxies within 1 Mly
  ./bin/ara1477 grafico                           print assets/grafico.svg
  ./bin/ara1477 grafico out.svg                   write the chart to out.svg
  ./bin/ara1477 serve                             atlas at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1477 --version                         version
  ./bin/ara1477 help                              this help

Input JSON: an array of galaxies, or {"galaxies":[...],
"maxDistanceMly": 3.2, "referenceDiameterKly": 100}. Each galaxy:
  id, name, type, distanceMly (>= 0), apparentMagnitude,
  diameterKly (> 0), radialVelocityKmS (negative = approaching).
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1477 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorioDemo(demo).trimEnd());
    } else if (cmd === "atlas") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (!file) throw new ErroAtlas("usage: ara1477 atlas <galaxies.json> [--json] [--max-distance Mly]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroAtlas(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const maxRaw = opcao(rest, "--max-distance");
      const maxDistanceMly = maxRaw === undefined ? undefined : Number(maxRaw);
      if (maxDistanceMly !== undefined && (!Number.isFinite(maxDistanceMly) || maxDistanceMly < 0))
        throw new ErroAtlas("--max-distance must be a number >= 0");
      const analise = analisar(parsed, { maxDistanceMly });
      console.log(rest.includes("--json") ? JSON.stringify(analise, null, 2) : relatorioDemo(analise, `atlas of ${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroAtlas("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
