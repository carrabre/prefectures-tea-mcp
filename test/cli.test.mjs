import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, test } from "node:test";
import { validate } from "../src/validate.mjs";
import { toolDefinitions } from "../src/tools/index.mjs";

const entry = new URL("../index.mjs", import.meta.url).pathname;
const cli = (...args) => spawnSync(process.execPath, [entry, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });

describe("CLI", () => {
	test("--version matches package.json", () => {
		const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
		assert.equal(cli("--version").stdout.trim(), version);
	});

	test("--help documents every command", () => {
		const { stdout, status } = cli("--help");
		assert.equal(status, 0);
		for (const word of ["caffeine", "brew", "decode", "matcha", "compare", "stats", "serve"]) assert.match(stdout, new RegExp(word));
	});

	test("caffeine: coffee@08:00 + matcha@14:00 leaves about 21 mg at 11 PM", () => {
		const { stdout, status } = cli("caffeine", "-d", "coffee@08:00", "-d", "matcha@14:00", "--json");
		assert.equal(status, 0);
		assert.equal(JSON.parse(stdout).remaining_at_bedtime_mg.selected_half_life, 21);
	});

	test("caffeine accepts custom mg and --next", () => {
		const { stdout } = cli("caffeine", "-d", "80mg@14:00", "--next", "hojicha", "--json");
		const data = JSON.parse(stdout);
		assert.equal(data.drinks[0].mg, 80);
		assert.equal(data.check_drink.drink, "Hojicha (200 ml)");
	});

	test("brew, decode, matcha, compare and stats print text", () => {
		assert.match(cli("brew", "sencha", "--water", "300").stdout, /7\.5 g .* 300 ml/);
		assert.match(cli("decode", "深蒸し煎茶", "一番茶").stdout, /Fukamushi-cha/);
		assert.match(cli("matcha", "--mode", "koicha").stdout, /4 g matcha/);
		assert.match(cli("compare", "matcha", "coffee").stdout, /Caffeine \/ serving/);
		assert.match(cli("stats", "tencha").stdout, /6,278 t/);
	});

	test("errors go to stderr with a non-zero exit code", () => {
		const bad = cli("brew", "earl grey");
		assert.equal(bad.status, 1);
		assert.match(bad.stderr, /Unknown tea/);
		assert.equal(cli("nonsense").status, 1);
		assert.equal(cli("caffeine", "-d", "coffee").status, 1);
	});

	test("call runs any tool with raw JSON", () => {
		const { stdout } = cli("call", "calculate_matcha_ratio", '{"mode":"koicha"}', "--json");
		assert.equal(JSON.parse(stdout).matcha_grams, 4);
	});
});

describe("input validation", () => {
	const schema = toolDefinitions.find((tool) => tool.name === "calculate_caffeine_cutoff").inputSchema;

	test("accepts valid input and reports each problem otherwise", () => {
		assert.deepEqual(validate(schema, { drinks: [{ drink: "coffee", time: "08:00" }], check_drink: "matcha" }), []);
		assert.deepEqual(validate(schema, { check_drink: 80 }), []);
		const problems = validate(schema, { drinks: [{ mg: -1 }], half_life_hours: 99, extra: 1, check_drink: [] });
		assert.ok(problems.some((problem) => /time is required/.test(problem)));
		assert.ok(problems.some((problem) => /mg must be at least 0/.test(problem)));
		assert.ok(problems.some((problem) => /half_life_hours must be at most 10/.test(problem)));
		assert.ok(problems.some((problem) => /extra is not a known property/.test(problem)));
		assert.ok(problems.some((problem) => /check_drink does not match/.test(problem)));
	});

	test("rejects non-numbers, NaN and wrong container types", () => {
		assert.ok(validate(schema, { half_life_hours: "4" }).length);
		assert.ok(validate(schema, { drinks: "coffee" }).length);
		assert.ok(validate(schema, null).length);
	});
});
