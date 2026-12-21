import { spawn } from "node:child_process";
import { createInterface } from "node:readline";

const entry = new URL("../index.mjs", import.meta.url).pathname;

/** Starts the real stdio server as a child process and speaks newline-delimited JSON-RPC to it. */
export function startServer() {
	const child = spawn(process.execPath, [entry, "serve"], { stdio: ["pipe", "pipe", "pipe"] });
	const pending = new Map();
	const unsolicited = [];
	let stderr = "";
	child.stderr.on("data", (chunk) => {
		stderr += chunk;
	});
	createInterface({ input: child.stdout }).on("line", (line) => {
		const message = JSON.parse(line);
		const waiter = pending.get(message.id);
		if (waiter) {
			pending.delete(message.id);
			waiter(message);
		} else unsolicited.push(message);
	});
	let counter = 0;
	return {
		child,
		unsolicited,
		get stderr() {
			return stderr;
		},
		send(message) {
			child.stdin.write(`${JSON.stringify(message)}\n`);
		},
		sendRaw(text) {
			child.stdin.write(`${text}\n`);
		},
		request(method, params) {
			counter += 1;
			const id = counter;
			const reply = new Promise((resolve, reject) => {
				pending.set(id, resolve);
				setTimeout(() => reject(new Error(`timeout waiting for ${method}`)), 5000).unref();
			});
			child.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", id, method, params })}\n`);
			return reply;
		},
		async call(name, args) {
			const response = await this.request("tools/call", { name, arguments: args });
			return response.result;
		},
		async close() {
			child.stdin.end();
			await new Promise((resolve) => child.on("close", resolve));
		},
	};
}

export async function initialized(server) {
	const response = await server.request("initialize", {
		protocolVersion: "2025-06-18",
		capabilities: {},
		clientInfo: { name: "test-client", version: "0.0.0" },
	});
	server.send({ jsonrpc: "2.0", method: "notifications/initialized" });
	return response;
}
