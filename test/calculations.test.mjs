import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { callTool } from "../src/lib.mjs";
import { soloCutoff, resolveDrink } from "../src/tools/caffeine.mjs";
import { parseClock } from "../src/util.mjs";
import {
	BEDTIME_OPTIONS,
	BEDTIME_CAP_OPTIONS,
	HALF_LIFE_DRINK_PRESETS,
	calculateBedtimeSummary,
	calculateDrinkCutoff,
	calculateRemainingMg,
	clockToDayMinutes,
} from "../src/vendor/caffeine-half-life.mjs";

const run = (name, args) => {
	const result = callTool(name, args);
	assert.notEqual(result.isError, true, result.content[0].text);
	return result.structuredContent;
};

describe("calculate_caffeine_cutoff", () => {
	test("matches the published EFSA-based worked examples (11 PM bedtime, 4 h half-life)", () => {
		// 2 PM matcha usucha (2 g = 64 mg): ~13 mg, EFSA 2–8 h range 3–29 mg.
		const matcha = run("calculate_caffeine_cutoff", { drinks: [{ drink: "matcha-usucha", time: "14:00" }] });
		assert.deepEqual(matcha.remaining_at_bedtime_mg, { selected_half_life: 13, fast_metabolizer_2h: 3, slow_metabolizer_8h: 29 });
		// 2 PM drip coffee (95 mg): ~20 mg, 4–44 mg.
		const coffee = run("calculate_caffeine_cutoff", { drinks: [{ drink: "drip-coffee", time: "14:00" }] });
		assert.deepEqual(coffee.remaining_at_bedtime_mg, { selected_half_life: 20, fast_metabolizer_2h: 4, slow_metabolizer_8h: 44 });
		// 2 PM 16 oz cold brew (205 mg): ~43 mg, 9–94 mg.
		const coldBrew = run("calculate_caffeine_cutoff", { drinks: [{ drink: "cold-brew-coffee", time: "14:00" }] });
		assert.deepEqual(coldBrew.remaining_at_bedtime_mg, { selected_half_life: 43, fast_metabolizer_2h: 9, slow_metabolizer_8h: 94 });
	});

	test("one half-life later exactly half remains", () => {
		const data = run("calculate_caffeine_cutoff", { drinks: [{ mg: 100, time: "19:00" }], bedtime: "23:00", half_life_hours: 4 });
		assert.equal(data.remaining_at_bedtime_mg.selected_half_life, 50);
		assert.equal(data.drinks[0].remaining_at_bedtime_mg, 50);
		const two = run("calculate_caffeine_cutoff", { drinks: [{ mg: 100, time: "15:00" }], bedtime: "23:00", half_life_hours: 4 });
		assert.equal(two.remaining_at_bedtime_mg.selected_half_life, 25);
		assert.equal(two.within_cap, true);
	});

	test("cutoff time for a single drink: 64 mg matcha, 25 mg cap, 4 h half-life, 23:00 bed → 5:26 PM latest", () => {
		const data = run("calculate_caffeine_cutoff", { drinks: [{ drink: "matcha-usucha", time: "10:00" }] });
		// 4 × log2(64/25) = 5.43 h = 326 min → 23:00 − 5:26 = 17:34.
		assert.equal(data.drinks[0].latest_time_if_alone_24h, "17:34");
		assert.match(data.drinks[0].latest_time_if_alone, /5:34 PM \(5\.4 h before bed\)/);
	});

	test("check_drink uses the headroom left by existing drinks", () => {
		const data = run("calculate_caffeine_cutoff", {
			drinks: [{ drink: "drip-coffee", time: "08:00" }],
			check_drink: "hojicha",
		});
		// Existing coffee leaves 95 × 0.5^(15/4) = 7.06 mg, headroom 17.94 mg; 40 mg needs 4 × log2(40/17.94) h.
		assert.equal(data.check_drink.headroom_mg, 17.9);
		assert.equal(data.check_drink.latest_time_24h, "18:22");
		assert.equal(data.check_drink.drink, "Hojicha (200 ml)");
	});

	test("check_drink reports no room when the cap is already exceeded", () => {
		const data = run("calculate_caffeine_cutoff", { drinks: [{ mg: 400, time: "21:00" }], check_drink: 50 });
		assert.equal(data.check_drink.latest_time, null);
		assert.match(data.check_drink.summary, /No room left/);
		assert.equal(data.within_cap, false);
	});

	test("a drink small enough to fit under the cap can be had any time", () => {
		const data = run("calculate_caffeine_cutoff", { drinks: [{ drink: "genmaicha", time: "21:00" }], bedtime_cap_mg: 25 });
		assert.match(data.drinks[0].latest_time_if_alone, /^Anytime/);
		const caffeineFree = run("calculate_caffeine_cutoff", { drinks: [{ drink: "mugicha", time: "22:30" }] });
		assert.equal(caffeineFree.remaining_at_bedtime_mg.selected_half_life, 0);
		assert.match(caffeineFree.drinks[0].latest_time_if_alone, /Anytime \(0 mg\)/);
	});

	test("drinks after bedtime are flagged and not counted", () => {
		const data = run("calculate_caffeine_cutoff", { drinks: [{ mg: 100, time: "23:30" }], bedtime: "23:00" });
		assert.equal(data.remaining_at_bedtime_mg.selected_half_life, 0);
		assert.equal(data.drinks[0].after_bedtime, true);
		assert.equal(data.warnings.length, 1);
	});

	test("midnight bedtimes and 2 AM drinks sit on the same waking-day axis", () => {
		const data = run("calculate_caffeine_cutoff", { drinks: [{ mg: 80, time: "22:00" }], bedtime: "00:30", half_life_hours: 4 });
		// 2.5 h elapsed: 80 × 0.5^(2.5/4) = 51.87
		assert.equal(data.drinks[0].remaining_at_bedtime_mg, 51.9);
	});

	test("half-life is clamped and rounded to the supported 2–10 h grid, with a note", () => {
		const data = run("calculate_caffeine_cutoff", { drinks: [{ mg: 100, time: "12:00" }], half_life_hours: 3.2 });
		assert.equal(data.half_life_hours, 3);
		assert.match(data.half_life_note, /adjusted from 3\.2 to 3/);
		const slow = run("calculate_caffeine_cutoff", { drinks: [{ mg: 100, time: "12:00" }], half_life_hours: 10 });
		assert.equal(slow.half_life_hours, 10);
	});

	test("accepts 12-hour clock input and plain-language drink names", () => {
		const a = run("calculate_caffeine_cutoff", { drinks: [{ drink: "coffee", time: "2:00 PM" }] });
		const b = run("calculate_caffeine_cutoff", { drinks: [{ drink: "drip-coffee", time: "14:00" }] });
		assert.deepEqual(a.remaining_at_bedtime_mg, b.remaining_at_bedtime_mg);
		assert.equal(parseClock("12am"), 0);
		assert.equal(parseClock("12:30 PM"), 12 * 60 + 30);
		assert.equal(parseClock("1430"), 14 * 60 + 30);
		assert.equal(parseClock("25:00"), null);
		assert.equal(parseClock("noon"), null);
	});

	test("falls under the cap at L + h·log2(A/cap)", () => {
		const data = run("calculate_caffeine_cutoff", { drinks: [{ mg: 200, time: "08:00" }], half_life_hours: 4, bedtime_cap_mg: 25 });
		// 200 → 25 is three half-lives = 12 h → 20:00.
		assert.equal(data.falls_below_cap_at.clock24, "20:00");
	});

	test("rejects unknown drinks with suggestions and missing inputs with a clear message", () => {
		const unknown = callTool("calculate_caffeine_cutoff", { drinks: [{ drink: "unobtainium", time: "08:00" }] });
		assert.equal(unknown.isError, true);
		assert.match(unknown.content[0].text, /Unknown drink "unobtainium"/);
		const empty = callTool("calculate_caffeine_cutoff", {});
		assert.equal(empty.isError, true);
		const badTime = callTool("calculate_caffeine_cutoff", { drinks: [{ drink: "coffee", time: "later" }] });
		assert.equal(badTime.isError, true);
		assert.match(badTime.content[0].text, /clock time/);
	});

	test("resolves all 27 drink presets used by the site", () => {
		assert.equal(HALF_LIFE_DRINK_PRESETS.length, 27);
		for (const preset of HALF_LIFE_DRINK_PRESETS) assert.equal(resolveDrink(preset.id).id, preset.id);
		assert.equal(resolveDrink("matcha").id, "matcha-usucha");
		assert.equal(resolveDrink("Oi Ocha").id, "oi-ocha");
	});

	test("preset caffeine matches MAFF/MEXT/USDA references", () => {
		const mg = Object.fromEntries(HALF_LIFE_DRINK_PRESETS.map((preset) => [preset.id, preset.mg]));
		assert.equal(mg["drip-coffee"], 95); // USDA 40 mg/100 g × 237 g
		assert.equal(mg["matcha-usucha"], 64); // MEXT 32 mg/g × 2 g
		assert.equal(mg.sencha, 40); // MAFF 20 mg/100 ml × 200 ml
		assert.equal(mg.gyokuro, 160); // MAFF 160 mg/100 ml × 100 ml
		assert.equal(mg.genmaicha, 20); // MAFF 10 mg/100 ml × 200 ml
		assert.equal(mg.mugicha, 0);
	});
});

describe("differential tests against the site's own half-life implementation", () => {
	const halfLives = [2, 3, 4, 5.5, 8, 10];
	test("soloCutoff equals calculateDrinkCutoff for every preset, bedtime, half-life and cap", () => {
		for (const preset of HALF_LIFE_DRINK_PRESETS) {
			for (const bedtime of BEDTIME_OPTIONS) {
				for (const halfLife of halfLives) {
					for (const cap of BEDTIME_CAP_OPTIONS) {
						const original = calculateDrinkCutoff(preset, bedtime, halfLife, cap);
						const mine = soloCutoff(preset.mg, clockToDayMinutes(bedtime), halfLife, cap);
						const label = `${preset.id} ${bedtime} h=${halfLife} cap=${cap}`;
						assert.equal(mine.clock12, original.cutoffClock12, label);
						assert.equal(mine.clock24, original.cutoffClock24, label);
						assert.equal(mine.hoursBeforeBed, original.hoursBeforeBed, label);
						assert.equal(mine.anytime, original.anytime, label);
					}
				}
			}
		}
	});

	test("the tool's bedtime totals equal calculateRemainingMg / calculateBedtimeSummary", () => {
		const schedule = [
			{ presetId: "drip-coffee", time: "07:30" },
			{ presetId: "matcha-usucha", time: "13:00" },
			{ presetId: "hojicha", time: "19:00" },
			{ presetId: "cold-brew-coffee", time: "15:15" },
		];
		for (const bedtime of ["22:00", "23:00", "00:30"]) {
			for (const halfLife of halfLives) {
				const original = calculateBedtimeSummary(schedule, bedtime, halfLife);
				const data = run("calculate_caffeine_cutoff", {
					drinks: schedule.map(({ presetId, time }) => ({ drink: presetId, time })),
					bedtime,
					half_life_hours: halfLife,
				});
				assert.equal(data.remaining_at_bedtime_mg.selected_half_life, original.selectedMg, `${bedtime} ${halfLife}`);
				assert.equal(data.remaining_at_bedtime_mg.fast_metabolizer_2h, original.fastMg);
				assert.equal(data.remaining_at_bedtime_mg.slow_metabolizer_8h, original.slowMg);
				assert.equal(data.total_intake_mg, original.totalIntakeMg);
				const exact = calculateRemainingMg(schedule, clockToDayMinutes(bedtime), halfLife);
				assert.ok(Math.abs(exact - data.remaining_at_bedtime_mg.selected_half_life) <= 0.5);
			}
		}
	});
});

describe("get_japanese_tea_brew_guide", () => {
	test("sencha, 200 ml default: 5 g, 2 tsp, 70–80°C (158–176°F), 60 s, then 15–25 s and 45–60 s", () => {
		const data = run("get_japanese_tea_brew_guide", { tea: "sencha" });
		assert.equal(data.water_ml, 200);
		assert.equal(data.leaf_grams, 5);
		assert.equal(data.leaf_teaspoons, 2);
		assert.deepEqual(data.infusions.map((row) => [row.temperature_c, row.temperature_f, row.seconds]), [
			["70–80°C", "158–176°F", 60],
			["75–85°C", "167–185°F", 20],
			["80–90°C", "176–194°F", 45],
		]);
		assert.equal(data.infusions[1].steep_time, "15–25 sec");
		assert.match(data.caffeine, /20 mg per 100 ml/);
	});

	test("gyokuro is brewed cooler and denser: 4 g per 100 ml at 50–60°C for 2 minutes", () => {
		const data = run("get_japanese_tea_brew_guide", { tea: "gyokuro" });
		assert.equal(data.water_ml, 100);
		assert.equal(data.leaf_grams, 4);
		assert.equal(data.first_infusion_temperature, "50–60°C (122–140°F)");
		assert.equal(data.infusions[0].seconds, 120);
		const more = run("get_japanese_tea_brew_guide", { tea: "gyokuro", water_ml: 250 });
		assert.equal(more.leaf_grams, 10);
	});

	test("scales leaf with water and converts fluid ounces", () => {
		const data = run("get_japanese_tea_brew_guide", { tea: "sencha", water_fl_oz: 8 });
		assert.equal(data.water_ml, 237);
		assert.equal(data.leaf_grams, 6);
		const big = run("get_japanese_tea_brew_guide", { tea: "kabusecha", water_ml: 400 });
		assert.equal(big.leaf_grams, 10);
	});

	test("covers the ten teas named in the tool description", () => {
		const expected = {
			sencha: "70–80°C",
			gyokuro: "50–60°C",
			kabusecha: "60–70°C",
			hojicha: "90–95°C",
			genmaicha: "85–90°C",
			kukicha: "75–80°C",
			matcha: "75–80°C",
			kamairicha: "83–87°C",
			bancha: "90–95°C",
		};
		for (const [tea, temperature] of Object.entries(expected)) {
			const data = run("get_japanese_tea_brew_guide", { tea });
			assert.ok(data.first_infusion_temperature.startsWith(temperature), `${tea}: ${data.first_infusion_temperature}`);
			assert.ok(data.infusions.length >= 1);
		}
		const mugicha = run("get_japanese_tea_brew_guide", { tea: "mugicha" });
		assert.match(mugicha.caffeine, /^0 mg caffeine/);
		assert.match(mugicha.ratio, /1,000 ml cold water/);
	});

	test("matcha has a single preparation, with 64 mg caffeine for 2 g", () => {
		const data = run("get_japanese_tea_brew_guide", { tea: "matcha" });
		assert.equal(data.infusions.length, 1);
		assert.equal(data.leaf_grams, 2);
		assert.match(data.caffeine, /64 mg/);
	});

	test("understands aliases and rejects unknown teas with the supported list", () => {
		assert.equal(run("get_japanese_tea_brew_guide", { tea: "Deep-steamed sencha" }).tea, "fukamushi-sencha");
		assert.equal(run("get_japanese_tea_brew_guide", { tea: "houjicha" }).tea, "hojicha");
		assert.equal(run("get_japanese_tea_brew_guide", { tea: "mizudashi" }).tea, "cold-brew");
		const bad = callTool("get_japanese_tea_brew_guide", { tea: "earl grey" });
		assert.equal(bad.isError, true);
		assert.match(bad.content[0].text, /Supported: .*sencha/);
		const both = callTool("get_japanese_tea_brew_guide", { tea: "sencha", water_ml: 200, water_fl_oz: 8 });
		assert.equal(both.isError, true);
	});

	test("clamps volume to the tea's supported range and says so", () => {
		const data = run("get_japanese_tea_brew_guide", { tea: "gyokuro", water_ml: 900 });
		assert.equal(data.water_ml, 300);
		assert.match(data.water_note, /adjusted/);
	});
});

describe("calculate_matcha_ratio", () => {
	test("usucha: 2 g in 70 ml of 80°C water, 64 mg caffeine", () => {
		const data = run("calculate_matcha_ratio", {});
		assert.equal(data.mode, "usucha");
		assert.equal(data.matcha_grams, 2);
		assert.equal(data.drink_volume_ml, 70);
		assert.equal(data.water_ml, 70);
		assert.equal(data.water_temperature_c, 80);
		assert.equal(data.water_temperature_f, 176);
		assert.equal(data.level_teaspoons, 1);
		assert.equal(data.caffeine_mg, 64);
		assert.equal(data.whisk_seconds, 20);
	});

	test("koicha doubles the powder and halves the water: 4 g in 35 ml, 128 mg", () => {
		const data = run("calculate_matcha_ratio", { mode: "koicha" });
		assert.equal(data.matcha_grams, 4);
		assert.equal(data.water_ml, 35);
		assert.equal(data.level_teaspoons, 2);
		assert.equal(data.caffeine_mg, 128);
		assert.equal(data.whisk_seconds, 45);
	});

	test("iced latte, 300 ml: 3 g matcha, 60 ml water, 75 g ice, 165 ml milk, 96 mg caffeine", () => {
		const data = run("calculate_matcha_ratio", { mode: "iced-latte", milk_type: "oat" });
		assert.equal(data.matcha_grams, 3);
		assert.equal(data.water_ml, 60);
		assert.equal(data.ice_grams, 75);
		assert.equal(data.milk_ml, 165);
		assert.equal(data.caffeine_mg, 96);
		assert.equal(data.milk_type, "oat");
	});

	test("hot latte, 240 ml: 2.5 g matcha, 60 ml water, 180 ml milk", () => {
		const data = run("calculate_matcha_ratio", { mode: "hot-latte" });
		assert.equal(data.matcha_grams, 2.5);
		assert.equal(data.water_ml, 60);
		assert.equal(data.milk_ml, 180);
		assert.equal(data.caffeine_mg, 80);
	});

	test("strength multipliers 0.75 / 1 / 1.25 and the fixed 2 g usucha", () => {
		const grams = (strength) => run("calculate_matcha_ratio", { mode: "hot-latte", strength }).matcha_grams;
		assert.equal(grams("mild"), 1.9);
		assert.equal(grams("standard"), 2.5);
		assert.equal(grams("bold"), 3.1);
		assert.equal(run("calculate_matcha_ratio", { mode: "usucha", strength: "fixed-2g", volume_ml: 120 }).matcha_grams, 2);
	});

	test("cup_oz converts to the nearest 5 ml: a 12 oz iced latte is 355 ml", () => {
		const data = run("calculate_matcha_ratio", { mode: "iced-latte", cup_oz: 12 });
		assert.equal(data.drink_volume_ml, 355);
		assert.equal(data.matcha_grams, 3.6);
		assert.equal(data.caffeine_mg, 115);
	});

	test("volume outside the mode's range is clamped with a note", () => {
		const data = run("calculate_matcha_ratio", { mode: "koicha", volume_ml: 60, strength: "standard" });
		assert.equal(data.drink_volume_ml, 60);
		const clamped = run("calculate_matcha_ratio", { mode: "cold-whisk", volume_ml: 600 });
		assert.equal(clamped.drink_volume_ml, 350);
		assert.match(clamped.volume_note, /adjusted/);
	});

	test("rejects invalid modes and conflicting volume inputs", () => {
		assert.equal(callTool("calculate_matcha_ratio", { mode: "frappe" }).isError, true);
		assert.equal(callTool("calculate_matcha_ratio", { volume_ml: 100, cup_oz: 4 }).isError, true);
	});

	test("L-theanine is labelled as illustrative", () => {
		const data = run("calculate_matcha_ratio", {});
		assert.match(data.l_theanine_basis, /Illustrative/);
		assert.equal(data.l_theanine_mg_example, 34);
	});
});

describe("decode_japanese_tea_label", () => {
	const ids = (text) => run("decode_japanese_tea_label", { text }).recognized_terms.map((term) => term.id);

	test("splits compound packet text into steaming, tea type, harvest and origin", () => {
		const data = run("decode_japanese_tea_label", { text: "深蒸し煎茶 一番茶 鹿児島県産" });
		assert.deepEqual(data.recognized_terms.map((term) => term.id), ["fukamushi-cha", "sencha", "ichibancha", "prefecture-kagoshima"]);
		const kagoshima = data.recognized_terms.at(-1);
		assert.equal(kagoshima.english, "Kagoshima Prefecture");
		assert.match(kagoshima.meaning, /30,000 t of aracha \(rank 1, 39\.9% of Japan\)/);
	});

	test("decodes the terms named in the tool description", () => {
		assert.deepEqual(ids("玉露"), ["gyokuro"]);
		assert.deepEqual(ids("焙じ茶"), ["hojicha"]);
		assert.deepEqual(ids("宇治茶"), ["uji-cha"]);
		assert.deepEqual(ids("鹿児島"), ["prefecture-kagoshima"]);
		assert.deepEqual(ids("宇治"), ["place-uji"]);
		assert.deepEqual(ids("深蒸し"), ["fukamushi-cha"]);
		assert.deepEqual(ids("一番茶"), ["ichibancha"]);
	});

	test("matches katakana and hiragana spellings alike", () => {
		assert.deepEqual(ids("ホウジチャ"), ["hojicha"]);
		assert.deepEqual(ids("ぎょくろ"), ["gyokuro"]);
	});

	test("answers romaji and English queries", () => {
		assert.deepEqual(ids("first flush"), ["ichibancha"]);
		assert.deepEqual(ids("sencha ichibancha"), ["sencha", "ichibancha"]);
	});

	test("reads dates, including Reiwa years, and ingredient lines", () => {
		const date = run("decode_japanese_tea_label", { text: "賞味期限 令和9年3月" });
		assert.equal(date.packet_facts[0].text, "Best before through · March 31, 2027");
		const iso = run("decode_japanese_tea_label", { text: "賞味期限 2027.03.15" });
		assert.equal(iso.packet_facts[0].text, "Best before · March 15, 2027");
		const ingredients = run("decode_japanese_tea_label", { text: "原材料名：緑茶（静岡県産）" });
		assert.equal(ingredients.packet_facts[0].text, "Green tea (Shizuoka Prefecture)");
		const net = run("decode_japanese_tea_label", { text: "内容量 100g" });
		assert.equal(net.packet_facts[0].text, "Net weight: 100 g.");
		const bags = run("decode_japanese_tea_label", { text: "2g×20袋" });
		assert.equal(bags.packet_facts[0].text, "20 tea bags × 2 g each = 40 g in the pack.");
		const bottle = run("decode_japanese_tea_label", { text: "カフェイン 13mg 100ml当たり" });
		assert.match(bottle.packet_facts[0].text, /Caffeine: 13 mg per 100 ml/);
	});

	test("recognises a named blend as base tea plus addition", () => {
		const data = run("decode_japanese_tea_label", { text: "抹茶入り玄米茶" });
		assert.deepEqual(data.recognized_terms.map((term) => term.id), ["matcha", "genmaicha"]);
	});

	test("each term carries kana, romaji, meaning, tip and a prefecturestea.com guide", () => {
		const [term] = run("decode_japanese_tea_label", { text: "一番茶" }).recognized_terms;
		assert.equal(term.kanji, "一番茶");
		assert.equal(term.kana, "いちばんちゃ");
		assert.equal(term.romaji, "Ichibancha");
		assert.match(term.meaning, /first spring harvest/);
		assert.ok(term.buying_tip.length > 20);
		assert.match(term.guide_url, /^https:\/\/www\.prefecturestea\.com\/learn\//);
	});

	test("unrecognised text is reported rather than invented", () => {
		const data = run("decode_japanese_tea_label", { text: "zzzz" });
		assert.deepEqual(data.recognized_terms, []);
		assert.deepEqual(data.unrecognized, ["zzzz"]);
	});

	test("enforces input limits", () => {
		assert.equal(callTool("decode_japanese_tea_label", { text: "茶".repeat(601) }).isError, true);
		assert.equal(callTool("decode_japanese_tea_label", { text: "" }).isError, true);
	});
});

describe("compare_japanese_teas", () => {
	test("gyokuro vs sencha vs coffee: caffeine, L-theanine and flavor ratings come from the site's table", () => {
		const data = run("compare_japanese_teas", { teas: ["gyokuro", "sencha", "coffee"] });
		const bySlug = Object.fromEntries(data.teas.map((tea) => [tea.slug, tea]));
		assert.equal(bySlug.gyokuro.caffeine_mg_per_serving, 96);
		assert.equal(bySlug.gyokuro.caffeine_serving, "60 ml (10 g leaf, MAFF reference)");
		assert.equal(bySlug.sencha.caffeine_mg_per_serving, 40);
		assert.equal(bySlug["drip-coffee"].caffeine_mg_per_serving, 95);
		assert.equal(bySlug.gyokuro.l_theanine_mg_per_serving, 42);
		assert.equal(bySlug.gyokuro.flavor_radar_0_to_5.umami, 5);
		assert.equal(bySlug.sencha.shading, "None (open sun)");
		assert.match(data.comparison_url, /\?teas=gyokuro,sencha,drip-coffee#flavor-comparison$/);
	});

	test("teas without a serving estimate say so instead of inventing a number", () => {
		const data = run("compare_japanese_teas", { teas: ["kamairicha", "sencha"] });
		const kama = data.teas.find((tea) => tea.slug === "kamairicha");
		assert.equal(kama.caffeine_mg_per_serving, null);
		assert.ok(data.key_differences.some((line) => /No comparable serving estimate for Kamairicha/.test(line)));
	});

	test("needs two or three distinct, known teas", () => {
		assert.equal(callTool("compare_japanese_teas", { teas: ["sencha"] }).isError, true);
		assert.equal(callTool("compare_japanese_teas", { teas: ["sencha", "sencha"] }).isError, true);
		assert.equal(callTool("compare_japanese_teas", { teas: ["sencha", "rooibos"] }).isError, true);
		assert.equal(callTool("compare_japanese_teas", { teas: ["a", "b", "c", "d"] }).isError, true);
	});
});

describe("japan_tea_production_stats", () => {
	test("overview leads with Kagoshima overtaking Shizuoka", () => {
		const data = run("japan_tea_production_stats", {});
		assert.equal(data.latest_year, 2025);
		assert.equal(data.national_aracha_t, 75100);
		assert.match(data.key_findings[0].title, /Kagoshima has out-produced Shizuoka since 2024/);
	});

	test("2025 ranking: Kagoshima 30,000 t (39.9%), Shizuoka 24,100 t (32.1%), Mie 4,860 t", () => {
		const data = run("japan_tea_production_stats", { view: "ranking" });
		assert.deepEqual(data.prefectures.slice(0, 3).map((row) => [row.prefecture, row.aracha_t, row.share_of_national_pct]), [
			["Kagoshima", 30000, 39.9],
			["Shizuoka", 24100, 32.1],
			["Mie", 4860, 6.5],
		]);
	});

	test("2015 ranking still has Shizuoka first with 31,800 t", () => {
		const [first] = run("japan_tea_production_stats", { view: "ranking", year: 2015 }).prefectures;
		assert.equal(first.prefecture, "Shizuoka");
		assert.equal(first.aracha_t, 31800);
	});

	test("Kagoshima vs Shizuoka: Kagoshima led only in 2024 and 2025", () => {
		const data = run("japan_tea_production_stats", { view: "kagoshima_vs_shizuoka" });
		assert.deepEqual(data.years_kagoshima_ahead_annual, [2024, 2025]);
		assert.deepEqual(data.years_kagoshima_ahead_first_flush, [2025]);
		const y2025 = data.series.find((row) => row.year === 2025);
		assert.equal(y2025.kagoshima_minus_shizuoka_t, 5900);
		assert.deepEqual(data.first_flush_2026_preliminary_t, { kagoshima: 9610, shizuoka: 10700 });
	});

	test("prefecture series accepts English and Japanese names", () => {
		const a = run("japan_tea_production_stats", { view: "prefecture", prefecture: "Kagoshima" });
		const b = run("japan_tea_production_stats", { view: "prefecture", prefecture: "鹿児島" });
		assert.deepEqual(a.series, b.series);
		assert.equal(a.change_first_to_last_pct, 32);
		assert.equal(a.series.length, 11);
		assert.equal(run("japan_tea_production_stats", { view: "prefecture", prefecture: "Shizuoka" }).change_first_to_last_pct, -24);
		assert.equal(callTool("japan_tea_production_stats", { view: "prefecture", prefecture: "Atlantis" }).isError, true);
	});

	test("national trend runs 1926–2025 and finds the 1975 peak of 105,449 t", () => {
		const data = run("japan_tea_production_stats", { view: "national_trend" });
		assert.equal(data.series[0].year, 1926);
		assert.equal(data.series.at(-1).year, 2025);
		assert.equal(data.series.length, 100);
		assert.deepEqual(data.peak_production, { year: 1975, aracha_t: 105449 });
		assert.deepEqual(data.peak_cultivated_area, { years: [1980, 1981, 1982, 1983], hectares: 61000 });
		const slice = run("japan_tea_production_stats", { view: "national_trend", from_year: 2015, to_year: 2025 });
		assert.equal(slice.series.length, 11);
		assert.equal(callTool("japan_tea_production_stats", { view: "national_trend", from_year: 2020, to_year: 2010 }).isError, true);
	});

	test("tencha: 2025 survey of 6,278 t versus 1,452 t in 2008, with the coverage caveat", () => {
		const data = run("japan_tea_production_stats", { view: "tencha" });
		assert.equal(data.tencha_survey_t[0].tencha_aracha_t, 1452);
		assert.equal(data.tencha_survey_t.at(-1).tencha_aracha_t, 6278);
		assert.equal(data.change_first_to_last_pct, 332);
		assert.equal(data.kyoto_first_harvest_price_jpy_per_kg.at(-1).tencha, 17124);
		assert.match(data.caveat, /coverage varies/);
		const kagoshima = data.by_prefecture_2024_vs_2025.find((row) => row.name === "Kagoshima");
		assert.deepEqual([kagoshima.previous, kagoshima.current, kagoshima.change], [2150, 2670, 520]);
	});

	test("first flush: Kagoshima passed Shizuoka in 2025 (8,440 vs 8,120 t) but not in MAFF's preliminary 2026", () => {
		const data = run("japan_tea_production_stats", { view: "first_flush" });
		assert.deepEqual(data.first_flush_aracha_t.slice(0, 2), [
			{ prefecture: "Kagoshima", first_flush_aracha_t: 8440 },
			{ prefecture: "Shizuoka", first_flush_aracha_t: 8120 },
		]);
		assert.equal(data.preliminary_2026.main_prefecture_total_t, 24100);
	});

	test("every response carries the MAFF source, licence and data URLs", () => {
		for (const view of ["overview", "ranking", "tencha", "first_flush", "national_trend", "kagoshima_vs_shizuoka"]) {
			const data = run("japan_tea_production_stats", { view });
			assert.match(data.source, /MAFF|農林水産省/);
			assert.match(data.source, /PDL1\.0/);
			assert.equal(data.csv_url, "https://www.prefecturestea.com/data/japanese-tea-production.csv");
			assert.equal(data.json_url, "https://www.prefecturestea.com/data/japanese-tea-production.json");
		}
	});

	test("rejects out-of-range years and unknown views", () => {
		assert.equal(callTool("japan_tea_production_stats", { view: "ranking", year: 1999 }).isError, true);
		assert.equal(callTool("japan_tea_production_stats", { view: "bogus" }).isError, true);
	});
});
