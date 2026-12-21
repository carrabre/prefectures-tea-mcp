import {
	brewCaffeineNote,
	brewTeaProfiles,
	brewTemperature,
	calculateLeafGrams,
	calculateTeaspoons,
	cToF,
	coolingHint,
	displayGramsPer100ml,
	formatClock,
	getInfusionSpec,
	mlToOz,
} from "../vendor/brew-calculator.mjs";
import { norm, requireNumber, ToolError, url } from "../util.mjs";

const PAGE = "/japanese-tea-brew-calculator";

// Caffeine-free grain teas are published in the brewing CSV (CC BY 4.0) but are not in the leaf-tea calculator.
const GRAIN_TEAS = [
	{
		slug: "mugicha",
		name: "Mugicha (roasted barley tea)",
		tagline: "Toasted bread-crust warmth, nutty sweetness and a crisp, non-bitter finish; naturally 0 mg caffeine.",
		ratio: "1 tea bag per 1,000 ml cold water, or 1 bag per 1,500 ml just-boiled water (Hakubaku method)",
		defaultVolumeMl: 1000,
		infusions: [
			{
				infusion: 1,
				label: "Cold: 2 hr in the fridge (1 L) · Hot: 1 hr off-boil (1.5 L) or 5 min in a mug",
				tempC: "4°C cold or 100°C hot",
				seconds: 7200,
			},
		],
		caffeine: "0 mg caffeine (plain roasted barley grain; contains gluten)",
		tip: "Remove the bag once steeped and refrigerate promptly; finish homemade cold-brew mugicha by the next day.",
	},
	{
		slug: "sobacha",
		name: "Sobacha (roasted buckwheat tea)",
		tagline: "Warm graham-cracker and toasted-oat aroma with a golden liquor; naturally 0 mg caffeine.",
		ratio: "8 g regular sobacha (or 6 g Dattan) per 450 ml pot (4 g per 225 ml cup, Nikkoku method)",
		defaultVolumeMl: 450,
		leafG: 8,
		infusions: [
			{ infusion: 1, label: "2–3 min covered", tempC: "95–100°C", seconds: 150 },
			{ infusion: 2, label: "2–3 min (2nd–3rd re-steep)", tempC: "95–100°C", seconds: 180 },
			{ infusion: 3, label: "3 min", tempC: "95–100°C", seconds: 180 },
		],
		caffeine: "0 mg caffeine (plain roasted buckwheat groats; avoid if allergic to buckwheat)",
		tip: "Pour boiling water over roasted kernels and cover for 2–3 minutes; naturally gluten-free pseudocereal.",
	},
];

const ALIASES = new Map(
	Object.entries({
		"green tea": "sencha",
		"japanese green tea": "sencha",
		fukamushi: "fukamushi-sencha",
		"deep steamed sencha": "fukamushi-sencha",
		"deep steamed": "fukamushi-sencha",
		usucha: "matcha",
		"matcha usucha": "matcha",
		"thick matcha": "koicha",
		"roasted green tea": "hojicha",
		houjicha: "hojicha",
		"brown rice tea": "genmaicha",
		"stem tea": "kukicha",
		"twig tea": "kukicha",
		bocha: "kukicha",
		"pan fired": "kamairicha",
		"pan fired green tea": "kamairicha",
		wakocha: "japanese-black-tea",
		"black tea": "japanese-black-tea",
		"japanese black tea": "japanese-black-tea",
		"white tea": "japanese-white-tea",
		mizudashi: "cold-brew",
		"cold brew green tea": "cold-brew",
		"iced tea": "cold-brew",
		"barley tea": "mugicha",
		"buckwheat tea": "sobacha",
	}),
);

export const BREW_TEA_SLUGS = [...brewTeaProfiles.map((profile) => profile.slug), ...GRAIN_TEAS.map((tea) => tea.slug)];

export function resolveBrewTea(query) {
	const q = norm(query);
	if (!q) throw new ToolError("tea must be a non-empty tea name or slug.");
	const direct = ALIASES.get(q) ?? q.replace(/ /g, "-");
	const grain = GRAIN_TEAS.find((tea) => tea.slug === direct || norm(tea.name).startsWith(q));
	if (grain) return { grain };
	const profile =
		brewTeaProfiles.find((item) => item.slug === direct) ??
		brewTeaProfiles.find((item) => norm(item.shortName) === q || norm(item.name) === q) ??
		brewTeaProfiles.find((item) => norm(item.name).startsWith(q) || norm(item.shortName).startsWith(q));
	if (profile) return { profile };
	throw new ToolError(`Unknown tea ${JSON.stringify(query)}. Supported: ${BREW_TEA_SLUGS.join(", ")}.`);
}

function infusionRow(profile, infusion) {
	const spec = getInfusionSpec(profile, infusion);
	if (spec.sec <= 0) return null;
	return {
		infusion,
		temperature_c: spec.tempC,
		temperature_f:
			spec.tempMinC === spec.tempMaxC
				? `${cToF(spec.tempMinC)}°F`
				: `${cToF(spec.tempMinC)}–${cToF(spec.tempMaxC)}°F`,
		seconds: spec.sec,
		timer: formatClock(spec.sec),
		steep_time: spec.label.replace(/\s*\([^)]*°C\)$/, ""),
	};
}

export const brewTool = {
	name: "get_japanese_tea_brew_guide",
	title: "Japanese tea brewing guide",
	description:
		"Exact brewing recipe for Japanese teas: water temperature in °C and °F, grams of leaf and teaspoons for your water volume, and steep times and temperatures for the 1st, 2nd and 3rd infusion. Covers sencha, shincha, fukamushi sencha, gyokuro, kabusecha, matcha (usucha), koicha, kamairicha, tamaryokucha, konacha, hojicha, genmaicha, bancha, kukicha, Japanese black and white tea, koridashi, cold-brew mizudashi, mugicha and sobacha. Includes the caffeine reference and a brewing tip.",
	inputSchema: {
		type: "object",
		properties: {
			tea: {
				type: "string",
				description:
					'Tea name or slug, e.g. "sencha", "gyokuro", "kabusecha", "hojicha", "genmaicha", "kukicha", "matcha", "kamairicha", "bancha", "mugicha", "fukamushi".',
			},
			water_ml: {
				type: "number",
				minimum: 30,
				maximum: 1500,
				description:
					"Water per brew in millilitres. Default depends on the tea (200 ml sencha, 100 ml gyokuro, 70 ml usucha). Clamped to the tea's supported range.",
			},
			water_fl_oz: {
				type: "number",
				minimum: 1,
				maximum: 50,
				description: "Alternative to water_ml, in US fluid ounces.",
			},
		},
		required: ["tea"],
		additionalProperties: false,
	},
	annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
	handler(args) {
		const resolved = resolveBrewTea(args.tea);
		if (args.water_ml !== undefined && args.water_fl_oz !== undefined) {
			throw new ToolError("Provide either water_ml or water_fl_oz, not both.");
		}
		const requestedMl =
			args.water_ml !== undefined
				? requireNumber(args.water_ml, "water_ml", { min: 30, max: 1500 })
				: args.water_fl_oz !== undefined
					? Math.round(requireNumber(args.water_fl_oz, "water_fl_oz", { min: 1, max: 50 }) * 29.5735)
					: undefined;

		if (resolved.grain) {
			const tea = resolved.grain;
			const water = Math.round(requestedMl ?? tea.defaultVolumeMl);
			const leafG = tea.leafG ? Math.round(((tea.leafG * water) / tea.defaultVolumeMl) * 2) / 2 : null;
			const data = {
				tea: tea.slug,
				name: tea.name,
				tagline: tea.tagline,
				water_ml: water,
				water_fl_oz: mlToOz(water),
				leaf_grams: leafG,
				ratio: tea.ratio,
				infusions: tea.infusions.map((row) => ({
					infusion: row.infusion,
					temperature_c: row.tempC,
					seconds: row.seconds,
					timer: formatClock(row.seconds),
					steep_time: row.label,
				})),
				caffeine: tea.caffeine,
				tip: tea.tip,
				brew_calculator_url: url(`/tea/${tea.slug}`),
				data_url: url("/data/japanese-tea-brewing.csv"),
				license: "Brewing table CC BY 4.0, Prefectures Tea",
			};
			const text = [
				`**${tea.name}**: ${tea.ratio}.`,
				...data.infusions.map((row) => `Infusion ${row.infusion}: ${row.temperature_c}, ${row.steep_time}.`),
				leafG ? `For ${water} ml use about ${leafG} g.` : `Scale the bag count to ${water} ml of water.`,
				tea.caffeine,
				`Tip: ${tea.tip}`,
				`Guide: ${data.brew_calculator_url}`,
			].join("\n");
			return { text, data };
		}

		const { profile } = resolved;
		const water = Math.min(
			profile.maxVolumeMl,
			Math.max(profile.minVolumeMl, Math.round(requestedMl ?? profile.defaultVolumeMl)),
		);
		const leaf = calculateLeafGrams(profile, water);
		const teaspoons = calculateTeaspoons(profile, leaf);
		const infusions = [1, 2, 3].map((n) => infusionRow(profile, n)).filter(Boolean);
		const cold = ["cold-brew", "koridashi"].includes(profile.slug);
		const data = {
			tea: profile.slug,
			name: profile.name,
			tagline: profile.tagline,
			water_ml: water,
			water_fl_oz: mlToOz(water),
			water_note:
				requestedMl !== undefined && water !== Math.round(requestedMl)
					? `Requested water was adjusted to the supported ${profile.minVolumeMl}–${profile.maxVolumeMl} ml range for this tea.`
					: undefined,
			leaf_grams: leaf,
			leaf_teaspoons: teaspoons,
			grams_per_100_ml: displayGramsPer100ml(profile),
			first_infusion_temperature: brewTemperature(profile),
			infusions,
			caffeine: brewCaffeineNote(profile, leaf),
			temperature_tip: cold ? undefined : coolingHint(profile),
			tip: profile.tip,
			brew_calculator_url: url(`${PAGE}?tea=${profile.slug}#brew-timer`),
			data_url: url("/data/japanese-tea-brewing.csv"),
			license: "Brewing table CC BY 4.0, Prefectures Tea",
		};
		const lines = [
			`**${profile.name}**: ${leaf} g (about ${teaspoons} tsp) of leaf for ${water} ml (${data.water_fl_oz} US fl oz) of water, ${data.first_infusion_temperature}.`,
			...infusions.map(
				(row) => `Infusion ${row.infusion}: ${row.temperature_c} (${row.temperature_f}), ${row.steep_time}.`,
			),
			`Caffeine: ${data.caffeine}.`,
			data.temperature_tip ? `To cool boiled water: ${data.temperature_tip.replace(/^Try/, "try")}.` : undefined,
			`Tip: ${profile.tip}`,
			`Timer & calculator: ${data.brew_calculator_url}`,
		];
		return { text: lines.filter(Boolean).join("\n"), data };
	},
};
