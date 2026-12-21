import { teaProfiles } from "../vendor/tea-profiles.mjs";
import { norm, ToolError, url } from "../util.mjs";

const PAGE = "/compare-japanese-teas";
const FLAVOR_KEYS = ["umami", "sweetness", "astringency", "vegetal", "roast", "body"];
// Serving behind each caffeine figure, as shown on the comparison page.
const PORTIONS = {
	sencha: "200 ml",
	gyokuro: "60 ml (10 g leaf, MAFF reference)",
	matcha: "2 g powder",
	hojicha: "200 ml",
	genmaicha: "200 ml",
	kukicha: "200 ml (5-minute infusion, Friedman et al. 2005)",
	"japanese-black-tea": "240 ml",
	mugicha: "250 ml",
	sobacha: "250 ml",
	"drip-coffee": "240 ml",
};

const ALIASES = new Map(
	Object.entries({
		coffee: "drip-coffee",
		"drip coffee": "drip-coffee",
		"green tea": "sencha",
		fukamushi: "fukamushi-sencha",
		"deep steamed sencha": "fukamushi-sencha",
		usucha: "matcha",
		"roasted green tea": "hojicha",
		"brown rice tea": "genmaicha",
		"stem tea": "kukicha",
		"pan fired": "kamairicha",
		wakocha: "japanese-black-tea",
		"black tea": "japanese-black-tea",
		"white tea": "japanese-white-tea",
		"barley tea": "mugicha",
		"buckwheat tea": "sobacha",
	}),
);

export const COMPARE_SLUGS = teaProfiles.map((profile) => profile.slug);

function resolveProfile(query) {
	const q = norm(query);
	if (!q) throw new ToolError("Each entry in teas must be a non-empty tea name or slug.");
	const slug = ALIASES.get(q) ?? q.replace(/ /g, "-");
	const profile =
		teaProfiles.find((item) => item.slug === slug) ??
		teaProfiles.find((item) => norm(item.name) === q || norm(item.shortName) === q) ??
		teaProfiles.find((item) => norm(item.name).startsWith(q) || norm(item.shortName).startsWith(q));
	if (!profile) throw new ToolError(`Unknown tea ${JSON.stringify(query)}. Supported: ${COMPARE_SLUGS.join(", ")}.`);
	return profile;
}

const row = (profile) => ({
	slug: profile.slug,
	name: profile.name,
	category: profile.category,
	flavor_radar_0_to_5: Object.fromEntries(FLAVOR_KEYS.map((flavor) => [flavor, profile.flavor[flavor]])),
	caffeine_mg_per_serving: profile.caffeineMgPerCup,
	caffeine_serving: profile.caffeineMgPerCup === null ? null : (PORTIONS[profile.slug] ?? "cup"),
	l_theanine_mg_per_serving: profile.lTheanineMgPerCup,
	brew_temperature: profile.tempC,
	steep_time: profile.steepSec,
	infusions: profile.infusions,
	shading: profile.shading,
	processing: profile.processing,
	best_time_of_day: profile.bestTime,
	guide_url: url(profile.guideHref),
});

export const compareTool = {
	name: "compare_japanese_teas",
	title: "Compare Japanese teas side by side",
	description:
		"Side-by-side comparison of 2–3 Japanese teas (or a tea against drip coffee): flavor radar (umami, sweetness, astringency, vegetal, roast, body on a 0–5 scale), caffeine and L-theanine per serving, brew temperature, steep time, number of infusions, shading (sun-grown, kabuse, gyokuro, tencha), steaming/processing method and best time of day. Teas: sencha, fukamushi-sencha, gyokuro, kabusecha, matcha, hojicha, genmaicha, kamairicha, kukicha, japanese-black-tea, japanese-white-tea, tamaryokucha, konacha, mugicha, sobacha, drip-coffee.",
	inputSchema: {
		type: "object",
		properties: {
			teas: {
				type: "array",
				minItems: 2,
				maxItems: 3,
				items: { type: "string" },
				description: 'Two or three tea names or slugs, e.g. ["gyokuro", "sencha"] or ["matcha", "drip-coffee"].',
			},
		},
		required: ["teas"],
		additionalProperties: false,
	},
	annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
	handler(args) {
		if (!Array.isArray(args.teas) || args.teas.length < 2 || args.teas.length > 3) {
			throw new ToolError("teas must be an array of 2 or 3 tea names.");
		}
		const profiles = args.teas.map(resolveProfile);
		if (new Set(profiles.map((profile) => profile.slug)).size !== profiles.length) {
			throw new ToolError("teas must refer to different teas.");
		}
		const rows = profiles.map(row);
		const withCaffeine = rows.filter((item) => item.caffeine_mg_per_serving !== null);
		const highest = withCaffeine.length ? withCaffeine.reduce((a, b) => (b.caffeine_mg_per_serving > a.caffeine_mg_per_serving ? b : a)) : null;
		const lowest = withCaffeine.length ? withCaffeine.reduce((a, b) => (b.caffeine_mg_per_serving < a.caffeine_mg_per_serving ? b : a)) : null;
		const biggestGaps = FLAVOR_KEYS.map((flavor) => {
			const values = rows.map((item) => ({ name: item.name, value: item.flavor_radar_0_to_5[flavor] }));
			const max = values.reduce((a, b) => (b.value > a.value ? b : a));
			const min = values.reduce((a, b) => (b.value < a.value ? b : a));
			return { flavor, spread: max.value - min.value, highest: max.name, lowest: min.name };
		})
			.filter((item) => item.spread > 0)
			.sort((a, b) => b.spread - a.spread)
			.slice(0, 3);
		const notes = [
			highest && lowest && highest.slug !== lowest.slug
				? `Caffeine per listed serving: ${highest.name} is highest (${highest.caffeine_mg_per_serving} mg per ${highest.caffeine_serving}); ${lowest.name} is lowest (${lowest.caffeine_mg_per_serving} mg per ${lowest.caffeine_serving}). The servings differ, so the figures are not like-for-like.`
				: undefined,
			rows.some((item) => item.caffeine_mg_per_serving === null)
				? `No comparable serving estimate for ${rows
						.filter((item) => item.caffeine_mg_per_serving === null)
						.map((item) => item.name)
						.join(", ")}; they do contain caffeine.`
				: undefined,
			...biggestGaps.map((gap) => `${gap.flavor}: ${gap.highest} (${rows.find((item) => item.name === gap.highest).flavor_radar_0_to_5[gap.flavor]}) vs ${gap.lowest} (${rows.find((item) => item.name === gap.lowest).flavor_radar_0_to_5[gap.flavor]})`),
		].filter(Boolean);
		const data = {
			teas: rows,
			key_differences: notes,
			caffeine_sources: "MAFF reference brews, MEXT Standard Tables of Food Composition (matcha), Friedman et al. 2005 (kukicha); drip coffee 95 mg per 240 ml from USDA data.",
			flavor_scale: "Editorial 0–5 ratings from Prefectures Tea; they are tasting guidance, not lab measurements.",
			comparison_url: url(`${PAGE}?teas=${rows.map((item) => item.slug).join(",")}#flavor-comparison`),
		};
		const table = [
			`| | ${rows.map((item) => item.name).join(" | ")} |`,
			`|---|${rows.map(() => "---").join("|")}|`,
			...[
				["Caffeine / serving", (item) => (item.caffeine_mg_per_serving === null ? "no serving estimate" : `${item.caffeine_mg_per_serving} mg per ${item.caffeine_serving}`)],
				["L-theanine / serving", (item) => (item.l_theanine_mg_per_serving === null ? "no serving estimate" : `${item.l_theanine_mg_per_serving} mg`)],
				["Brew temperature", (item) => item.brew_temperature],
				["Steep time", (item) => item.steep_time],
				["Infusions", (item) => item.infusions],
				["Shading", (item) => item.shading],
				["Processing", (item) => item.processing],
				...FLAVOR_KEYS.map((flavor) => [`${flavor[0].toUpperCase()}${flavor.slice(1)} (0–5)`, (item) => String(item.flavor_radar_0_to_5[flavor])]),
				["Best time", (item) => item.best_time_of_day],
			].map(([label, pick]) => `| ${label} | ${rows.map(pick).join(" | ")} |`),
		];
		return { text: [...table, "", ...notes.map((note) => `- ${note}`), `Interactive comparison: ${data.comparison_url}`].join("\n"), data };
	},
};
