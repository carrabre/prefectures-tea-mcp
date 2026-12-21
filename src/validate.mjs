/** Minimal JSON Schema validator for the subset used by the tool input schemas. Returns a list of problems. */
export function validate(schema, value, path = "arguments") {
	if (schema.anyOf) {
		const attempts = schema.anyOf.map((option) => validate(option, value, path));
		return attempts.some((problems) => problems.length === 0) ? [] : [`${path} does not match any allowed type`];
	}
	const problems = [];
	const type = schema.type;
	const isInteger = typeof value === "number" && Number.isInteger(value);
	if (type === "object") {
		if (value === null || typeof value !== "object" || Array.isArray(value)) return [`${path} must be an object`];
		for (const key of schema.required ?? []) {
			if (value[key] === undefined) problems.push(`${path}.${key} is required`);
		}
		for (const [key, child] of Object.entries(value)) {
			const childSchema = schema.properties?.[key];
			if (!childSchema) {
				if (schema.additionalProperties === false) problems.push(`${path}.${key} is not a known property`);
				continue;
			}
			if (child !== undefined) problems.push(...validate(childSchema, child, `${path}.${key}`));
		}
		return problems;
	}
	if (type === "array") {
		if (!Array.isArray(value)) return [`${path} must be an array`];
		if (schema.minItems !== undefined && value.length < schema.minItems) problems.push(`${path} needs at least ${schema.minItems} items`);
		if (schema.maxItems !== undefined && value.length > schema.maxItems) problems.push(`${path} allows at most ${schema.maxItems} items`);
		if (schema.items) value.forEach((item, index) => problems.push(...validate(schema.items, item, `${path}[${index}]`)));
		return problems;
	}
	if (type === "string") {
		if (typeof value !== "string") return [`${path} must be a string`];
		if (schema.minLength !== undefined && value.length < schema.minLength) problems.push(`${path} is too short`);
		if (schema.maxLength !== undefined && value.length > schema.maxLength) problems.push(`${path} is too long (max ${schema.maxLength} characters)`);
	}
	if (type === "number" || type === "integer") {
		if (typeof value !== "number" || !Number.isFinite(value)) return [`${path} must be a number`];
		if (type === "integer" && !isInteger) return [`${path} must be an integer`];
		if (schema.minimum !== undefined && value < schema.minimum) problems.push(`${path} must be at least ${schema.minimum}`);
		if (schema.maximum !== undefined && value > schema.maximum) problems.push(`${path} must be at most ${schema.maximum}`);
	}
	if (schema.enum && !schema.enum.includes(value)) problems.push(`${path} must be one of: ${schema.enum.join(", ")}`);
	return problems;
}
