import {
	EXAMPLE_L_THEANINE_MG_PER_G_MATCHA,
	MAFF_CAFFEINE_MG_PER_G_MATCHA,
	MATCHA_MILK_INFO,
	MATCHA_MODES,
	calculateMatchaRecipe,
	getMatchaModeConfig,
} from "../vendor/matcha-calculator.mjs";
import { cToF, mlToOz } from "../vendor/brew-calculator.mjs";
import { requireNumber, ToolError, url } from "../util.mjs";

const MODE_IDS = MATCHA_MODES.map((mode) => mode.id);
const MILK_IDS = Object.keys(MATCHA_MILK_INFO);
const STRENGTHS = ["mild", "standard", "bold", "fixed-2g"];

function resolveMode(value) {
	if (value === undefined) return "usucha";
	if (!MODE_IDS.includes(value)) throw new ToolError(`mode must be one of ${MODE_IDS.join(", ")} (got ${JSON.stringify(value)}).`);
	return value;
}

function resolveMilk(value) {
	if (value === undefined) return "oat";
	if (!MILK_IDS.includes(value)) throw new ToolError(`milk_type must be one of ${MILK_IDS.join(", ")} (got ${JSON.stringify(value)}).`);
	return value;
}

export const matchaTool = {
	name: "calculate_matcha_ratio",
	title: "Matcha powder-to-water/milk ratio",
	description:
		"Exact matcha recipes: grams of powder, level teaspoons, bamboo chashaku scoops, water, milk, ice and tonic in ml for usucha (thin tea, 2 g in 70 ml at 80°C), koicha (thick tea, 4 g in 35 ml), iced latte, hot latte, cold-whisk latte and sparkling matcha tonic, at your cup size and strength. Also returns caffeine (32 mg per gram of powder, MEXT Standard Tables of Food Composition) and an example L-theanine estimate, the whisking time and step-by-step method.",
	inputSchema: {
		type: "object",
		properties: {
			mode: {
				type: "string",
				enum: MODE_IDS,
				description: "Drink style. Default usucha. iced-latte / hot-latte / cold-whisk size is the full drink volume (water + milk + ice).",
			},
			volume_ml: {
				type: "number",
				minimum: 25,
				maximum: 710,
				description: "Drink volume in ml. Defaults per mode (usucha 70, koicha 35, iced latte 300, hot latte 240, cold whisk 200, tonic 240) and is clamped to the mode's range.",
			},
			cup_oz: {
				type: "number",
				minimum: 1,
				maximum: 24,
				description: "Alternative to volume_ml: cup size in US fluid ounces (e.g. 12 for a 12 oz latte).",
			},
			strength: {
				type: "string",
				enum: STRENGTHS,
				description: "mild (×0.75), standard (×1), bold (×1.25) or fixed-2g (usucha only: always 2 g). Default standard.",
			},
			milk_type: {
				type: "string",
				enum: MILK_IDS,
				description: "Milk for latte modes. Default oat. Only changes the method wording and pairing note.",
			},
		},
		required: [],
		additionalProperties: false,
	},
	annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
	handler(args) {
		const mode = resolveMode(args.mode);
		const strength = args.strength === undefined ? "standard" : args.strength;
		if (!STRENGTHS.includes(strength)) throw new ToolError(`strength must be one of ${STRENGTHS.join(", ")}.`);
		if (args.volume_ml !== undefined && args.cup_oz !== undefined) throw new ToolError("Provide either volume_ml or cup_oz, not both.");
		const config = getMatchaModeConfig(mode);
		const requested =
			args.volume_ml !== undefined
				? requireNumber(args.volume_ml, "volume_ml", { min: 25, max: 710 })
				: args.cup_oz !== undefined
					? Math.round((requireNumber(args.cup_oz, "cup_oz", { min: 1, max: 24 }) * 29.5735) / 5) * 5
					: config.defaultVolumeMl;
		const milkType = resolveMilk(args.milk_type);
		const result = calculateMatchaRecipe({ mode, volumeMl: requested, strength, milkType });
		const volume = Math.max(config.minVolumeMl, Math.min(config.maxVolumeMl, requested));
		const data = {
			mode,
			name: config.name,
			tagline: config.tagline,
			drink_volume_ml: volume,
			drink_volume_fl_oz: mlToOz(volume),
			volume_note: volume !== requested ? `Volume adjusted from ${requested} ml to the supported ${config.minVolumeMl}–${config.maxVolumeMl} ml range for ${config.shortName}.` : undefined,
			strength,
			matcha_grams: result.matchaGrams,
			level_teaspoons: result.teaspoons,
			chashaku_scoops: result.chasakuScoops,
			water_ml: result.waterMl || undefined,
			water_temperature_c: result.waterTempC,
			water_temperature_f: cToF(result.waterTempC),
			milk_ml: result.milkMl || undefined,
			milk_type: config.usesMilk ? milkType : undefined,
			milk_pairing_note: config.usesMilk ? MATCHA_MILK_INFO[milkType].pairingNote : undefined,
			ice_grams: result.iceGrams || undefined,
			tonic_ml: result.tonicMl || undefined,
			whisk_seconds: result.whiskingSeconds,
			caffeine_mg: result.caffeineMg,
			caffeine_basis: `${MAFF_CAFFEINE_MG_PER_G_MATCHA} mg per gram of powder (MEXT Standard Tables of Food Composition in Japan, matcha powder 3.2 g/100 g)`,
			l_theanine_mg_example: result.lTheanineMg,
			l_theanine_basis: `Illustrative only: ${EXAMPLE_L_THEANINE_MG_PER_G_MATCHA} mg per gram. Measured L-theanine varies widely between matcha powders.`,
			conversions: "About 2 g per level US teaspoon and 1 g per bamboo chashaku scoop.",
			steps: result.steps,
			calculator_url: url("/matcha-ratio-calculator"),
		};
		const parts = [
			`${result.matchaGrams} g matcha`,
			`${result.teaspoons} tsp`,
			result.waterMl ? `${result.waterMl} ml water at ${result.waterTempC}°C` : undefined,
			result.milkMl ? `${result.milkMl} ml ${milkType} milk` : undefined,
			result.iceGrams ? `${result.iceGrams} g ice` : undefined,
			result.tonicMl ? `${result.tonicMl} ml tonic` : undefined,
		].filter(Boolean);
		const text = [
			`**${config.name}, ${volume} ml (${data.drink_volume_fl_oz} US fl oz), ${strength}**: ${parts.join(" · ")}.`,
			`Caffeine ≈ ${result.caffeineMg} mg (${MAFF_CAFFEINE_MG_PER_G_MATCHA} mg/g, MEXT). L-theanine ≈ ${result.lTheanineMg} mg at an illustrative ${EXAMPLE_L_THEANINE_MG_PER_G_MATCHA} mg/g.`,
			...result.steps.map((step, i) => `${i + 1}. ${step}`),
			`Calculator: ${data.calculator_url}`,
		].join("\n");
		return { text, data };
	},
};
