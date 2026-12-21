import { brewTool } from "./brew.mjs";
import { caffeineTool } from "./caffeine.mjs";
import { compareTool } from "./compare.mjs";
import { labelTool } from "./label.mjs";
import { matchaTool } from "./matcha.mjs";
import { productionTool } from "./production.mjs";
import { ToolError } from "../util.mjs";
import { validate } from "../validate.mjs";

export const tools = [caffeineTool, brewTool, labelTool, matchaTool, compareTool, productionTool];

export const toolDefinitions = tools.map(({ name, title, description, inputSchema, annotations }) => ({
	name,
	title,
	description,
	inputSchema,
	annotations: { title, ...annotations },
}));

/** Runs a tool and returns an MCP CallToolResult. Throws only for unknown tools. */
export function callTool(name, args = {}) {
	const tool = tools.find((item) => item.name === name);
	if (!tool) throw new ToolError(`Unknown tool: ${name}`);
	try {
		const problems = validate(tool.inputSchema, args ?? {});
		if (problems.length) throw new ToolError(`Invalid arguments: ${problems.join("; ")}`);
		const { text, data } = tool.handler(args ?? {});
		return { content: [{ type: "text", text }], structuredContent: JSON.parse(JSON.stringify(data)) };
	} catch (error) {
		if (error instanceof ToolError) return { content: [{ type: "text", text: error.message }], isError: true };
		return { content: [{ type: "text", text: `Internal error in ${name}: ${error?.message ?? error}` }], isError: true };
	}
}

export const hasTool = (name) => tools.some((item) => item.name === name);
