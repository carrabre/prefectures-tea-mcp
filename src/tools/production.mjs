import {
	buildCitation,
	firstFlush2026Preliminary,
	getAreaPeak,
	getCultivatedArea,
	getKagoshimaFirstFlushLeadYears,
	getKagoshimaLeadYears,
	getKeyFindings,
	getNationalAracha,
	getNationalCultivatedArea,
	getNationalPeak,
	getPrefectureRecord,
	getRanking,
	getRankingShares,
	kyotoFirstHarvestPrices,
	nationalLongRun,
	percentChange,
	prefectureYears,
	shareOfNational,
	teaProductionPrefectures,
	teaProductionSources,
	tencha2024,
	tenchaBenchmarks,
	tenchaComparison,
	tenchaShares,
	TEA_PRODUCTION_CSV_PATH,
	TEA_PRODUCTION_JSON_PATH,
	TEA_PRODUCTION_LATEST_YEAR,
	TEA_PRODUCTION_FIRST_PREFECTURE_YEAR,
	TEA_PRODUCTION_PATH,
	TEA_PRODUCTION_UPDATED,
} from "../vendor/production.mjs";
import { norm, requireNumber, ToolError, url } from "../util.mjs";

const VIEWS = ["overview", "ranking", "prefecture", "kagoshima_vs_shizuoka", "national_trend", "tencha", "first_flush"];
const LONG_RUN_FIRST = nationalLongRun[0].year;
const LONG_RUN_LAST = nationalLongRun.at(-1).year;
const fmt = (value) => (value === null || value === undefined ? "n/a" : value.toLocaleString("en-US"));

const PREFECTURE_ENTRIES = Object.entries(teaProductionPrefectures);

function resolvePrefecture(query) {
	const q = norm(query);
	const entry = PREFECTURE_ENTRIES.find(
		([key, value]) => key === q || norm(value.name) === q || value.nameJa === String(query).trim() || `${value.nameJa}県` === String(query).trim(),
	);
	if (!entry) {
		throw new ToolError(`Unknown prefecture ${JSON.stringify(query)}. Use an English name such as "Kagoshima", "Shizuoka", "Kyoto", "Mie" or Japanese such as 鹿児島.`);
	}
	return entry;
}

function requireYear(value, field, min, max) {
	const year = requireNumber(value, field, { min, max });
	if (!Number.isInteger(year)) throw new ToolError(`${field} must be a whole year.`);
	return year;
}

const overview = () => {
	const findings = getKeyFindings();
	return {
		data: {
			latest_year: TEA_PRODUCTION_LATEST_YEAR,
			national_aracha_t: getNationalAracha(TEA_PRODUCTION_LATEST_YEAR),
			top3_share: getRankingShares(TEA_PRODUCTION_LATEST_YEAR),
			key_findings: findings,
		},
		text: [`**Japan green tea production, ${TEA_PRODUCTION_FIRST_PREFECTURE_YEAR}–${TEA_PRODUCTION_LATEST_YEAR} (MAFF 作物統計)**`, ...findings.map((item) => `- **${item.title}.** ${item.body}`)].join("\n"),
	};
};

const ranking = (year) => {
	const rows = getRanking(year);
	if (!rows.length) throw new ToolError(`No prefecture ranking for ${year}. Prefecture data covers ${prefectureYears[0]}–${prefectureYears.at(-1)}.`);
	const national = getNationalAracha(year);
	const data = {
		year,
		national_aracha_t: national,
		prefectures: rows.map((row) => ({
			rank: row.rank,
			prefecture: row.name,
			aracha_t: row.aracha,
			first_flush_aracha_t: row.firstFlushAracha,
			plucked_area_ha: row.pluckedHa,
			share_of_national_pct: row.share,
		})),
	};
	return {
		data,
		text: [
			`**Aracha (crude tea) by prefecture, ${year}** (national estimate ${fmt(national)} t)`,
			...rows.slice(0, 10).map((row) => `${row.rank}. ${row.name}: ${fmt(row.aracha)} t (${row.share ?? "n/a"}% of Japan), first flush ${fmt(row.firstFlushAracha)} t, plucked ${fmt(row.pluckedHa)} ha`),
		].join("\n"),
	};
};

const prefectureSeries = (key, entry) => {
	const rows = prefectureYears
		.map((year) => {
			const record = getPrefectureRecord(year, key);
			if (!record) return null;
			return {
				year,
				aracha_t: record.aracha,
				first_flush_aracha_t: record.firstFlushAracha,
				plucked_area_ha: record.pluckedHa,
				cultivated_area_ha: getCultivatedArea(year, key),
				share_of_national_pct: shareOfNational(record.aracha, year),
			};
		})
		.filter(Boolean);
	if (!rows.length) throw new ToolError(`${entry.name} has no published rows in the prefecture series.`);
	const first = rows[0];
	const last = rows.at(-1);
	const change = percentChange(first.aracha_t, last.aracha_t);
	return {
		data: {
			prefecture: entry.name,
			prefecture_ja: entry.nameJa,
			series: rows,
			change_first_to_last_pct: change,
			guide_url: entry.guideSlug ? url(`/japanese-tea/${entry.guideSlug}`) : undefined,
		},
		text: [
			`**${entry.name} (${entry.nameJa}) aracha, ${first.year}–${last.year}** (${change >= 0 ? "+" : ""}${change}%)`,
			...rows.map((row) => `${row.year}: ${fmt(row.aracha_t)} t, ${row.share_of_national_pct ?? "n/a"}% of Japan, first flush ${fmt(row.first_flush_aracha_t)} t, plucked ${fmt(row.plucked_area_ha)} ha`),
		].join("\n"),
	};
};

const kagoshimaVsShizuoka = () => {
	const series = prefectureYears.map((year) => {
		const kagoshima = getPrefectureRecord(year, "kagoshima");
		const shizuoka = getPrefectureRecord(year, "shizuoka");
		return {
			year,
			kagoshima_aracha_t: kagoshima.aracha,
			shizuoka_aracha_t: shizuoka.aracha,
			kagoshima_minus_shizuoka_t: kagoshima.aracha - shizuoka.aracha,
			kagoshima_first_flush_t: kagoshima.firstFlushAracha,
			shizuoka_first_flush_t: shizuoka.firstFlushAracha,
			kagoshima_cultivated_ha: getCultivatedArea(year, "kagoshima"),
			shizuoka_cultivated_ha: getCultivatedArea(year, "shizuoka"),
		};
	});
	const latest = series.at(-1);
	const flushLead = getKagoshimaFirstFlushLeadYears();
	const leadYears = getKagoshimaLeadYears();
	const ff2026 = Object.fromEntries(firstFlush2026Preliminary.byPrefecture.map((row) => [row.prefecture, row.aracha]));
	const data = {
		series,
		years_kagoshima_ahead_annual: leadYears,
		years_kagoshima_ahead_first_flush: flushLead,
		first_flush_2026_preliminary_t: { kagoshima: ff2026.kagoshima, shizuoka: ff2026.shizuoka },
	};
	return {
		data,
		text: [
			`**Kagoshima vs Shizuoka aracha (t), ${series[0].year}–${latest.year}**`,
			...series.map((row) => `${row.year}: Kagoshima ${fmt(row.kagoshima_aracha_t)} vs Shizuoka ${fmt(row.shizuoka_aracha_t)} (${row.kagoshima_minus_shizuoka_t >= 0 ? "+" : ""}${fmt(row.kagoshima_minus_shizuoka_t)})`),
			`Kagoshima has led the annual total only in ${leadYears.join(" and ")}; first flush only in ${flushLead.join(", ") || "none"}. MAFF's preliminary 2026 first flush: Shizuoka ${fmt(ff2026.shizuoka)} t vs Kagoshima ${fmt(ff2026.kagoshima)} t.`,
		].join("\n"),
	};
};

const nationalTrend = (from, to) => {
	const rows = nationalLongRun.filter((row) => row.year >= from && row.year <= to).map((row) => ({ year: row.year, aracha_t: row.aracha, cultivated_area_ha: row.cultivatedHa }));
	if (!rows.length) throw new ToolError(`No national data between ${from} and ${to}.`);
	const peak = getNationalPeak();
	const areaPeak = getAreaPeak();
	const withAracha = rows.filter((row) => row.aracha_t !== null);
	const first = withAracha[0];
	const last = withAracha.at(-1);
	const data = {
		from,
		to,
		series: rows,
		peak_production: peak && { year: peak.year, aracha_t: peak.aracha },
		peak_cultivated_area: areaPeak && { years: areaPeak.years, hectares: areaPeak.hectares },
		change_pct: first && last && first.aracha_t ? percentChange(first.aracha_t, last.aracha_t) : null,
	};
	const sample = rows.filter((row) => row.year % 10 === 0 || row.year === from || row.year === to);
	return {
		data,
		text: [
			`**Japan national aracha and tea area, ${rows[0].year}–${rows.at(-1).year}**`,
			...sample.map((row) => `${row.year}: ${fmt(row.aracha_t)} t aracha, ${fmt(row.cultivated_area_ha)} ha`),
			peak ? `Production peaked at ${fmt(Math.round(peak.aracha))} t in ${peak.year}; the ${LONG_RUN_LAST} estimate is ${fmt(getNationalAracha(LONG_RUN_LAST))} t (${percentChange(peak.aracha, getNationalAracha(LONG_RUN_LAST))}%).` : undefined,
			areaPeak ? `Cultivated area peaked at ${fmt(areaPeak.hectares)} ha (${areaPeak.years[0]}–${areaPeak.years.at(-1)}); ${LONG_RUN_LAST}: ${fmt(getNationalCultivatedArea(LONG_RUN_LAST))} ha.` : undefined,
			`Full series: ${rows.length} years in structured output.`,
		]
			.filter(Boolean)
			.join("\n"),
	};
};

const tencha = () => {
	const comparison = tenchaComparison();
	const share = tenchaShares.survey;
	const first = tenchaBenchmarks[0];
	const last = tenchaBenchmarks.at(-1);
	const price = kyotoFirstHarvestPrices.at(-1);
	const prior = kyotoFirstHarvestPrices.at(-2);
	const data = {
		tencha_survey_t: tenchaBenchmarks.map(([year, tonnes]) => ({ year, tencha_aracha_t: tonnes })),
		change_first_to_last_pct: percentChange(first[1], last[1]),
		tencha_2025_share_of_surveyed_aracha_pct: Number(share.percent),
		by_prefecture_2024_vs_2025: comparison,
		leaders_2024: tencha2024.leaders.map(([key, tonnes]) => ({ prefecture: teaProductionPrefectures[key].name, tencha_t: tonnes })),
		kyoto_first_harvest_price_jpy_per_kg: kyotoFirstHarvestPrices.map((row) => ({ year: row.year, tencha: row.tencha, sencha: row.sencha })),
		caveat: "Tencha (the leaf that becomes matcha) is not broken out in MAFF's national crop tables. Figures are from the national tea producers' federation survey as reproduced by MAFF, Kyoto, Mie and Aichi; coverage varies by year, so treat the trend as indicative.",
	};
	return {
		data,
		text: [
			`**Tencha (matcha leaf) production boom: ${first[0]}–${last[0]}**`,
			`Surveyed tencha aracha rose from ${fmt(first[1])} t (${first[0]}) to ${fmt(last[1])} t (${last[0]}), +${data.change_first_to_last_pct}%, now ${share.percent}% of surveyed aracha.`,
			...comparison.map((row) => `- ${row.name}: ${fmt(row.previous)} → ${fmt(row.current)} t (${row.change >= 0 ? "+" : ""}${fmt(row.change)})`),
			`Kyoto first-harvest tencha averaged ¥${fmt(price.tencha)}/kg in ${price.year} vs ¥${fmt(prior.tencha)} in ${prior.year} (sencha ¥${fmt(price.sencha)}/kg).`,
			data.caveat,
		].join("\n"),
	};
};

const firstFlush = () => {
	const rows = getRanking(TEA_PRODUCTION_LATEST_YEAR)
		.filter((row) => row.firstFlushAracha !== null)
		.sort((a, b) => b.firstFlushAracha - a.firstFlushAracha);
	const prelim = firstFlush2026Preliminary;
	const data = {
		year: TEA_PRODUCTION_LATEST_YEAR,
		first_flush_aracha_t: rows.map((row) => ({ prefecture: row.name, first_flush_aracha_t: row.firstFlushAracha })),
		preliminary_2026: {
			main_prefecture_total_t: prelim.mainPrefectureTotal,
			by_prefecture: prelim.byPrefecture.map((row) => ({
				prefecture: teaProductionPrefectures[row.prefecture].name,
				aracha_t: row.aracha,
				plucked_ha: row.pluckedHa,
				fresh_leaf_kg_per_10a: row.freshKgPer10a,
				fresh_leaf_t: row.freshTonnes,
			})),
			note: "Preliminary MAFF release of 18 Aug 2026 (主産県 only).",
		},
	};
	return {
		data,
		text: [
			`**First flush (ichibancha) aracha, ${TEA_PRODUCTION_LATEST_YEAR} and preliminary 2026**`,
			...rows.slice(0, 5).map((row) => `${TEA_PRODUCTION_LATEST_YEAR} ${row.name}: ${fmt(row.firstFlushAracha)} t`),
			...data.preliminary_2026.by_prefecture.map((row) => `2026 (prelim.) ${row.prefecture}: ${fmt(row.aracha_t)} t from ${fmt(row.plucked_ha)} ha`),
			`2026 main-prefecture total: ${fmt(prelim.mainPrefectureTotal)} t.`,
		].join("\n"),
	};
};

export const productionTool = {
	name: "japan_tea_production_stats",
	title: "Japan tea production statistics (MAFF)",
	description:
		"Official Japanese green tea production statistics compiled from MAFF crop statistics (作物統計, e-Stat), Public Data License 1.0: aracha (crude tea) tonnes by prefecture 2015–2025, first-flush (ichibancha) output, plucked and cultivated area, national output and tea-field area back to 1926, the Kagoshima-overtakes-Shizuoka story (Kagoshima led in 2024 and 2025), the tencha/matcha production boom, and MAFF's preliminary 2026 first flush. Choose a view: overview, ranking, prefecture, kagoshima_vs_shizuoka, national_trend, tencha, first_flush.",
	inputSchema: {
		type: "object",
		properties: {
			view: { type: "string", enum: VIEWS, description: "What to return. Default overview (key findings)." },
			year: { type: "integer", minimum: prefectureYears[0], maximum: prefectureYears.at(-1), description: `For view=ranking: year ${prefectureYears[0]}–${prefectureYears.at(-1)}. Default ${TEA_PRODUCTION_LATEST_YEAR}.` },
			prefecture: { type: "string", description: 'For view=prefecture: English or Japanese prefecture name, e.g. "Kagoshima", "鹿児島", "Kyoto" (for Uji), "Shizuoka".' },
			from_year: { type: "integer", minimum: LONG_RUN_FIRST, maximum: LONG_RUN_LAST, description: `For view=national_trend: first year, ${LONG_RUN_FIRST}–${LONG_RUN_LAST}. Default ${LONG_RUN_FIRST}.` },
			to_year: { type: "integer", minimum: LONG_RUN_FIRST, maximum: LONG_RUN_LAST, description: `For view=national_trend: last year. Default ${LONG_RUN_LAST}.` },
		},
		required: [],
		additionalProperties: false,
	},
	annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
	handler(args) {
		const view = args.view ?? "overview";
		if (!VIEWS.includes(view)) throw new ToolError(`view must be one of ${VIEWS.join(", ")}.`);
		let result;
		if (view === "overview") result = overview();
		else if (view === "ranking") {
			const year = args.year === undefined ? TEA_PRODUCTION_LATEST_YEAR : requireYear(args.year, "year", prefectureYears[0], prefectureYears.at(-1));
			result = ranking(year);
		} else if (view === "prefecture") {
			if (typeof args.prefecture !== "string" || !args.prefecture.trim()) throw new ToolError("view=prefecture needs a prefecture name.");
			const [key, entry] = resolvePrefecture(args.prefecture);
			result = prefectureSeries(key, entry);
		} else if (view === "kagoshima_vs_shizuoka") result = kagoshimaVsShizuoka();
		else if (view === "national_trend") {
			const from = args.from_year === undefined ? LONG_RUN_FIRST : requireYear(args.from_year, "from_year", LONG_RUN_FIRST, LONG_RUN_LAST);
			const to = args.to_year === undefined ? LONG_RUN_LAST : requireYear(args.to_year, "to_year", LONG_RUN_FIRST, LONG_RUN_LAST);
			if (from > to) throw new ToolError("from_year must not be after to_year.");
			result = nationalTrend(from, to);
		} else if (view === "tencha") result = tencha();
		else result = firstFlush();

		const links = {
			dataset_url: url(TEA_PRODUCTION_PATH),
			csv_url: url(TEA_PRODUCTION_CSV_PATH),
			json_url: url(TEA_PRODUCTION_JSON_PATH),
		};
		const data = {
			view,
			...result.data,
			source: "Ministry of Agriculture, Forestry and Fisheries of Japan (農林水産省), 作物統計 via e-Stat, compiled by Prefectures Tea. Public Data License 1.0 (PDL1.0).",
			source_tables: teaProductionSources.slice(0, 3).map((item) => ({ label: item.label, url: item.url })),
			citation: buildCitation(),
			updated: TEA_PRODUCTION_UPDATED,
			...links,
		};
		return { text: `${result.text}\nSource: MAFF crop statistics, compiled by Prefectures Tea (updated ${TEA_PRODUCTION_UPDATED}). Data, CSV and JSON: ${links.dataset_url}`, data };
	},
};
