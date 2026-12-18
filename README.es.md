# ARA 1477 · Atlas del Grupo Local

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demostración del ARA 1477](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo del ARA 1477" width="120">

**Nuestro vecindario galáctico, anillo a anillo.** Un atlas local y privado
de las galaxias cercanas del Grupo Local — la Vía Láctea como referencia de
casa, Andrómeda (M31), Triángulo (M33), la Gran y la Pequeña Nube de
Magallanes, la Galaxia de Barnard (NGC 6822), IC 1613, M32, M110, WLM y sus
vecinas enanas — con los números que hacen real el vecindario: módulo de
distancia, magnitud absoluta, tiempo de viaje de la luz, una estimación
lineal simple de acercamiento, razón de tamaño vs la Vía Láctea, filtro por
distancia máxima y rankings.

TypeScript en Node 22+ (type stripping nativo), **cero dependencias**,
servidor solo en `127.0.0.1:14770`. Nada sale de tu máquina.

![Mapa de anillos del vecindario](assets/print.png)

## Qué calcula

Para cada galaxia (tipo, distancia en millones de años luz, magnitud
aparente, diámetro en miles de años luz, velocidad radial en km/s):

- **Módulo de distancia** μ = 5·log₁₀(d_pc) − 5 y **magnitud absoluta**
  M = m − μ (indefinidos a distancia cero: vivimos dentro de la Vía Láctea).
- **Tiempo de viaje de la luz**: la luz que llega hoy salió hace
  `distancia` años.
- **Estimación lineal de acercamiento** para galaxias con velocidad radial
  negativa: distancia ÷ |velocidad|. Andrómeda a −301 km/s → ≈ **2,53 Gyr**.
- **Razón de tamaño** vs el diámetro de referencia de la Vía Láctea
  (~100 mil años luz): Andrómeda ≈ 1,52×, Triángulo ≈ 0,61×, GNM ≈ 0,14×.
- **Filtro** por distancia máxima y **rankings**: más cercanas, más grandes,
  más brillantes (absoluto), acercamiento más rápido.

## Demo (salida real)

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

La demo es determinista y offline: un catálogo fijo y aproximado de 15
galaxias, con fecha de referencia fija (2026-12-18).

![Gráfico de anillos del vecindario](assets/grafico.svg)

## Cómo ejecutarlo

Requiere Node 22+ (para el type stripping nativo de TypeScript). Sin instalar nada.

```bash
./bin/ara1477 demo                                   # demo offline
./bin/ara1477 demo --json                            # lo mismo, en JSON
./bin/ara1477 atlas exemplo/galaxies.json            # analiza tus galaxias
./bin/ara1477 atlas exemplo/galaxies.json --max-distance 1   # solo hasta 1 Mal
./bin/ara1477 grafico > assets/grafico.svg           # gráfico determinista
./bin/ara1477 serve                                  # http://127.0.0.1:14770/
./bin/ara1477 --version
make check                                           # pruebas + diff del gráfico + demo + ejemplo
```

JSON de entrada: un arreglo de galaxias, o
`{"galaxies":[...], "maxDistanceMly": 3.2, "referenceDiameterKly": 100}`.
Cada galaxia: `id`, `name`, `type`, `distanceMly` (≥ 0),
`apparentMagnitude`, `diameterKly` (> 0), `radialVelocityKmS`
(negativa = acercándose). Mira `exemplo/galaxies.json`.

## Interfaz web

El `serve` abre un mapa oscuro premium del vecindario: anillos concéntricos
de distancia alrededor de la Vía Láctea, con galaxias trazadas en espiral de
ángulo áureo (tamaño del punto = diámetro, magenta = acercándose), **slider
de distancia máxima**, píldoras de ordenación (más cercanas / más grandes /
más brillantes / acercamiento más rápido), estadísticas en números grandes,
ficha de la galaxia y tarjetas de las vecinas. La interfaz es trilingüe
completa: selector **EN (predeterminado) / PT / ES**, preferencia guardada
en `localStorage`, idioma del documento siguiendo tu elección, sin CDN.

## API (solo 127.0.0.1:14770)

| Ruta | Descripción |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1477","porta":14770}` |
| `GET /api/demo` | el catálogo aproximado, analizado |
| `POST /api/atlas` | analiza tu JSON de galaxias (mismo formato que el archivo de la CLI) |

## Pruebas

```bash
node --test tests/*.test.ts   # o: make test
```

Cálculos del núcleo (módulo, magnitud absoluta, tiempo de la luz, estimación
de acercamiento, razón de tamaño, filtro, rankings, validación), HTTP
health/demo/atlas/página, paridad de claves i18n EN/PT/ES y los tres
READMEs enlazándose entre sí. El `make check` también hace diff de
`assets/grafico.svg` contra una nueva ejecución de `grafico`
(determinista byte a byte).

## Privacidad

Local por construcción: solo biblioteca estándar, cero dependencias, sin
llamadas de red, sin telemetría, sin CDN. El servidor escucha en
`127.0.0.1:14770` y tus listas de galaxias nunca salen de la máquina.

## Límites honestos

- Los valores del catálogo son **aproximaciones redondeadas de libro de
  texto** (distancias, magnitudes, diámetros y velocidades radiales
  heliocéntricas varían según la fuente y se siguen refinando). Bueno para
  explorar el vecindario, no para investigación.
- El tiempo de acercamiento es una **estimación lineal simple** (distancia ÷
  velocidad radial), **no una simulación de N cuerpos**: la gravedad acelera
  a Andrómeda, el movimiento transversal importa y el encuentro real es más
  rico.
- Las magnitudes aparentes son como se ven desde la Tierra; la entrada de la
  Vía Láctea es una referencia de casa, así que su módulo/magnitud absoluta
  son indefinidos aquí.

## Licencia

MIT © 2026 allyxzs — mira [LICENSE](LICENSE).
