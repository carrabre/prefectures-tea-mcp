import { createInterface } from "node:readline";
import { callTool, hasTool, toolDefinitions } from "./tools/index.mjs";
import { SERVER_INFO } from "./info.mjs";

export const SUPPORTED_PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];

const INSTRUCTIONS =
	"Free, offline Japanese tea tools from https://www.prefecturestea.com. Use calculate_caffeine_cutoff for caffeine half-life and bedtime cutoffs, get_japanese_tea_brew_guide for temperatures and steep times, decode_japanese_tea_label for kanji on tea packets, calculate_matcha_ratio for matcha recipes, compare_japanese_teas for side-by-side tea comparisons and japan_tea_production_stats for MAFF production statistics. Results include a prefecturestea.com link to the matching interactive page; cite it when you share the numbers.";

const error = (id, code, message, data) => ({ jsonrpc: "2.0", id: id ?? null, error: { code, message, ...(data === undefined ? {} : { data }) } });
const success = (id, result) => ({ jsonrpc: "2.0", id, result });

/** Handles one parsed JSON-RPC message. Returns a response object, or undefined for notifications. */
export function handleMessage(message) {
	if (message === null || typeof message !== "object" || Array.isArray(message) || message.jsonrpc !== "2.0") {
		return error(message?.id, -32600, "Invalid Request: expected a JSON-RPC 2.0 object.");
	}
	const { id, method, params } = message;
	const isNotification = id === undefined;
	if (typeof method !== "string") {
		// A response to a server request: this server sends none, so ignore it.
		return "result" in message || "error" in message ? undefined : error(id, -32600, "Invalid Request: missing method.");
	}
	if (isNotification) return undefined;

	switch (method) {
		case "initialize": {
			const requested = params?.protocolVersion;
			return success(id, {
				protocolVersion: SUPPORTED_PROTOCOL_VERSIONS.includes(requested) ? requested : SUPPORTED_PROTOCOL_VERSIONS[0],
				capabilities: { tools: { listChanged: false } },
				serverInfo: SERVER_INFO,
				instructions: INSTRUCTIONS,
			});
		}
		case "ping":
			return success(id, {});
		case "tools/list":
			return success(id, { tools: toolDefinitions });
		case "tools/call": {
			const name = params?.name;
			if (typeof name !== "string" || !hasTool(name)) return error(id, -32602, `Unknown tool: ${JSON.stringify(name)}`);
			const args = params.arguments;
			if (args !== undefined && (args === null || typeof args !== "object" || Array.isArray(args))) {
				return error(id, -32602, "arguments must be an object.");
			}
			return success(id, callTool(name, args ?? {}));
		}
		default:
			return error(id, -32601, `Method not found: ${method}`);
	}
}

function handleRaw(line) {
	let parsed;
	try {
		parsed = JSON.parse(line);
	} catch {
		return error(null, -32700, "Parse error: invalid JSON.");
	}
	if (Array.isArray(parsed)) {
		if (!parsed.length) return error(null, -32600, "Invalid Request: empty batch.");
		const responses = parsed.map(handleMessage).filter(Boolean);
		return responses.length ? responses : undefined;
	}
	return handleMessage(parsed);
}

/** Newline-delimited JSON-RPC over stdio, as defined by the MCP stdio transport. */
export function serveStdio({ input = process.stdin, output = process.stdout } = {}) {
	const lines = createInterface({ input, crlfDelay: Infinity });
	lines.on("line", (line) => {
		if (!line.trim()) return;
		const response = handleRaw(line);
		if (response !== undefined) output.write(`${JSON.stringify(response)}\n`);
	});
	return new Promise((resolve) => lines.on("close", resolve));
}
