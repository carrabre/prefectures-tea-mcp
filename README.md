# prefectures-tea-mcp

[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![prefectures-tea-mcp MCP server](https://glama.ai/mcp/servers/carrabre/prefectures-tea-mcp/badges/score.svg)](https://glama.ai/mcp/servers/carrabre/prefectures-tea-mcp)

A free **Model Context Protocol (MCP) server**, command-line tool and **Agent Skill** for four things people keep asking AI assistants about tea:

- **Caffeine half-life and bedtime cutoffs.** How much caffeine is still in your body at bedtime, and the latest time you can have that coffee, matcha or hojicha.
- **Japanese tea brewing.** Exact temperature, leaf grams and 1st/2nd/3rd infusion times for sencha, gyokuro, kabusecha, hojicha, genmaicha, kukicha, matcha, kamairicha, bancha, mugicha and more.
- **Kanji label decoding.** Read a Japanese tea packet: 深蒸し煎茶, 一番茶, 玉露, 宇治茶, 鹿児島県産, 賞味期限 令和9年3月.
- **Official MAFF tea production data.** Prefecture rankings 2015–2025, national output back to 1926, Kagoshima overtaking Shizuoka and the tencha (matcha) boom.

No API key, no account, no network access and **no dependencies**. Everything runs locally on Node.js 20+ from a data snapshot of [prefecturestea.com](https://www.prefecturestea.com), whose calculators and sources it shares.

## Try it online

Explore the [prefectures-tea-mcp listing on Glama](https://glama.ai/mcp/servers/carrabre/prefectures-tea-mcp) before installing:

- Browse the server's 6 tools and check its tool definition quality score (rated A)
- Test the server online using [MCP Inspector](https://glama.ai/mcp/inspector)

## Quick start

```bash
npx -y github:carrabre/prefectures-tea-mcp            # starts the MCP server on stdio
npx -y github:carrabre/prefectures-tea-mcp caffeine -d coffee@08:00 -d matcha@14:00
```

Or clone it: `node index.mjs` starts the same server (there is nothing to install).

### Add it to your AI client

**Claude Desktop** (`claude_desktop_config.json`), **Cursor** (`.cursor/mcp.json`), **Windsurf**, **VS Code** and most other clients use the same block:

```json
{
  "mcpServers": {
    "prefectures-tea": {
      "command": "npx",
      "args": ["-y", "github:carrabre/prefectures-tea-mcp"]
    }
  }
}
```

**Claude Code**

```bash
claude mcp add prefectures-tea -- npx -y github:carrabre/prefectures-tea-mcp
```

**Codex CLI** (`~/.codex/config.toml`)

```toml
[mcp_servers.prefectures-tea]
command = "npx"
args = ["-y", "github:carrabre/prefectures-tea-mcp"]
```

**From a local clone**, point any client at `node /path/to/prefectures-tea-mcp/index.mjs serve`.

## Hosted Streamable HTTP MCP endpoints (no install)

If your client supports remote Streamable HTTP MCP servers (authentication: none), Prefectures also hosts five read-only endpoints directly on `prefecturestea.com` (documented at [prefecturestea.com/agents](https://www.prefecturestea.com/agents) and [`ai-catalog.json`](https://www.prefecturestea.com/.well-known/ai-catalog.json)):

| Endpoint | Tools | Scope |
| --- | ---: | --- |
| `https://www.prefecturestea.com/mcp` | 8 | Brewing plans, caffeine cutoff, café drink caffeine, kanji label decoding, matcha recipes, retail & export matcha prices, current teas |
| `https://www.prefecturestea.com/mcp/tea` | 7 | Read-only Japanese tea brewing, caffeine, labels, matcha recipes, retail & export matcha prices |
| `https://www.prefecturestea.com/mcp/japan-maps` | 4 | Japan 47-prefecture map data and lookup tools |
| `https://www.prefecturestea.com/mcp/japan-trip` | 23 | 2027 Japan trip dates, sakura/weather, customs, hotel & food taxes, transit, New Year 2027, budget and travel rules |
| `https://www.prefecturestea.com/mcp/japan-trip-check` | 18 | Focused Japan Trip Check suite (dates, customs, food labels, luggage, driving, plugs, hotel tax, visa/JESTA, Mt. Fuji, drones, IC cards, tax-free, eSIM, ATMs, airport transfers, rail passes) |

### Agent Foundation (a13n) — hosted `/mcp/japan-trip`

The hosted 23-tool Japan Trip endpoint (`https://www.prefecturestea.com/mcp/japan-trip`, authentication: none — separate from the local stdio tea server in this repo) is listed on [Agent Foundation](https://a13n.dev/integrations/#prefectures-japan-trip). Add it in Harness UI with:

```yaml
schema_version: "2"
kind: mcp_server
id: mcp-prefectures-japan-trip
name: Prefectures Japan Trip
transport:
  url: https://www.prefecturestea.com/mcp/japan-trip
```

## Tools

| Tool | What it answers |
| --- | --- |
| `calculate_caffeine_cutoff` | Drinks + clock times + bedtime + half-life → mg left at bedtime (with EFSA's fast 2 h and slow 8 h bounds), the latest time for each drink, when your total drops under a cap, and the latest time for one more drink. 27 presets: coffee, espresso, cold brew, matcha, sencha, gyokuro, hojicha, genmaicha, bancha, kukicha, oolong, black tea, Oi Ocha, Ayataka, mugicha… or any custom mg. |
| `get_japanese_tea_brew_guide` | Temperature in °C and °F, grams and teaspoons of leaf for your water volume, steep time and temperature for infusions 1–3, caffeine and a tip. 21 teas. |
| `decode_japanese_tea_label` | Kanji/kana packet text → kana, romaji, English meaning and buying tip, plus packet lines: best-before dates (including Reiwa years), ingredient lists, net weights, bottle caffeine. 90-term glossary, 47 prefectures. |
| `calculate_matcha_ratio` | Usucha, koicha, iced latte, hot latte, cold-whisk latte and matcha tonic: grams, teaspoons, chashaku scoops, water, milk, ice and tonic in ml, caffeine, method steps. |
| `compare_japanese_teas` | Two or three teas (or tea vs. drip coffee): flavor radar, caffeine, L-theanine, brew temperature, shading and processing. |
| `japan_tea_production_stats` | MAFF crop statistics: `overview`, `ranking`, `prefecture`, `kagoshima_vs_shizuoka`, `national_trend` (1926–2025), `tencha`, `first_flush`. |

Every result returns readable text plus `structuredContent` JSON, and links to the matching interactive page:

| Tool | Page |
| --- | --- |
| `calculate_caffeine_cutoff` | <https://www.prefecturestea.com/caffeine-half-life-calculator> |
| `get_japanese_tea_brew_guide` | <https://www.prefecturestea.com/japanese-tea-brew-calculator> |
| `decode_japanese_tea_label` | <https://www.prefecturestea.com/japanese-tea-label-decoder> |
| `calculate_matcha_ratio` | <https://www.prefecturestea.com/matcha-ratio-calculator> |
| `compare_japanese_teas` | <https://www.prefecturestea.com/compare-japanese-teas> |
| `japan_tea_production_stats` | <https://www.prefecturestea.com/data/japanese-tea-production> |

All tools are read-only and offline (`readOnlyHint: true`, `openWorldHint: false`).

### Example

> *"I had a coffee at 8 and a matcha at 2. Bedtime is 11. Can I still have a hojicha?"*

```text
$ npx -y github:carrabre/prefectures-tea-mcp caffeine -d coffee@08:00 -d matcha@14:00 --next hojicha
Caffeine at bedtime (11:00 PM): ~21 mg with a 4 h half-life (3 mg if fast at 2 h, 55 mg if slow at 8 h). …
- 08:00 Drip Coffee (8 fl oz), 95 mg: 7.1 mg left at bedtime. Latest if alone: 3:17 PM (7.7 h before bed).
- 14:00 Matcha Usucha (2 g), 64 mg: 13.5 mg left at bedtime. Latest if alone: 5:34 PM (5.4 h before bed).
Latest time for Hojicha (200 ml) (40 mg) to stay under 25 mg at bedtime: 10:22 AM …
```

```text
$ npx -y github:carrabre/prefectures-tea-mcp decode "深蒸し煎茶 一番茶 鹿児島県産"
- 深蒸し茶 (ふかむしちゃ · Fukamushi-cha): Deep-steamed green tea. Steamed 2–3 times longer …
- 煎茶 (せんちゃ · Sencha): Steamed sun-grown green tea. …
- 一番茶 (いちばんちゃ · Ichibancha): First flush (spring harvest). …
- 鹿児島県 (Kagoshima): Kagoshima Prefecture. … produced 30,000 t of aracha (rank 1, 39.9% of Japan).
```

## CLI

```text
prefectures-tea-mcp caffeine -d coffee@08:00 -d 80mg@14:00 [-b 23:00] [--half-life 4] [--cap 25] [--next hojicha]
prefectures-tea-mcp brew gyokuro --water 150
prefectures-tea-mcp decode "賞味期限 令和9年3月"
prefectures-tea-mcp matcha --mode iced-latte --oz 12 --strength bold --milk oat
prefectures-tea-mcp compare gyokuro sencha coffee
prefectures-tea-mcp stats kagoshima_vs_shizuoka
prefectures-tea-mcp stats prefecture --prefecture 鹿児島
prefectures-tea-mcp call japan_tea_production_stats '{"view":"tencha"}'
```

Add `--json` to any command for the structured result.

## Agent Skill

[`SKILL.md`](SKILL.md) is an [Agent Skill](https://docs.claude.com/en/docs/agents-and-tools/agent-skills/overview) that teaches Claude and other skill-aware agents when to use these tools, how to phrase caffeine advice responsibly and how to cite the numbers. Copy the folder into `~/.claude/skills/prefectures-tea/` or install it with `npx skills add carrabre/prefectures-tea-mcp`.

## Data and accuracy

Every figure is generated from the same modules that power prefecturestea.com, snapshot of 2026-12-20, and is covered by tests (`npm test`) that assert published reference values and compare the cutoff maths against the site's own implementation.

| Data | Source |
| --- | --- |
| Caffeine in Japanese green tea, hojicha, genmaicha, oolong, black tea, drip coffee reference | MAFF (農林水産省) reference brews, e.g. sencha ≈ 20 mg/100 ml, gyokuro ≈ 160 mg/100 ml |
| Matcha caffeine, 32 mg per gram of powder | MEXT Standard Tables of Food Composition in Japan (item 16035) |
| Drip coffee, espresso | USDA Standard Reference SR28 (items 14209 and 14210) |
| Caffeine half-life 2–8 h (average 4 h), 100 mg single dose near bedtime | EFSA Scientific Opinion on the safety of caffeine (2015) |
| Sleep impact of caffeine 6 h before bed | Drake et al., *J Clin Sleep Med* 2013 |
| Half-life ≈ 10.5 h in late pregnancy | Knutti et al., *Eur J Clin Pharmacol* 1982 |
| Kukicha caffeine | Friedman et al., *J Food Sci* 2005 |
| Production tonnage, area, first flush | MAFF crop statistics (作物統計) via e-Stat, [Public Data License 1.0](https://www.digital.go.jp/resources/open_data/public_data_license_v1.0) |
| Tencha survey, Kyoto prices | National tea producers' federation survey as reproduced by MAFF, Kyoto, Mie and Aichi prefectures |
| Brewing ratios, temperatures and times | Prefectures Tea brewing table ([CC BY 4.0](https://www.prefecturestea.com/data/japanese-tea-brewing.csv)) |

Limits worth knowing:

- The caffeine model is a single-compartment exponential decay with instant absorption: `remaining = Σ mg × 0.5^(hours ÷ half-life)`. Real absorption takes 15–45 minutes and half-life varies with pregnancy, medication, smoking and liver function. **It is educational, not medical advice.**
- Matcha L-theanine uses an illustrative 17 mg/g and is labelled as such. Measured values vary widely.
- Tencha tonnage is not part of MAFF's national tables. Coverage of the producers' survey varies by year, so use it as a trend.
- Flavor radar scores (0–5) are editorial tasting guidance, not lab measurements.

## Development

```bash
npm test          # 77 tests: stdio JSON-RPC handshake, every tool, CLI, validation
node index.mjs tools
```

- `src/mcp.mjs`: JSON-RPC 2.0 over stdio (newline-delimited), protocol versions 2025-11-25, 2025-06-18, 2025-03-26 and 2024-11-05.
- `src/tools/`: one file per tool. `src/vendor/`: the generated data and calculators (no imports, ~240 kB).
- Tool input errors are returned as `isError: true` results so the model can correct itself. Unknown tools and methods use JSON-RPC errors.

## Related Open Datasets & Interactive Tools on Prefectures Tea

| Repository | Format & Deliverables | Interactive Companion |
| :--- | :--- | :--- |
| **[`carrabre/prefectures-tea-mcp`](https://github.com/carrabre/prefectures-tea-mcp)** *(this repo)* | Free zero-key MCP server, CLI & Agent Skill for caffeine half-life, brewing, kanji & MAFF stats (`MIT`) | [All Tools & Embeds](https://www.prefecturestea.com/japanese-tea-tools) · [`llms.txt`](https://www.prefecturestea.com/llms.txt) |
| **[`carrabre/japanese-tea-production-data`](https://github.com/carrabre/japanese-tea-production-data)** | 100-year MAFF tea production, tencha output, Kyoto price ratios & export CSV/JSON + Colab notebook | [Data Explorer](https://www.prefecturestea.com/data/japanese-tea-production) · [Embed Charts](https://www.prefecturestea.com/embed/tea-production-chart) |
| **[`carrabre/japan-tea-regions-geo-data`](https://github.com/carrabre/japan-tea-regions-geo-data)** | 19 verified Japanese tea prefectures as RFC 7946 GeoJSON/CSV/JSON, 14-row Shincha harvest calendar & PNG/PDF atlas (`CC-BY-4.0`) | [Interactive Tea Map](https://www.prefecturestea.com/japanese-tea-map) · [Daily Map Quiz](https://www.prefecturestea.com/daily-japan-tea-map-quiz) |
| **[`carrabre/caffeine-half-life-and-sleep-data`](https://github.com/carrabre/caffeine-half-life-and-sleep-data)** | EFSA 2h/4h/8h caffeine half-life decay matrix, 31-drink bedtime cutoff CSV/JSON, Python 3 CLI & PNG/PDF wall chart (`CC-BY-4.0`) | [Half-Life Calculator](https://www.prefecturestea.com/caffeine-half-life-calculator) · [Embed Half-Life](https://www.prefecturestea.com/embed/caffeine-half-life) |
| **[`carrabre/japanese-tea-brewing-and-caffeine-data`](https://github.com/carrabre/japanese-tea-brewing-and-caffeine-data)** | Verified brewing, caffeine, cultivar & matcha latte CSV/JSON + printable kitchen cheat-sheet PNG & PDF (`CC-BY-4.0`) | [Brew Calculator](https://www.prefecturestea.com/japanese-tea-brew-calculator) · [Caffeine Calculator](https://www.prefecturestea.com/japanese-tea-caffeine-calculator) |
| **[`carrabre/japanese-tea-kanji-anki`](https://github.com/carrabre/japanese-tea-kanji-anki)** | 91-card Japanese tea label kanji Anki deck (`.apkg`) + CSV/TSV/JSON (`CC-BY-4.0`) | [Label Quiz](https://www.prefecturestea.com/japanese-tea-label-quiz) · [Label Decoder](https://www.prefecturestea.com/japanese-tea-label-decoder) |
| **[`carrabre/japan-konbini-tea-pocket-guide`](https://github.com/carrabre/japan-konbini-tea-pocket-guide)** | 13 verified PET bottle teas JSON/CSV + `1080×1920` lock-screen PNG & printable pocket PDF (`CC-BY-4.0`) | [Bottled Tea Guide](https://www.prefecturestea.com/learn/japanese-bottled-tea-guide) |
| **[`carrabre/coffee-to-matcha-21-day-taper`](https://github.com/carrabre/coffee-to-matcha-21-day-taper)** | Printable 21-day coffee-to-matcha taper tracker PDF, visual checklist & caffeine CSV (`CC-BY-4.0`) | [Switch Planner](https://www.prefecturestea.com/coffee-to-matcha-switch-planner) · [Half-Life Calculator](https://www.prefecturestea.com/caffeine-half-life-calculator) |
| **[`carrabre/japanese-green-tea-cafe-operations-kit`](https://github.com/carrabre/japanese-green-tea-cafe-operations-kit)** | US wholesale Kyushu sencha spec (1 kg MOQ split 500 g each, tasting credit, 2-business-day CA dispatch), lb/kg yields, 1–5 gal cold-brew & FDA compliance (`CC-BY-4.0`) | [Wholesale Hub](https://www.prefecturestea.com/wholesale) · [Embed Calculator](https://www.prefecturestea.com/embed/wholesale-calculator) |

**Free Printables & Machine-Readable Index on Prefectures Tea:** [Printable Tea Charts](https://www.prefecturestea.com/printable-tea-charts) · [Printable Japan Maps](https://www.prefecturestea.com/printable-japan-map) · [Seamless Japanese Patterns](https://www.prefecturestea.com/japanese-patterns) · [All Interactive Tools](https://www.prefecturestea.com/japanese-tea-tools) · [MAFF Open Data Explorer](https://www.prefecturestea.com/data/japanese-tea-production) · [`llms.txt`](https://www.prefecturestea.com/llms.txt) · [`ai-catalog.json`](https://www.prefecturestea.com/.well-known/ai-catalog.json)

## License

Code: [MIT](LICENSE). Data attribution: Prefectures Tea ([prefecturestea.com](https://www.prefecturestea.com)), compiled from MAFF, MEXT, EFSA and USDA sources listed above. Brewing table CC BY 4.0, MAFF statistics under PDL 1.0. Citation metadata: [`CITATION.cff`](CITATION.cff).

## Prefectures Tea Open-Data & CC0 Repository Network (16 Public Repos)

All datasets and printable libraries below are free, open-licensed (`CC0 1.0` or `CC BY 4.0`), and directly backed by live interactive tools and machine-readable endpoints at [prefecturestea.com/data](https://www.prefecturestea.com/data) and [prefecturestea.com/llms.txt](https://www.prefecturestea.com/llms.txt):

### Japan Maps, Patterns, Calendars & Language Study (CC0 / Open Data)
- **[japan-47-prefectures-cc0-maps](https://github.com/carrabre/japan-47-prefectures-cc0-maps)** — 47 prefectures CSV/JSON/GeoJSON, 81 printable maps & 47 outlines ([Printable Maps](https://www.prefecturestea.com/printable-japan-map) · [Excel](https://www.prefecturestea.com/japan-map-excel) · [PowerPoint](https://www.prefecturestea.com/japan-map-powerpoint) · [3D STL](https://www.prefecturestea.com/japan-map-stl) · [GeoJSON](https://www.prefecturestea.com/japan-map-geojson) · [Map Maker](https://www.prefecturestea.com/japan-map-maker))
- **[japanese-traditional-patterns-cc0-svg](https://github.com/carrabre/japanese-traditional-patterns-cc0-svg)** — 27 seamless traditional Japanese *wagara* CC0 SVG & PNG tiles ([Live Customizer](https://www.prefecturestea.com/japanese-patterns))
- **[japan-2027-holidays-and-sakura-open-data](https://github.com/carrabre/japan-2027-holidays-and-sakura-open-data)** — Verified 2027 (Reiwa 9) holidays, 24 *sekki*, era table (1868–2035), and JMC 2027 sakura forecast CSV/ICS/PDF ([2027 Calendar](https://www.prefecturestea.com/printable-2027-japan-calendar) · [Era Converter](https://www.prefecturestea.com/japanese-era-year-converter) · [Sakura 2027 Planner](https://www.prefecturestea.com/japan-sakura-tea-travel-2027) · [47-City Trip Dates](https://www.prefecturestea.com/japan-trip-dates))
- **[japanese-hiragana-katakana-kanji-cc0-charts](https://github.com/carrabre/japanese-hiragana-katakana-kanji-cc0-charts)** — Printable Hiragana, Katakana & Tea/Food Kanji CC0 PDF/PNG/SVG + Anki CSV ([Live Charts](https://www.prefecturestea.com/printable-japanese-kana-kanji-charts))
- **[japanese-tea-kanji-anki](https://github.com/carrabre/japanese-tea-kanji-anki)** — Japanese tea & *konbini* label kanji Anki deck ([Label Quiz](https://www.prefecturestea.com/japanese-tea-label-quiz))

### Caffeine, Tea Brewing, Safety & Open Science
- **[caffeine-reference-charts-cc0](https://github.com/carrabre/caffeine-reference-charts-cc0)** — Printable Coffee vs. Tea, FDA/EFSA/ACOG safe limits, and 5-hour bedtime cutoff CC0 posters & CSV ([Live Charts](https://www.prefecturestea.com/printable-caffeine-charts))
- **[caffeine-half-life-and-sleep-data](https://github.com/carrabre/caffeine-half-life-and-sleep-data)** — Pharmacokinetic caffeine decay & sleep cutoffs ([Half-Life Calculator](https://www.prefecturestea.com/caffeine-half-life-calculator))
- **[tea-bag-material-disclosures-open-data](https://github.com/carrabre/tea-bag-material-disclosures-open-data)** — 36 dated brand tea bag material disclosures & 10 matcha regulatory benchmarks ([Tea Bag Checker](https://www.prefecturestea.com/tea-bag-microplastics-checker) · [Matcha Safety Checker](https://www.prefecturestea.com/matcha-safety-checker))
- **[japanese-tea-printable-charts-and-glossary](https://github.com/carrabre/japanese-tea-printable-charts-and-glossary)** — 10 metric & US printable tea posters, flavor wheel, harvest calendar & glossary CSV ([Printable Tea Charts](https://www.prefecturestea.com/printable-tea-charts))
- **[japanese-tea-brewing-and-caffeine-data](https://github.com/carrabre/japanese-tea-brewing-and-caffeine-data)** — MAFF/MEXT brewing & caffeine tables ([Brew Calculator](https://www.prefecturestea.com/japanese-tea-brew-calculator) · [Café Matcha Customizer](https://www.prefecturestea.com/cafe-matcha-customizer))
- **[japanese-tea-production-data](https://github.com/carrabre/japanese-tea-production-data)** — MAFF 2015–2025 prefecture tea production & tencha statistics ([Production Hub](https://www.prefecturestea.com/data/japanese-tea-production))
- **[japan-tea-regions-geo-data](https://github.com/carrabre/japan-tea-regions-geo-data)** — 17 Japanese tea regions GeoJSON & CSV ([Interactive Tea Map](https://www.prefecturestea.com/japanese-tea-map))
- **[japan-konbini-tea-pocket-guide](https://github.com/carrabre/japan-konbini-tea-pocket-guide)** — Japan convenience store unsweetened tea pocket guide ([Bottled Tea Guide](https://www.prefecturestea.com/learn/japanese-bottled-tea-guide))
- **[coffee-to-matcha-21-day-taper](https://github.com/carrabre/coffee-to-matcha-21-day-taper)** — 21-day caffeine taper schedules ([Switch Planner](https://www.prefecturestea.com/coffee-to-matcha-switch-planner))
- **[japanese-green-tea-cafe-operations-kit](https://github.com/carrabre/japanese-green-tea-cafe-operations-kit)** — US wholesale Kyushu sencha spec (1 kg MOQ split 500 g each, tasting credit, ships from CA in 2 business days) & café CSV/JSON kit ([Wholesale Hub](https://www.prefecturestea.com/wholesale))
