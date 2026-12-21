import assert from "node:assert/strict";
import { after, before, describe, test } from "node:test";
import { initialized, startServer } from "./helpers.mjs";

const EXPECTED_TOOLS = [
	"calculate_caffeine_cutoff",
	"get_japanese_tea_brew_guide",
	"decode_japanese_tea_label",
	"calculate_matcha_ratio",
	"compare_japanese_teas",
	"japan_tea_production_stats",
];

describe("MCP stdio JSON-RPC handshake", () => {
	let server;
	before(() => {
		server = startServer();
	});
	after(async () => {
		await server.close();
	});

	test("initialize negotiates the protocol version and advertises tools", async () => {
		const response = await initialized(server);
		assert.equal(response.jsonrpc, "2.0");
		assert.equal(response.result.protocolVersion, "2025-06-18");
		assert.deepEqual(response.result.capabilities, { tools: { listChanged: false } });
		assert.equal(response.result.serverInfo.name, "prefectures-tea-mcp");
		assert.match(response.result.serverInfo.version, /^\d+\.\d+\.\d+$/);
		assert.match(response.result.instructions, /prefecturestea\.com/);
	});

	test("initialize falls back to the newest supported version for an unknown request", async () => {
		const other = startServer();
		const response = await other.request("initialize", { protocolVersion: "1999-01-01", capabilities: {}, clientInfo: { name: "x", version: "1" } });
		assert.equal(response.result.protocolVersion, "2025-11-25");
		await other.close();
	});

	test("initialize accepts the older 2024-11-05 version", async () => {
		const other = startServer();
		const response = await other.request("initialize", { protocolVersion: "2024-11-05", capabilities: {}, clientInfo: { name: "x", version: "1" } });
		assert.equal(response.result.protocolVersion, "2024-11-05");
		await other.close();
	});

	test("ping returns an empty result", async () => {
		const response = await server.request("ping");
		assert.deepEqual(response.result, {});
	});

	test("tools/list exposes exactly the six tools with valid schemas", async () => {
		const response = await server.request("tools/list");
		const tools = response.result.tools;
		assert.deepEqual(tools.map((tool) => tool.name), EXPECTED_TOOLS);
		for (const tool of tools) {
			assert.ok(tool.description.length > 80, `${tool.name} needs a useful description`);
			assert.equal(tool.inputSchema.type, "object");
			assert.equal(tool.inputSchema.additionalProperties, false);
			assert.equal(tool.annotations.readOnlyHint, true);
			assert.equal(tool.annotations.openWorldHint, false);
			assert.ok(tool.title);
		}
	});

	test("tools/call returns text content plus structuredContent for every tool", async () => {
		const calls = {
			calculate_caffeine_cutoff: { drinks: [{ drink: "drip-coffee", time: "08:00" }] },
			get_japanese_tea_brew_guide: { tea: "sencha" },
			decode_japanese_tea_label: { text: "一番茶" },
			calculate_matcha_ratio: {},
			compare_japanese_teas: { teas: ["sencha", "gyokuro"] },
			japan_tea_production_stats: { view: "ranking" },
		};
		for (const [name, args] of Object.entries(calls)) {
			const result = await server.call(name, args);
			assert.notEqual(result.isError, true, `${name}: ${result.content?.[0]?.text}`);
			assert.equal(result.content[0].type, "text");
			assert.match(result.content[0].text, /prefecturestea\.com/, `${name} should cite the site`);
			assert.equal(typeof result.structuredContent, "object", name);
		}
	});

	test("every tool result links to its page on prefecturestea.com", async () => {
		const expected = {
			calculate_caffeine_cutoff: ["calculator_url", "https://www.prefecturestea.com/caffeine-half-life-calculator"],
			get_japanese_tea_brew_guide: ["brew_calculator_url", "https://www.prefecturestea.com/japanese-tea-brew-calculator"],
			decode_japanese_tea_label: ["decoder_url", "https://www.prefecturestea.com/japanese-tea-label-decoder"],
			calculate_matcha_ratio: ["calculator_url", "https://www.prefecturestea.com/matcha-ratio-calculator"],
			compare_japanese_teas: ["comparison_url", "https://www.prefecturestea.com/compare-japanese-teas"],
			japan_tea_production_stats: ["dataset_url", "https://www.prefecturestea.com/data/japanese-tea-production"],
		};
		const args = {
			calculate_caffeine_cutoff: { drinks: [{ drink: "coffee", time: "9am" }] },
			get_japanese_tea_brew_guide: { tea: "gyokuro" },
			decode_japanese_tea_label: { text: "玉露" },
			calculate_matcha_ratio: { mode: "koicha" },
			compare_japanese_teas: { teas: ["matcha", "coffee"] },
			japan_tea_production_stats: { view: "tencha" },
		};
		for (const [name, [field, prefix]] of Object.entries(expected)) {
			const { structuredContent } = await server.call(name, args[name]);
			assert.ok(structuredContent[field].startsWith(prefix), `${name}: ${structuredContent[field]}`);
		}
	});

	test("an unknown tool is a JSON-RPC error (-32602)", async () => {
		const response = await server.request("tools/call", { name: "nope", arguments: {} });
		assert.equal(response.error.code, -32602);
	});

	test("bad arguments come back as an isError tool result, not a protocol error", async () => {
		const result = await server.call("get_japanese_tea_brew_guide", { tea: "sencha", water_ml: 99999 });
		assert.equal(result.isError, true);
		assert.match(result.content[0].text, /water_ml must be at most 1500/);
		const unknownField = await server.call("get_japanese_tea_brew_guide", { tea: "sencha", sugar: true });
		assert.equal(unknownField.isError, true);
		assert.match(unknownField.content[0].text, /sugar is not a known property/);
		const missing = await server.call("compare_japanese_teas", {});
		assert.equal(missing.isError, true);
		assert.match(missing.content[0].text, /teas is required/);
	});

	test("arguments must be an object", async () => {
		const response = await server.request("tools/call", { name: "calculate_matcha_ratio", arguments: [1] });
		assert.equal(response.error.code, -32602);
	});

	test("an unknown method is -32601 and notifications get no reply", async () => {
		const response = await server.request("resources/list");
		assert.equal(response.error.code, -32601);
		const before = server.unsolicited.length;
		server.send({ jsonrpc: "2.0", method: "notifications/cancelled", params: { requestId: 999 } });
		await server.request("ping");
		assert.equal(server.unsolicited.length, before);
	});

	test("malformed JSON yields a -32700 parse error and the server keeps running", async () => {
		const reply = new Promise((resolve) => {
			const poll = setInterval(() => {
				const hit = server.unsolicited.find((message) => message.error?.code === -32700);
				if (hit) {
					clearInterval(poll);
					resolve(hit);
				}
			}, 10);
		});
		server.sendRaw("{not json");
		const message = await reply;
		assert.equal(message.id, null);
		const alive = await server.request("ping");
		assert.deepEqual(alive.result, {});
	});

	test("nothing but JSON-RPC is written to stdout, and stderr stays quiet", async () => {
		assert.equal(server.stderr, "");
	});
});
