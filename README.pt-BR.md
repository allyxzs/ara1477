# ARA 1477 · Atlas do Grupo Local

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demonstração do ARA 1477](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1477" width="120">

**Nossa vizinhança galáctica, anel por anel.** Um atlas local e privado das
galáxias próximas do Grupo Local — a Via Láctea como referência de casa,
Andrômeda (M31), Triângulo (M33), a Grande e a Pequena Nuvem de Magalhães,
a Galáxia de Barnard (NGC 6822), IC 1613, M32, M110, WLM e suas vizinhas
anãs — com os números que tornam a vizinhança real: módulo de distância,
magnitude absoluta, tempo de viagem da luz, uma estimativa linear simples
de aproximação, razão de tamanho vs a Via Láctea, filtro por distância
máxima e rankings.

TypeScript no Node 22+ (type stripping nativo), **zero dependências**,
servidor apenas em `127.0.0.1:14770`. Nada sai da sua máquina.

![Mapa de anéis da vizinhança](assets/print.png)

## O que ele calcula

Para cada galáxia (tipo, distância em milhões de anos-luz, magnitude
aparente, diâmetro em milhares de anos-luz, velocidade radial em km/s):

- **Módulo de distância** μ = 5·log₁₀(d_pc) − 5 e **magnitude absoluta**
  M = m − μ (indefinidos a distância zero — moramos dentro da Via Láctea).
- **Tempo de viagem da luz**: a luz que chega hoje saiu há `distância` anos.
- **Estimativa linear de aproximação** para galáxias com velocidade radial
  negativa: distância ÷ |velocidade|. Andrômeda a −301 km/s → ≈ **2,53 Gyr**.
- **Razão de tamanho** vs o diâmetro de referência da Via Láctea
  (~100 mil anos-luz): Andrômeda ≈ 1,52×, Triângulo ≈ 0,61×, GNM ≈ 0,14×.
- **Filtro** por distância máxima e **rankings**: mais próximas, maiores,
  mais brilhantes (absoluto), aproximação mais rápida.

## Demo (saída real)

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

A demo é determinística e offline: um catálogo fixo e aproximado de 15
galáxias, com data de referência fixa (2026-12-18).

![Gráfico de anéis da vizinhança](assets/grafico.svg)

## Como rodar

Requer Node 22+ (para o type stripping nativo de TypeScript). Sem instalar nada.

```bash
./bin/ara1477 demo                                   # demo offline
./bin/ara1477 demo --json                            # idem, em JSON
./bin/ara1477 atlas exemplo/galaxies.json            # analisa suas galáxias
./bin/ara1477 atlas exemplo/galaxies.json --max-distance 1   # só até 1 Mal
./bin/ara1477 grafico > assets/grafico.svg           # gráfico determinístico
./bin/ara1477 serve                                  # http://127.0.0.1:14770/
./bin/ara1477 --version
make check                                           # testes + diff do gráfico + demo + exemplo
```

JSON de entrada: um array de galáxias, ou
`{"galaxies":[...], "maxDistanceMly": 3.2, "referenceDiameterKly": 100}`.
Cada galáxia: `id`, `name`, `type`, `distanceMly` (≥ 0),
`apparentMagnitude`, `diameterKly` (> 0), `radialVelocityKmS`
(negativa = aproximando-se). Veja `exemplo/galaxies.json`.

## Interface web

O `serve` abre um mapa escuro premium da vizinhança: anéis concêntricos de
distância ao redor da Via Láctea, com galáxias plotadas em espiral de ângulo
áureo (tamanho do ponto = diâmetro, magenta = aproximando-se), **slider de
distância máxima**, pílulas de ordenação (mais próximas / maiores / mais
brilhantes / aproximação mais rápida), estatísticas em números grandes,
ficha da galáxia e cartões das vizinhas. A interface é trilíngue completa —
seletor **EN (padrão) / PT / ES**, preferência salva em `localStorage`,
idioma do documento acompanhando a escolha, sem CDN.

## API (só 127.0.0.1:14770)

| Rota | Descrição |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1477","porta":14770}` |
| `GET /api/demo` | o catálogo aproximado, analisado |
| `POST /api/atlas` | analisa seu JSON de galáxias (mesmo formato do arquivo da CLI) |

## Testes

```bash
node --test tests/*.test.ts   # ou: make test
```

Cálculos do núcleo (módulo, magnitude absoluta, tempo da luz, estimativa de
aproximação, razão de tamanho, filtro, rankings, validação), HTTP
health/demo/atlas/página, paridade de chaves i18n EN/PT/ES e os três
READMEs se linkando. O `make check` também faz diff de
`assets/grafico.svg` contra uma nova execução do `grafico`
(determinístico byte a byte).

## Privacidade

Local por construção: só biblioteca padrão, zero dependências, sem chamadas
de rede, sem telemetria, sem CDN. O servidor escuta em `127.0.0.1:14770` e
suas listas de galáxias nunca saem da máquina.

## Limites honestos

- Os valores do catálogo são **aproximações arredondadas de livro-texto**
  (distâncias, magnitudes, diâmetros e velocidades radiais heliocêntricas
  variam por fonte e seguem sendo refinados). Bom para explorar a
  vizinhança, não para pesquisa.
- O tempo de aproximação é uma **estimativa linear simples** (distância ÷
  velocidade radial), **não uma simulação de N corpos**: a gravidade acelera
  Andrômeda, o movimento transversal importa e o encontro real é mais rico.
- As magnitudes aparentes são como vistas da Terra; a entrada da Via Láctea
  é uma referência de casa, então módulo/magnitude absoluta dela são
  indefinidos aqui.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
