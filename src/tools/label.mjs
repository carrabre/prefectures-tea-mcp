import {
	blendExamples,
	findTeaBlend,
	labelGuideNames,
	readTeaPacket,
	searchTeaLabels,
	TEA_LABEL_CATEGORY_LABELS,
	teaAreaPrefectures,
	teaLabelTerms,
} from "../vendor/label-decoder.mjs";
import { getRanking } from "../vendor/production.mjs";
import { ToolError, url } from "../util.mjs";

const PAGE = "/japanese-tea-label-decoder";
const MAX_TEXT = 600;
const MAX_TERMS = 40;

const QUANTITY = /^[\d.,\s]+(?:kg|g|mg|ml|l|%|グラム|袋|本|個)?$|^\d+(?:\.\d+)?(?:kg|g|mg|ml|l)$/i;
const isLatin = (value) => /^[\u0000-ɏḀ-ỿ\s'’.-]+$/.test(value);

/** Same folding as the site's decoder: NFKC, lower case, katakana to hiragana, no spaces or punctuation. */
function key(value) {
	const folded = value
		.normalize("NFKC")
		.toLowerCase()
		.replace(/[ァ-ヶ]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0x60))
		.replace(/[\s'’・.-]/g, "");
	return isLatin(value) ? folded.normalize("NFD").replace(/\p{M}/gu, "") : folded;
}

const asTerm = (term) => ({
	id: term.id,
	kanji: term.kanji,
	kana: term.kana,
	romaji: term.romaji,
	english: term.english,
	category: term.category,
	category_label: TEA_LABEL_CATEGORY_LABELS[term.category] ?? term.category,
	meaning: term.meaning,
	buying_tip: term.buyingTip,
	guide_url: term.guideHref?.startsWith("/") ? url(term.guideHref) : undefined,
});

// Prefix forms of steaming depth that the glossary lists only as the full "…茶" name.
const SUPPLEMENT = [
	["深蒸し", "fukamushi-cha"],
	["浅蒸し", "asamushi-cha"],
	["中蒸し", "chumushi-cha"],
	["ふかむし", "fukamushi-cha"],
	["あさむし", "asamushi-cha"],
	["ちゅうむし", "chumushi-cha"],
];

const prefectureSuffix = (kanji) =>
	kanji === "北海道" ? "" : kanji === "東京" ? "都" : kanji === "京都" || kanji === "大阪" ? "府" : "県";

function prefectureTerm(name, kanji) {
	const rank = getRanking(2025).find((row) => row.name === name);
	const production = rank
		? ` In MAFF's 2025 crop statistics ${name} produced ${rank.aracha.toLocaleString("en-US")} t of aracha (rank ${rank.rank}, ${rank.share}% of Japan).`
		: "";
	return {
		id: `prefecture-${name.toLowerCase()}`,
		kanji: `${kanji}${prefectureSuffix(kanji)}`,
		kana: undefined,
		romaji: name,
		english: name === "Hokkaido" ? "Hokkaido" : name === "Tokyo" ? "Tokyo Metropolis" : `${name} Prefecture`,
		category: "origin-quality",
		category_label: TEA_LABEL_CATEGORY_LABELS["origin-quality"],
		meaning: `Prefecture of origin: ${name}. 産 after a place name means "produced in".${production}`,
		buying_tip:
			"A prefecture name only says where the leaf was grown. Look for a regional brand such as 宇治茶 or 鹿児島茶 and the 原料原産地名 line for the leaf's origin.",
		guide_url: url("/data/japanese-tea-production"),
	};
}

const UJI = {
	id: "place-uji",
	kanji: "宇治",
	kana: "うじ",
	romaji: "Uji",
	english: "Uji (Kyoto Prefecture)",
	category: "origin-quality",
	category_label: TEA_LABEL_CATEGORY_LABELS["origin-quality"],
	meaning:
		"Uji is the historic tea district south of Kyoto, known for gyokuro, tencha and matcha. 宇治茶 is the protected regional brand.",
	buying_tip: "Look for 宇治茶 on the pack; a bare place name is not the regional collective brand.",
	guide_url: url("/tea/matcha"),
};

function buildIndex() {
	const entries = new Map();
	const add = (name, value) => {
		const normalized = key(name);
		if (normalized.length < 2 || entries.has(normalized)) return;
		entries.set(normalized, value);
	};
	const byId = new Map(teaLabelTerms.map((term) => [term.id, term]));
	for (const term of [...teaLabelTerms, ...labelGuideNames]) {
		const value = asTerm(term);
		const names = [term.kanji, term.kana, ...(term.aliases ?? [])];
		if (term.romaji.length >= 4) names.push(term.romaji);
		for (const name of names) add(name, value);
	}
	for (const [name, id] of SUPPLEMENT) add(name, asTerm(byId.get(id)));
	for (const [name, kanji] of teaAreaPrefectures) {
		const value = prefectureTerm(name, kanji);
		const suffix = prefectureSuffix(kanji);
		for (const form of [`${kanji}${suffix}産`, `${kanji}${suffix}`, kanji]) add(form, value);
		if (name.length >= 4) add(name, value);
	}
	add("宇治", UJI);
	add("uji", UJI);
	return entries;
}

const index = buildIndex();
const maxNameLength = Math.max(...[...index.keys()].map((name) => name.length));
const blendTermsById = new Map(teaLabelTerms.map((term) => [term.id, term]));

function segmentCjk(token) {
	const found = [];
	const rest = [];
	let position = 0;
	while (position < token.length) {
		const limit = Math.min(maxNameLength, token.length - position);
		const length = Array.from({ length: limit }, (_, offset) => limit - offset).find((size) =>
			index.has(token.slice(position, position + size)),
		);
		if (length) {
			found.push(index.get(token.slice(position, position + length)));
			position += length;
		} else {
			rest.push(token[position]);
			position += 1;
		}
	}
	return { found, rest: rest.join("") };
}

function segmentLatin(words) {
	const found = [];
	const rest = [];
	let position = 0;
	while (position < words.length) {
		const limit = Math.min(5, words.length - position);
		const length = Array.from({ length: limit }, (_, offset) => limit - offset).find((size) =>
			index.has(key(words.slice(position, position + size).join(" "))),
		);
		if (length) {
			found.push(index.get(key(words.slice(position, position + length).join(" "))));
			position += length;
		} else {
			if (!QUANTITY.test(words[position])) rest.push(words[position]);
			position += 1;
		}
	}
	return { found, rest: rest.join(" ") };
}

export function decodeLabel(text) {
	const lines = text
		.normalize("NFKC")
		.split(/\r?\n/)
		.map((line) => line.trim())
		.filter(Boolean);
	const terms = [];
	const facts = [];
	const unknown = [];
	const addTerm = (term) => {
		if (term && !terms.some((item) => item.id === term.id)) terms.push(term);
	};

	for (const line of lines) {
		const packet = readTeaPacket(line);
		if (packet) facts.push({ line, text: packet.text });
		const blend = findTeaBlend(line);
		if (blend) {
			for (const id of [blend.added, blend.base]) {
				const term = blendTermsById.get(id);
				if (term) addTerm(asTerm(term));
			}
			facts.push({ line, text: `${blend.label} (${blend.reading}): ${blend.explanation}` });
			continue;
		}
		const tokens = line.split(/[\s、,，。/／|:：;；()（）「」『』【】\[\]]+/).filter(Boolean);
		const latin = tokens.filter((token) => isLatin(token));
		const cjk = tokens.filter((token) => !isLatin(token));
		for (const token of cjk) {
			const { found, rest } = segmentCjk(key(token));
			for (const term of found) addTerm(term);
			if (rest && !found.length && !QUANTITY.test(token) && !packet) unknown.push(token);
		}
		if (latin.length) {
			const { found, rest } = segmentLatin(latin);
			for (const term of found) addTerm(term);
			if (rest && !found.length && !QUANTITY.test(rest) && !packet) unknown.push(rest);
		}
	}

	if (!terms.length && !facts.length && lines.length) {
		// Fall back to the glossary search for free-form questions such as "first flush".
		const related = searchTeaLabels(lines.join(" ")).slice(0, 5);
		for (const term of related) addTerm(asTerm(term));
	}
	return { terms: terms.slice(0, MAX_TERMS), facts, unknown: [...new Set(unknown)].slice(0, 10) };
}

export const labelTool = {
	name: "decode_japanese_tea_label",
	title: "Decode Japanese tea packet labels",
	description:
		"Translate Japanese tea packaging text (kanji, hiragana, katakana) into plain English. Understands harvest terms (一番茶 ichibancha first flush, 新茶 shincha), tea styles (煎茶 sencha, 玉露 gyokuro, 抹茶 matcha, 玄米茶 genmaicha, 焙じ茶/ほうじ茶 hojicha, 番茶, 茎茶, かぶせ茶), steaming (深蒸し fukamushi, 浅蒸し asamushi), regions (宇治茶 Uji, 静岡茶 Shizuoka, 鹿児島茶 Kagoshima, 八女茶 Yame, 知覧茶 Chiran…), prefectures, cultivars (やぶきた, さえみどり), seals (有機JAS), and back-of-pack lines such as 賞味期限 dates (including Reiwa era years), 原材料名 ingredient lists, 内容量 net weights and 100ml当たり caffeine. Each decoded term has kana, romaji, meaning and a buying tip.",
	inputSchema: {
		type: "object",
		properties: {
			text: {
				type: "string",
				minLength: 1,
				maxLength: MAX_TEXT,
				description:
					'Text copied from the packet, e.g. "深蒸し煎茶 一番茶 鹿児島県産", "賞味期限 令和9年3月", "原材料名：緑茶（静岡県産）" or a romaji/English term such as "ichibancha". Multiple lines and words are fine.',
			},
		},
		required: ["text"],
		additionalProperties: false,
	},
	annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
	handler(args) {
		if (typeof args.text !== "string" || !args.text.trim()) throw new ToolError("text must be a non-empty string.");
		if (args.text.length > MAX_TEXT) throw new ToolError(`text must be at most ${MAX_TEXT} characters.`);
		const { terms, facts, unknown } = decodeLabel(args.text);
		const link = url(`${PAGE}?q=${encodeURIComponent(args.text.trim().split(/\r?\n/)[0])}#label-results`);
		const data = {
			input: args.text,
			recognized_terms: terms,
			packet_facts: facts,
			unrecognized: unknown,
			summary: terms.map((term) => `${term.kanji}${term.romaji ? ` (${term.romaji})` : ""}: ${term.english}`),
			glossary_size: teaLabelTerms.length,
			decoder_url: link,
			blends_note: blendExamples.length ? `${blendExamples.length} blend names such as 抹茶入り玄米茶 are also recognised.` : undefined,
		};
		const lines = [];
		if (terms.length) {
			lines.push("**Decoded terms**");
			for (const term of terms) {
				const reading = [term.kana, term.romaji].filter(Boolean).join(" · ");
				lines.push(`- **${term.kanji}**${reading ? ` (${reading})` : ""}: ${term.english}. ${term.meaning} Tip: ${term.buying_tip}`);
			}
		}
		if (facts.length) {
			lines.push("**Packet lines**", ...facts.map((fact) => `- ${fact.line}: ${fact.text}`));
		}
		if (unknown.length) lines.push(`Not recognised: ${unknown.join(", ")}`);
		if (!terms.length && !facts.length) lines.push("No glossary match. Try a single packet term such as 深蒸し茶 or 一番茶.");
		lines.push(`Full decoder and glossary (${teaLabelTerms.length} terms): ${link}`);
		return { text: lines.join("\n"), data };
	},
};
