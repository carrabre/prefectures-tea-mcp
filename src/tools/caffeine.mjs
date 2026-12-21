import {
	EFSA_HALF_LIFE_FAST_H,
	EFSA_HALF_LIFE_SLOW_H,
	EFSA_HALF_LIFE_TYPICAL_H,
	HALF_LIFE_CITATIONS,
	HALF_LIFE_DRINK_PRESETS,
	BEDTIME_OPTIONS,
	BEDTIME_CAP_OPTIONS,
	DAY_START_MINUTES,
	clampHalfLife,
	clockToDayMinutes,
	formatClock12,
	minutesToClock24,
} from "../vendor/caffeine-half-life.mjs";
import { ToolError, norm, parseClock, requireClock, requireNumber, round1, url } from "../util.mjs";

const PAGE = "/caffeine-half-life-calculator";
const MAX_DRINKS = 12;

const ALIASES = new Map(
	Object.entries({
		coffee: "drip-coffee",
		"drip coffee": "drip-coffee",
		"filter coffee": "drip-coffee",
		espresso: "espresso-single",
		"double espresso": "espresso-double",
		"cold brew": "cold-brew-coffee",
		"cold brew coffee": "cold-brew-coffee",
		matcha: "matcha-usucha",
		usucha: "matcha-usucha",
		koicha: "matcha-koicha",
		"matcha latte": "matcha-latte",
		"green tea": "sencha",
		"black tea": "black-tea",
		wakocha: "black-tea",
		"barley tea": "mugicha",
		"buckwheat tea": "sobacha",
		"oi ocha": "oi-ocha",
		"ito en": "oi-ocha",
		"oolong tea": "oolong",
	}),
);

export function resolveDrink(query) {
	const q = norm(query);
	if (!q) throw new ToolError("drink must be a non-empty name or preset id.");
	const byId = HALF_LIFE_DRINK_PRESETS.find((preset) => norm(preset.id) === q);
	if (byId) return byId;
	const aliased = ALIASES.get(q);
	if (aliased) return HALF_LIFE_DRINK_PRESETS.find((preset) => preset.id === aliased);
	const exact = HALF_LIFE_DRINK_PRESETS.find((preset) => norm(preset.name) === q || norm(preset.shortName) === q);
	if (exact) return exact;
	const partial = HALF_LIFE_DRINK_PRESETS.filter(
		(preset) => norm(preset.id).includes(q) || norm(preset.name).includes(q),
	);
	if (partial.length === 1) return partial[0];
	const hint = (partial.length ? partial : HALF_LIFE_DRINK_PRESETS)
		.slice(0, 10)
		.map((preset) => preset.id)
		.join(", ");
	throw new ToolError(
		partial.length
			? `Drink ${JSON.stringify(query)} is ambiguous. Matches: ${hint}. Pass one preset id, or give an explicit "mg".`
			: `Unknown drink ${JSON.stringify(query)}. Known preset ids include: ${hint}. You can also pass an explicit "mg".`,
	);
}

/** Latest clock time (relative to bedtime) at which `mg` can be drunk so that at most `capMg` remains. */
export function soloCutoff(mg, bedtimeDayMinutes, halfLifeHours, capMg) {
	if (mg <= 0) return { anytime: true, hoursBeforeBed: 0, clock24: null, clock12: "Anytime (0 mg)", exceedsDay: false };
	if (mg <= capMg) {
		return {
			anytime: true,
			hoursBeforeBed: 0,
			clock24: minutesToClock24(bedtimeDayMinutes),
			clock12: `Anytime (≤${capMg} mg)`,
			exceedsDay: false,
		};
	}
	const exactHours = halfLifeHours * Math.log2(mg / capMg);
	if (exactHours >= 24) {
		return {
			anytime: false,
			hoursBeforeBed: round1(exactHours),
			clock24: null,
			clock12: ">24 h before bed",
			exceedsDay: true,
		};
	}
	const cutoffMinutes = bedtimeDayMinutes - Math.ceil(exactHours * 60);
	return {
		beforeWaking: cutoffMinutes < DAY_START_MINUTES,
		anytime: false,
		hoursBeforeBed: round1(exactHours),
		clock24: minutesToClock24(cutoffMinutes),
		clock12: formatClock12(cutoffMinutes),
		exceedsDay: false,
	};
}

const decay = (mg, elapsedHours, halfLife) => (elapsedHours < 0 ? 0 : mg * 0.5 ** (elapsedHours / halfLife));

function describeCutoff(cutoff) {
	if (cutoff.anytime) return cutoff.clock12;
	if (cutoff.beforeWaking) return `before ${formatClock12(DAY_START_MINUTES)}, i.e. ${cutoff.hoursBeforeBed} h before bed (not practical in a normal waking day)`;
	return cutoff.exceedsDay ? `more than 24 h before bed (${cutoff.hoursBeforeBed} h)` : `${cutoff.clock12} (${cutoff.hoursBeforeBed} h before bed)`;
}

function deepLink(drinks, bedtime, halfLife, cap) {
	const params = [];
	if (BEDTIME_OPTIONS.includes(bedtime)) params.push(`bed=${bedtime}`);
	params.push(`hl=${halfLife}`);
	if (BEDTIME_CAP_OPTIONS.includes(cap)) params.push(`cap=${cap}`);
	const encoded = drinks
		.filter((drink) => drink.presetId)
		.slice(0, 8)
		.map((drink) => `${drink.presetId}@${drink.time24}`)
		.join(",");
	if (encoded) params.push(`drinks=${encoded}`);
	return url(`${PAGE}?${params.join("&")}`);
}

export const caffeineTool = {
	name: "calculate_caffeine_cutoff",
	title: "Caffeine half-life & bedtime cutoff",
	description:
		"Exponential-decay caffeine calculator for coffee, matcha, Japanese tea and Japanese bottled tea (Oi Ocha, Ayataka, Namacha). Give the drinks you had with clock times and your bedtime: returns mg of caffeine still in your system at bedtime (at your half-life plus EFSA's 2 h fast and 8 h slow bounds), the latest time each drink can be had to stay under a bedtime cap (default 25 mg), when your total falls under the cap, and optionally the latest time for one more drink. Uses MAFF/MEXT/USDA caffeine contents and EFSA (2015) half-lives. Not medical advice.",
	inputSchema: {
		type: "object",
		properties: {
			drinks: {
				type: "array",
				maxItems: MAX_DRINKS,
				description:
					'Drinks already had or planned. Each needs a "time" and either a "drink" (preset id or name such as "drip-coffee", "coffee", "matcha-usucha", "sencha", "hojicha", "gyokuro", "cold brew") or an explicit "mg". Times before 05:00 count as after midnight.',
				items: {
					type: "object",
					properties: {
						drink: { type: "string", description: "Preset id or plain name, e.g. drip-coffee, matcha, sencha, oi-ocha." },
						mg: { type: "number", minimum: 0, maximum: 1000, description: "Caffeine in mg for this serving. Overrides the preset amount." },
						time: { type: "string", description: 'Clock time, e.g. "08:00", "2:30 PM".' },
						label: { type: "string", description: "Optional display name for custom mg entries." },
					},
					required: ["time"],
					additionalProperties: false,
				},
			},
			bedtime: { type: "string", description: 'Bedtime clock time. Default "23:00".' },
			half_life_hours: {
				type: "number",
				minimum: 2,
				maximum: 10,
				description: `Your caffeine half-life in hours. Default ${EFSA_HALF_LIFE_TYPICAL_H} (EFSA healthy-adult average; typical range 2–8 h, about 10.5 h late in pregnancy). Rounded to 0.5 h.`,
			},
			bedtime_cap_mg: {
				type: "number",
				minimum: 1,
				maximum: 400,
				description: "Maximum caffeine (mg) you want left in your body at bedtime. Default 25. EFSA notes a single 100 mg dose near bedtime may affect sleep.",
			},
			check_drink: {
				description: 'Optional. A preset id/name (e.g. "matcha-usucha") or a number of mg: also return the latest time you could have it and still be under the cap, given the drinks above.',
				anyOf: [{ type: "string" }, { type: "number", minimum: 1, maximum: 1000 }],
			},
		},
		required: [],
		additionalProperties: false,
	},
	annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
	handler(args) {
		const bedtimeClock = args.bedtime === undefined ? "23:00" : args.bedtime;
		const bedtimeMinutes = requireClock(bedtimeClock, "bedtime");
		const bedtime24 = minutesToClock24(bedtimeMinutes);
		const bedtimeDay = clockToDayMinutes(bedtime24);
		const requestedHalfLife = args.half_life_hours === undefined ? EFSA_HALF_LIFE_TYPICAL_H : requireNumber(args.half_life_hours, "half_life_hours", { min: 0.5, max: 24 });
		const halfLife = clampHalfLife(requestedHalfLife);
		const cap = args.bedtime_cap_mg === undefined ? 25 : requireNumber(args.bedtime_cap_mg, "bedtime_cap_mg", { min: 1, max: 400 });
		const rawDrinks = args.drinks ?? [];
		if (!Array.isArray(rawDrinks)) throw new ToolError("drinks must be an array.");
		if (rawDrinks.length > MAX_DRINKS) throw new ToolError(`Provide at most ${MAX_DRINKS} drinks.`);
		if (!rawDrinks.length && args.check_drink === undefined) {
			throw new ToolError('Provide at least one entry in "drinks" or a "check_drink".');
		}

		const drinks = rawDrinks.map((item, index) => {
			if (!item || typeof item !== "object") throw new ToolError(`drinks[${index}] must be an object.`);
			const preset = item.drink === undefined ? undefined : resolveDrink(item.drink);
			if (!preset && item.mg === undefined) throw new ToolError(`drinks[${index}] needs a "drink" or an explicit "mg".`);
			const mg = item.mg === undefined ? preset.mg : requireNumber(item.mg, `drinks[${index}].mg`, { min: 0, max: 1000 });
			const time24 = minutesToClock24(requireClock(item.time, `drinks[${index}].time`));
			const day = clockToDayMinutes(time24);
			const elapsed = (bedtimeDay - day) / 60;
			const remaining = decay(mg, elapsed, halfLife);
			return {
				presetId: item.mg === undefined ? preset?.id : undefined,
				name: item.label ?? preset?.name ?? `${mg} mg drink`,
				mg,
				time24,
				time12: formatClock12(time24),
				day,
				elapsedHours: elapsed,
				remainingAtBedtimeMg: round1(remaining),
				afterBedtime: elapsed < 0,
				source: preset && item.mg === undefined ? preset.sourceNote : "User-supplied amount",
			};
		});

		const totalIntake = drinks.reduce((sum, drink) => sum + drink.mg, 0);
		const remainingAt = (hours) => drinks.reduce((sum, drink) => sum + decay(drink.mg, drink.elapsedHours, hours), 0);
		const selected = remainingAt(halfLife);
		const fast = remainingAt(EFSA_HALF_LIFE_FAST_H);
		const slow = remainingAt(EFSA_HALF_LIFE_SLOW_H);

		// Total caffeine falls below the cap at t = L + h·log2(A/cap), where A is the amount remaining at the last drink.
		const clearBy = (() => {
			if (!drinks.length) return null;
			const last = Math.max(...drinks.map((drink) => drink.day));
			const atLast = drinks.reduce((sum, drink) => sum + decay(drink.mg, (last - drink.day) / 60, halfLife), 0);
			if (atLast <= cap) return { clock24: minutesToClock24(last), clock12: formatClock12(last), note: "Already under the cap at your last drink." };
			const clearMinutes = last + Math.ceil(halfLife * Math.log2(atLast / cap) * 60);
			return { clock24: minutesToClock24(clearMinutes), clock12: formatClock12(clearMinutes), note: `Total caffeine from these drinks is at or below ${cap} mg from this time on.` };
		})();

		const perDrink = drinks.map((drink) => {
			const cutoff = soloCutoff(drink.mg, bedtimeDay, halfLife, cap);
			return {
				name: drink.name,
				preset_id: drink.presetId ?? null,
				mg: drink.mg,
				time: drink.time24,
				remaining_at_bedtime_mg: drink.remainingAtBedtimeMg,
				hours_before_bed: round1(drink.elapsedHours),
				after_bedtime: drink.afterBedtime,
				latest_time_if_alone: describeCutoff(cutoff),
				latest_time_if_alone_24h: cutoff.clock24,
				source: drink.source,
			};
		});

		let next;
		if (args.check_drink !== undefined) {
			const preset = typeof args.check_drink === "string" ? resolveDrink(args.check_drink) : undefined;
			const mg = preset ? preset.mg : requireNumber(args.check_drink, "check_drink", { min: 1, max: 1000 });
			const headroom = cap - selected;
			const label = preset?.name ?? `${mg} mg drink`;
			if (headroom <= 0) {
				next = { drink: label, mg, headroom_mg: round1(headroom), latest_time: null, summary: `No room left: the drinks above already leave ${round1(selected)} mg at bedtime (cap ${cap} mg), so any extra caffeine goes over the cap.` };
			} else {
				const cutoff = soloCutoff(mg, bedtimeDay, halfLife, headroom);
				next = {
					drink: label,
					mg,
					headroom_mg: round1(headroom),
					latest_time: cutoff.anytime || cutoff.beforeWaking || cutoff.exceedsDay ? null : cutoff.clock12,
					latest_time_24h: cutoff.anytime || cutoff.beforeWaking || cutoff.exceedsDay ? null : cutoff.clock24,
					hours_before_bed: cutoff.hoursBeforeBed,
					summary: cutoff.anytime
						? `${label} (${mg} mg) fits in your ${round1(headroom)} mg of headroom at any time before bed.`
						: `Latest time for ${label} (${mg} mg) to stay under ${cap} mg at bedtime: ${describeCutoff(cutoff)}.`,
				};
			}
		}

		const afterBed = drinks.filter((drink) => drink.afterBedtime).length;
		const withinCap = selected <= cap;
		const data = {
			bedtime: bedtime24,
			half_life_hours: halfLife,
			half_life_note:
				halfLife === requestedHalfLife
					? undefined
					: `half_life_hours was adjusted from ${requestedHalfLife} to ${halfLife} (supported range 2–10 h in 0.5 h steps).`,
			bedtime_cap_mg: cap,
			total_intake_mg: Math.round(totalIntake),
			remaining_at_bedtime_mg: {
				selected_half_life: Math.round(selected),
				fast_metabolizer_2h: Math.round(fast),
				slow_metabolizer_8h: Math.round(slow),
			},
			within_cap: withinCap,
			falls_below_cap_at: clearBy,
			drinks: perDrink,
			check_drink: next,
			warnings: afterBed ? [`${afterBed} drink(s) are after bedtime and are not counted in the bedtime figure.`] : [],
			model: "Instant absorption, single-compartment exponential decay: remaining = Σ mg × 0.5^(hours elapsed ÷ half-life).",
			sources: HALF_LIFE_CITATIONS.filter((item) => ["efsa-explainer", "efsa-topic", "drake-2013", "knutti-1982", "maff", "mext-matcha", "usda-drip", "fda"].includes(item.id)).map(({ label, url: href }) => ({ label, url: href })),
			calculator_url: deepLink(drinks, bedtime24, halfLife, cap),
			disclaimer: "Educational estimate, not medical advice. Real absorption takes 15–45 minutes and half-life varies with pregnancy, medication, smoking and liver function.",
		};

		const lines = [
			`**Caffeine at bedtime (${formatClock12(bedtime24)}): ~${data.remaining_at_bedtime_mg.selected_half_life} mg** with a ${halfLife} h half-life (${data.remaining_at_bedtime_mg.fast_metabolizer_2h} mg if fast at 2 h, ${data.remaining_at_bedtime_mg.slow_metabolizer_8h} mg if slow at 8 h). Total intake ${data.total_intake_mg} mg; your cap is ${cap} mg, so you are ${withinCap ? "**within**" : "**over**"} it.`,
			...perDrink.map((drink) => `- ${drink.time} ${drink.name}, ${drink.mg} mg: ${drink.remaining_at_bedtime_mg} mg left at bedtime. Latest if alone: ${drink.latest_time_if_alone}.`),
		];
		if (clearBy) lines.push(`Total caffeine drops to ${cap} mg or less by ${clearBy.clock12}.`);
		if (next) lines.push(next.summary);
		if (data.warnings.length) lines.push(...data.warnings.map((warning) => `Warning: ${warning}`));
		lines.push(`Model: exponential decay. ${data.disclaimer}`, `Interactive calculator: ${data.calculator_url}`);
		return { text: lines.join("\n"), data };
	},
};

export { parseClock };
