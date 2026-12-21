#!/usr/bin/env node
import { parseArgs } from "node:util";
import { serveStdio } from "./src/mcp.mjs";
import { callTool, toolDefinitions } from "./src/tools/index.mjs";
import { VERSION } from "./src/info.mjs";

const HELP = `prefectures-tea-mcp ${VERSION}: MCP server and CLI for caffeine half-life, Japanese tea brewing,
kanji label decoding and MAFF tea production data (https://www.prefecturestea.com)

Usage
  prefectures-tea-mcp                        Start the MCP server on stdio (when stdin is piped)
  prefectures-tea-mcp serve                  Start the MCP server on stdio
  prefectures-tea-mcp tools                  List the six tools
  prefectures-tea-mcp caffeine -d coffee@08:00 -d matcha@14:00 [-b 23:00] [--half-life 4] [--cap 25] [--next hojicha]
  prefectures-tea-mcp brew <tea> [--water 300]
  prefectures-tea-mcp decode "<packet text>"
  prefectures-tea-mcp matcha [--mode iced-latte] [--oz 12 | --ml 355] [--strength bold] [--milk oat]
  prefectures-tea-mcp compare <tea> <tea> [<tea>]
  prefectures-tea-mcp stats [overview|ranking|prefecture|kagoshima_vs_shizuoka|national_trend|tencha|first_flush]
                            [--year 2025] [--prefecture Kagoshima] [--from 1926] [--to 2025]
  prefectures-tea-mcp call <tool_name> '<json arguments>'

Options
  --json       Print the structured JSON result instead of text
  -h, --help   Show this help
  -v, --version

Claude Desktop / Cursor / Codex config: see https://github.com/carrabre/prefectures-tea-mcp#readme`;

const options = {
	drink: { type: "string", short: "d", multiple: true },
	bed: { type: "string", short: "b" },
	"half-life": { type: "string" },
	cap: { type: "string" },
	next: { type: "string" },
	water: { type: "string" },
	mode: { type: "string" },
	oz: { type: "string" },
	ml: { type: "string" },
	strength: { type: "string" },
	milk: { type: "string" },
	year: { type: "string" },
	prefecture: { type: "string" },
	from: { type: "string" },
	to: { type: "string" },
	json: { type: "boolean" },
	stdio: { type: "boolean" },
	help: { type: "boolean", short: "h" },
	version: { type: "boolean", short: "v" },
};

const num = (value) => (value === undefined ? undefined : Number(value));
const drop = (object) => Object.fromEntries(Object.entries(object).filter(([, value]) => value !== undefined && !Number.isNaN(value)));

function parseDrink(spec) {
	const at = spec.lastIndexOf("@");
	if (at < 1) throw new Error(`--drink expects "name@time" such as coffee@08:00 or 80mg@14:30 (got ${JSON.stringify(spec)}).`);
	const name = spec.slice(0, at);
	const time = spec.slice(at + 1);
	const mg = /^(\d+(?:\.\d+)?)\s*mg$/i.exec(name);
	return mg ? { mg: Number(mg[1]), time } : { drink: name, time };
}

function buildCall(command, positionals, values) {
	switch (command) {
		case "caffeine":
			return [
				"calculate_caffeine_cutoff",
				drop({
					drinks: (values.drink ?? []).map(parseDrink),
					bedtime: values.bed,
					half_life_hours: num(values["half-life"]),
					bedtime_cap_mg: num(values.cap),
					check_drink: values.next === undefined ? undefined : Number.isNaN(Number(values.next)) ? values.next : Number(values.next),
				}),
			];
		case "brew":
			return ["get_japanese_tea_brew_guide", drop({ tea: positionals.join(" "), water_ml: num(values.water) })];
		case "decode":
			return ["decode_japanese_tea_label", { text: positionals.join(" ") }];
		case "matcha":
			return [
				"calculate_matcha_ratio",
				drop({ mode: values.mode, volume_ml: num(values.ml), cup_oz: num(values.oz), strength: values.strength, milk_type: values.milk }),
			];
		case "compare":
			return ["compare_japanese_teas", { teas: positionals }];
		case "stats":
			return [
				"japan_tea_production_stats",
				drop({ view: positionals[0], year: num(values.year), prefecture: values.prefecture, from_year: num(values.from), to_year: num(values.to) }),
			];
		case "call":
			return [positionals[0], positionals[1] ? JSON.parse(positionals[1]) : {}];
		default:
			throw new Error(`Unknown command: ${command}. Run with --help.`);
	}
}

async function main() {
	const { values, positionals } = parseArgs({ options, allowPositionals: true, strict: true });
	if (values.version) return console.log(VERSION);
	const [command, ...rest] = positionals;
	if (values.help) return console.log(HELP);
	if (command === "serve" || values.stdio || (!command && !process.stdin.isTTY)) {
		return serveStdio();
	}
	if (!command) return console.log(HELP);
	if (command === "tools") {
		return console.log(toolDefinitions.map((tool) => `${tool.name}\n  ${tool.description}`).join("\n\n"));
	}
	const [name, args] = buildCall(command, rest, values);
	const result = callTool(name, args);
	if (result.isError) {
		console.error(result.content[0].text);
		process.exitCode = 1;
		return;
	}
	console.log(values.json ? JSON.stringify(result.structuredContent, null, 2) : result.content[0].text);
}

main().catch((error) => {
	console.error(error.message);
	process.exitCode = 1;
});
