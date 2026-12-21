export const SITE = "https://www.prefecturestea.com";

export class ToolError extends Error {
	constructor(message) {
		super(message);
		this.name = "ToolError";
	}
}

export const url = (path) => `${SITE}${path}`;

export const norm = (value) =>
	String(value ?? "")
		.normalize("NFKC")
		.toLowerCase()
		.replace(/[^\p{L}\p{N}]+/gu, " ")
		.trim();

/**
 * Accepts "14:00", "2pm", "2:30 PM", "14.30", "1430" and returns minutes since midnight, or null.
 */
export function parseClock(value) {
	if (typeof value !== "string") return null;
	const text = value.normalize("NFKC").trim().toLowerCase();
	const match = /^(\d{1,2})(?:[:.h]?(\d{2}))?\s*(am|pm|a\.m\.|p\.m\.)?$/.exec(text);
	if (!match) return null;
	let hours = Number(match[1]);
	const minutes = match[2] === undefined ? 0 : Number(match[2]);
	const suffix = match[3]?.[0];
	if (minutes > 59) return null;
	if (suffix) {
		if (hours < 1 || hours > 12) return null;
		hours = (hours % 12) + (suffix === "p" ? 12 : 0);
	} else if (hours > 23) return null;
	return hours * 60 + minutes;
}

export function requireClock(value, field) {
	const minutes = parseClock(value);
	if (minutes === null) {
		throw new ToolError(`${field} must be a clock time such as "14:00" or "2:30 PM" (got ${JSON.stringify(value)}).`);
	}
	return minutes;
}

export function requireNumber(value, field, { min = -Infinity, max = Infinity } = {}) {
	if (typeof value !== "number" || !Number.isFinite(value) || value < min || value > max) {
		throw new ToolError(`${field} must be a number between ${min} and ${max} (got ${JSON.stringify(value)}).`);
	}
	return value;
}

export const round1 = (value) => Math.round(value * 10) / 10;

export const cToF = (celsius) => Math.round((celsius * 9) / 5 + 32);
