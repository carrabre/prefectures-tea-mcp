import { readFileSync } from "node:fs";

const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

export const VERSION = version;
export const SERVER_INFO = {
	name: "prefectures-tea-mcp",
	title: "Prefectures Tea: caffeine, brewing, labels & MAFF data",
	version,
};
