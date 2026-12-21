// Generated snapshot of the open data and calculators behind https://www.prefecturestea.com (2026-12-20).
// Data: MAFF (農林水産省), MEXT (文部科学省), EFSA, USDA FoodData Central and the cited studies. Do not edit by hand.
// lib/brew-units.mjs
function cToF(c) {
  return Math.round(c * 9 / 5 + 32);
}
function mlToOz(ml) {
  return Math.round(ml / 29.5735 * 10) / 10;
}
// lib/matcha-powder.mjs
var gramsPerTeaspoon = 2;
var matchaCaffeinePerGram = 32;
var usucha = {
  defaultVolumeMl: 70,
  minVolumeMl: 40,
  maxVolumeMl: 150,
  baseGramsPerDefault: 2,
  minGrams: 1,
  whiskingSeconds: 20
};
var koicha = {
  defaultVolumeMl: 35,
  minVolumeMl: 25,
  maxVolumeMl: 60,
  baseGramsPerDefault: 4,
  minGrams: 3,
  whiskingSeconds: 45
};
function powderGrams(recipe, volumeMl, strength = 1) {
  const volume = Math.max(recipe.minVolumeMl, Math.min(recipe.maxVolumeMl, volumeMl));
  const grams = recipe.baseGramsPerDefault / recipe.defaultVolumeMl * volume * strength;
  return Math.max(recipe.minGrams, Math.round(grams * 10) / 10);
}
function powderTeaspoons(grams) {
  return Math.max(0.25, Math.round(grams / gramsPerTeaspoon * 4) / 4);
}
var ticksPerGram = 20;
var caffeineDoseStep = 1 / ticksPerGram;

// lib/brew-calculator.ts
var genmaicha = {
  slug: "genmaicha",
  name: "Genmaicha (green tea with toasted rice)",
  shortName: "Genmaicha",
  tagline: "Savory, popcorn-like warmth with crisp green tea.",
  gramsPer100ml: 2.5,
  gramsPerTeaspoon: 3,
  tempMinC: 85,
  tempMaxC: 90,
  temp2MinC: 90,
  temp2MaxC: 95,
  temp3MinC: 95,
  temp3MaxC: 100,
  steep1Sec: 45,
  steep2Sec: 20,
  steep3Sec: 45,
  steep1Label: "30–60 sec",
  steep2Label: "15–30 sec (90–95°C)",
  steep3Label: "45–60 sec (95–100°C)",
  minVolumeMl: 50,
  maxVolumeMl: 1000,
  defaultVolumeMl: 200,
  caffeineNote: "About 10 mg per 100 ml (MAFF reference)",
  tip: "Shake the pouch gently before scooping so you get an even mix of green leaf and toasted rice.",
  typeSlug: "genmaicha",
  howToSlug: "how-to-brew-genmaicha"
};
var brewTeaProfiles = [
  {
    slug: "sencha",
    name: "Sencha (regular steamed)",
    shortName: "Sencha",
    tagline: "Japan's everyday green tea — grassy, fresh and gently crisp.",
    gramsPer100ml: 2.5,
    gramsPerTeaspoon: 2.5,
    tempMinC: 70,
    tempMaxC: 80,
    temp2MinC: 75,
    temp2MaxC: 85,
    temp3MinC: 80,
    temp3MaxC: 90,
    steep1Sec: 60,
    steep2Sec: 20,
    steep3Sec: 45,
    steep1Label: "60 sec",
    steep2Label: "15–25 sec (75–85°C)",
    steep3Label: "45–60 sec (80–90°C)",
    minVolumeMl: 50,
    maxVolumeMl: 1000,
    defaultVolumeMl: 200,
    caffeineNote: "About 20 mg per 100 ml (MAFF reference)",
    tip: "Pour out every last drop between infusions so the leaves do not keep steeping and turn bitter.",
    typeSlug: "sencha",
    howToSlug: "how-to-brew-sencha",
    productSlug: "sencha-miyazaki"
  },
  {
    slug: "shincha",
    name: "Shincha (spring first flush)",
    shortName: "Shincha",
    tagline: "First spring leaves, picked from late March to mid-May depending on the region.",
    gramsPer100ml: 2.8,
    gramsPerTeaspoon: 2.5,
    tempMinC: 68,
    tempMaxC: 72,
    temp2MinC: 75,
    temp2MaxC: 80,
    temp3MinC: 80,
    temp3MaxC: 85,
    steep1Sec: 50,
    steep2Sec: 20,
    steep3Sec: 40,
    steep1Label: "50 sec",
    steep2Label: "20 sec (75–80°C)",
    steep3Label: "40 sec (80–85°C)",
    minVolumeMl: 50,
    maxVolumeMl: 1000,
    defaultVolumeMl: 180,
    caffeineNote: "Moderate with high spring L-theanine sweetness",
    tip: "Fresh shincha carries higher moisture and volatile aromatics; use slightly cooler 70°C water to highlight its tender sweetness.",
    typeSlug: "sencha"
  },
  {
    slug: "fukamushi-sencha",
    name: "Deep-steamed sencha (fukamushi)",
    shortName: "Fukamushi Sencha",
    tagline: "Steamed 2–3x longer for a rich, sweet, deep-green cup.",
    gramsPer100ml: 2.5,
    gramsPerTeaspoon: 2.8,
    tempMinC: 70,
    tempMaxC: 80,
    temp2MinC: 75,
    temp2MaxC: 85,
    temp3MinC: 80,
    temp3MaxC: 90,
    steep1Sec: 40,
    steep2Sec: 15,
    steep3Sec: 30,
    steep1Label: "30–45 sec",
    steep2Label: "10–20 sec (75–85°C)",
    steep3Label: "30–45 sec (80–90°C)",
    minVolumeMl: 50,
    maxVolumeMl: 1000,
    defaultVolumeMl: 200,
    caffeineNote: "Moderate",
    tip: "Because the leaves are finer, fukamushi extracts quickly — use a fine-mesh kyusu or infuser and keep the first steep short.",
    typeSlug: "fukamushi-sencha",
    howToSlug: "how-to-brew-sencha",
    productSlug: "sencha-fukuoaka"
  },
  {
    slug: "gyokuro",
    name: "Gyokuro (shade-grown)",
    shortName: "Gyokuro",
    tagline: "Shaded ~3 weeks before harvest for dense, brothy umami.",
    gramsPer100ml: 4,
    gramsPerTeaspoon: 2.5,
    tempMinC: 50,
    tempMaxC: 60,
    temp2MinC: 60,
    temp2MaxC: 70,
    temp3MinC: 70,
    temp3MaxC: 80,
    steep1Sec: 120,
    steep2Sec: 30,
    steep3Sec: 20,
    steep1Label: "2 min (1.5–3 min)",
    steep2Label: "30 sec (60–70°C)",
    steep3Label: "20–30 sec (70–80°C)",
    minVolumeMl: 50,
    maxVolumeMl: 300,
    defaultVolumeMl: 100,
    caffeineNote: "About 96 mg per 60 ml using 10 g of leaves (MAFF reference)",
    tip: "Use a small vessel and cool water. Cooler water pulls sweet amino acids (L-theanine) instead of bitter catechins.",
    typeSlug: "gyokuro",
    howToSlug: "how-to-brew-gyokuro"
  },
  {
    slug: "kabusecha",
    name: "Kabusecha (partially shaded)",
    shortName: "Kabusecha",
    tagline: "Shaded ~1 week — mellow sweetness between sencha and gyokuro.",
    gramsPer100ml: 2.5,
    gramsPerTeaspoon: 2.5,
    tempMinC: 60,
    tempMaxC: 70,
    temp2MinC: 70,
    temp2MaxC: 80,
    temp3MinC: 80,
    temp3MaxC: 85,
    steep1Sec: 90,
    steep2Sec: 30,
    steep3Sec: 45,
    steep1Label: "1–2 min",
    steep2Label: "25–35 sec (70–80°C)",
    steep3Label: "45–60 sec (80–85°C)",
    minVolumeMl: 50,
    maxVolumeMl: 1000,
    defaultVolumeMl: 180,
    caffeineNote: "Medium–high (between sencha and gyokuro)",
    tip: "Treat kabusecha slightly cooler than sencha to highlight its creamy, sweet finish.",
    typeSlug: "kabusecha"
  },
  {
    slug: "matcha",
    name: "Matcha (usucha, thin tea)",
    shortName: "Matcha",
    tagline: "Stone-ground shaded tencha whisked directly into water.",
    gramsPer100ml: 2.9,
    gramsPerTeaspoon,
    tempMinC: 75,
    tempMaxC: 80,
    temp2MinC: 75,
    temp2MaxC: 80,
    temp3MinC: 75,
    temp3MaxC: 80,
    steep1Sec: usucha.whiskingSeconds,
    steep2Sec: 0,
    steep3Sec: 0,
    steep1Label: "Whisk 15–20 sec (do not steep)",
    steep2Label: "Single preparation (whole leaf consumed)",
    steep3Label: "—",
    minVolumeMl: usucha.minVolumeMl,
    maxVolumeMl: usucha.maxVolumeMl,
    defaultVolumeMl: usucha.defaultVolumeMl,
    caffeineNote: "About 64 mg per 2 g of powder (MEXT reference)",
    tip: "Sift the matcha before whisking in a brisk W or M motion until a fine jade foam covers the surface.",
    typeSlug: "matcha",
    howToSlug: "how-to-make-matcha"
  },
  {
    slug: "koicha",
    name: "Koicha (thick ceremonial matcha)",
    shortName: "Koicha",
    tagline: "Double-dose ceremonial tencha kneaded slowly into a glossy espresso-like pour.",
    gramsPer100ml: 11.4,
    gramsPerTeaspoon,
    tempMinC: 76,
    tempMaxC: 80,
    temp2MinC: 76,
    temp2MaxC: 80,
    temp3MinC: 76,
    temp3MaxC: 80,
    steep1Sec: koicha.whiskingSeconds,
    steep2Sec: 0,
    steep3Sec: 0,
    steep1Label: "Knead slowly 45 sec (4 g / 35 ml)",
    steep2Label: "Single preparation (whole leaf consumed)",
    steep3Label: "—",
    minVolumeMl: koicha.minVolumeMl,
    maxVolumeMl: koicha.maxVolumeMl,
    defaultVolumeMl: koicha.defaultVolumeMl,
    caffeineNote: "About 128 mg per 4 g of powder (MEXT reference)",
    tip: "Sift the powder first. Knead gently until smooth and glossy, keeping the whisk below the surface to avoid foam.",
    typeSlug: "matcha",
    howToSlug: "how-to-make-matcha"
  },
  {
    slug: "kamairicha",
    name: "Kamairicha (pan-fired green tea)",
    shortName: "Kamairicha",
    tagline: "Pan-fired in an iron kettle instead of steamed — nutty, clean and floral.",
    gramsPer100ml: 2.5,
    gramsPerTeaspoon: 2.5,
    tempMinC: 83,
    tempMaxC: 87,
    temp2MinC: 88,
    temp2MaxC: 92,
    temp3MinC: 92,
    temp3MaxC: 96,
    steep1Sec: 75,
    steep2Sec: 30,
    steep3Sec: 60,
    steep1Label: "75 sec",
    steep2Label: "30 sec (88–92°C)",
    steep3Label: "60 sec (92–96°C)",
    minVolumeMl: 50,
    maxVolumeMl: 1000,
    defaultVolumeMl: 180,
    caffeineNote: "Contains caffeine. Amount varies with the brew.",
    tip: "Higher water temperature unlocks kamaka (pan-fired aroma) without harshness because pan-firing tames grassiness.",
    typeSlug: "kamairicha"
  },
  {
    slug: "tamaryokucha",
    name: "Tamaryokucha (curled green tea)",
    shortName: "Tamaryokucha",
    tagline: "Kyushu comma-curled leaves with round body and low astringency.",
    gramsPer100ml: 2.5,
    gramsPerTeaspoon: 2.5,
    tempMinC: 72,
    tempMaxC: 78,
    temp2MinC: 78,
    temp2MaxC: 85,
    temp3MinC: 85,
    temp3MaxC: 90,
    steep1Sec: 60,
    steep2Sec: 25,
    steep3Sec: 45,
    steep1Label: "60 sec",
    steep2Label: "25 sec (78–85°C)",
    steep3Label: "45 sec (85–90°C)",
    minVolumeMl: 50,
    maxVolumeMl: 1000,
    defaultVolumeMl: 180,
    caffeineNote: "Moderate",
    tip: "Curled leaves take a moment to unfurl; give them space in your kyusu for a smooth, rounded cup.",
    typeSlug: "tamaryokucha"
  },
  {
    slug: "konacha",
    name: "Konacha (sushi-shop leaf fragment tea)",
    shortName: "Konacha",
    tagline: "Fine leaf fragments sieved from sencha/gyokuro — fast, vibrant and brisk.",
    gramsPer100ml: 3,
    gramsPerTeaspoon: 3,
    tempMinC: 78,
    tempMaxC: 82,
    temp2MinC: 82,
    temp2MaxC: 88,
    temp3MinC: 85,
    temp3MaxC: 90,
    steep1Sec: 25,
    steep2Sec: 15,
    steep3Sec: 0,
    steep1Label: "20–30 sec",
    steep2Label: "15 sec (82–88°C)",
    steep3Label: "Best across 2 quick infusions",
    minVolumeMl: 50,
    maxVolumeMl: 600,
    defaultVolumeMl: 150,
    caffeineNote: "Contains caffeine. Amount varies with the brew.",
    tip: "Use a very fine stainless or ceramic mesh strainer and pour immediately after 20–25 seconds.",
    typeSlug: "konacha"
  },
  {
    slug: "hojicha",
    name: "Hojicha (roasted green tea)",
    shortName: "Hojicha",
    tagline: "Roasted over high heat — toasty, nutty and low in bitterness.",
    gramsPer100ml: 2,
    gramsPerTeaspoon: 1.5,
    tempMinC: 90,
    tempMaxC: 95,
    temp2MinC: 95,
    temp2MaxC: 100,
    temp3MinC: 95,
    temp3MaxC: 100,
    steep1Sec: 30,
    steep2Sec: 20,
    steep3Sec: 40,
    steep1Label: "15–30 sec",
    steep2Label: "15–25 sec (95–100°C)",
    steep3Label: "30–45 sec (95–100°C)",
    minVolumeMl: 50,
    maxVolumeMl: 1000,
    defaultVolumeMl: 250,
    caffeineNote: "About 20 mg per 100 ml (MAFF reference)",
    tip: "Roasted leaves are light and voluminous, so measure generously by spoon if you do not have a scale.",
    typeSlug: "hojicha",
    howToSlug: "how-to-brew-hojicha",
    productSlug: "mint-hojicha"
  },
  genmaicha,
  {
    ...genmaicha,
    slug: "matcha-iri-genmaicha",
    name: "Genmaicha with matcha (抹茶入り玄米茶)",
    shortName: "Matcha-iri genmaicha",
    tagline: "Toasted rice and green tea with a coating of matcha.",
    gramsPer100ml: 10 / 3,
    defaultVolumeMl: 150,
    tempMinC: 80,
    tempMaxC: 80,
    steep1Sec: 30,
    steep1Label: "30 sec",
    caffeineNote: "Caffeine varies with the amount of added matcha.",
    tip: "Weigh the whole blend. Harukiya uses 10 g per 300 ml for the first pour. For later pours, try the plain genmaicha timings. Follow your packet if it differs."
  },
  {
    slug: "bancha",
    name: "Bancha (everyday late-harvest tea)",
    shortName: "Bancha",
    tagline: "Coarser summer/autumn leaves — mild, woody and comforting after meals.",
    gramsPer100ml: 2.5,
    gramsPerTeaspoon: 2,
    tempMinC: 90,
    tempMaxC: 95,
    temp2MinC: 95,
    temp2MaxC: 100,
    temp3MinC: 95,
    temp3MaxC: 100,
    steep1Sec: 45,
    steep2Sec: 30,
    steep3Sec: 45,
    steep1Label: "45 sec",
    steep2Label: "30 sec (95–100°C)",
    steep3Label: "45 sec (95–100°C)",
    minVolumeMl: 50,
    maxVolumeMl: 1000,
    defaultVolumeMl: 240,
    caffeineNote: "About 10 mg per 100 ml (MEXT reference)",
    tip: "Mature leaves tolerate hot water well and pair effortlessly with savory food or afternoon snacks."
  },
  {
    slug: "kukicha",
    name: "Kukicha (stem tea)",
    shortName: "Kukicha",
    tagline: "Made from tea stems and twigs — light, crisp and naturally sweet.",
    gramsPer100ml: 2.5,
    gramsPerTeaspoon: 2.5,
    tempMinC: 75,
    tempMaxC: 80,
    temp2MinC: 80,
    temp2MaxC: 85,
    temp3MinC: 85,
    temp3MaxC: 90,
    steep1Sec: 45,
    steep2Sec: 20,
    steep3Sec: 45,
    steep1Label: "30–60 sec",
    steep2Label: "15–30 sec (80–85°C)",
    steep3Label: "45 sec (85–90°C)",
    minVolumeMl: 50,
    maxVolumeMl: 1000,
    defaultVolumeMl: 200,
    caffeineNote: "Generally lower than sencha",
    tip: "Green kukicha prefers 75–80°C; if you have roasted kukicha (kuki-hojicha), use near-boiling water.",
    typeSlug: "kukicha"
  },
  {
    slug: "japanese-black-tea",
    name: "Japanese black tea (wakocha)",
    shortName: "Wakocha (Black Tea)",
    tagline: "Fully oxidized Japanese cultivars — mild, honeyed and smooth.",
    gramsPer100ml: 1.7,
    gramsPerTeaspoon: 2,
    tempMinC: 95,
    tempMaxC: 100,
    temp2MinC: 95,
    temp2MaxC: 100,
    temp3MinC: 95,
    temp3MaxC: 100,
    steep1Sec: 150,
    steep2Sec: 180,
    steep3Sec: 240,
    steep1Label: "2–3 min",
    steep2Label: "3 min (95–100°C)",
    steep3Label: "4 min (95–100°C)",
    minVolumeMl: 50,
    maxVolumeMl: 1000,
    defaultVolumeMl: 240,
    caffeineNote: "About 30 mg per 100 ml (MAFF black tea reference)",
    tip: "Wakocha is naturally softer and less astringent than Assam or Ceylon, so try it plain before adding milk or sugar.",
    typeSlug: "japanese-black-tea",
    howToSlug: "how-to-brew-japanese-black-tea",
    productSlug: "black-tea-nara"
  },
  {
    slug: "japanese-white-tea",
    name: "Japanese white tea",
    shortName: "Japanese White Tea",
    tagline: "Rare, minimally processed young leaves — floral, delicate and sweet.",
    gramsPer100ml: 1.8,
    gramsPerTeaspoon: 1.5,
    tempMinC: 78,
    tempMaxC: 85,
    temp2MinC: 85,
    temp2MaxC: 90,
    temp3MinC: 90,
    temp3MaxC: 95,
    steep1Sec: 150,
    steep2Sec: 120,
    steep3Sec: 180,
    steep1Label: "2–3 min",
    steep2Label: "2 min (85–90°C)",
    steep3Label: "3 min (90–95°C)",
    minVolumeMl: 50,
    maxVolumeMl: 1000,
    defaultVolumeMl: 240,
    caffeineNote: "Contains caffeine. Amount varies with the brew.",
    tip: "Give whole white-tea leaves room to unfurl in a glass infuser or wide teapot.",
    typeSlug: "japanese-white-tea",
    productSlug: "white-tea-gosake"
  },
  {
    slug: "koridashi",
    name: "Koridashi (ice-melt brew)",
    shortName: "Koridashi (Ice Brew)",
    tagline: "Melt ice over gyokuro or sencha in the fridge for a few concentrated sips.",
    gramsPer100ml: 10,
    gramsPerTeaspoon: 2.5,
    tempMinC: 0,
    tempMaxC: 4,
    temp2MinC: 50,
    temp2MaxC: 60,
    temp3MinC: 75,
    temp3MaxC: 80,
    steep1Sec: 4 * 3600,
    steep2Sec: 60,
    steep3Sec: 45,
    steep1Label: "Check at 4 hr (refrigerate until melted)",
    steep2Label: "60 sec warm steep (50–60°C)",
    steep3Label: "45 sec hot steep (75–80°C)",
    minVolumeMl: 60,
    maxVolumeMl: 400,
    defaultVolumeMl: 80,
    caffeineNote: "Contains caffeine. Amount varies with leaf and melt time.",
    tip: "For the first infusion, weigh 1 g of ice per ml selected. Cover and refrigerate. Check at four hours and strain once the ice melts. Use water for later infusions.",
    typeSlug: "gyokuro",
    howToSlug: "how-to-make-koridashi-ice-brewed-tea"
  },
  {
    slug: "cold-brew",
    name: "Cold brew Japanese green tea (mizudashi)",
    shortName: "Cold Brew (Mizudashi)",
    tagline: "Steeped in cold water in the fridge — sweet, crisp and almost zero bitterness.",
    gramsPer100ml: 1,
    gramsPerTeaspoon: 2.5,
    tempMinC: 4,
    tempMaxC: 4,
    temp2MinC: 4,
    temp2MaxC: 4,
    temp3MinC: 4,
    temp3MaxC: 4,
    steep1Sec: 4 * 3600,
    steep2Sec: 0,
    steep3Sec: 0,
    steep1Label: "Taste after 4 hours in the fridge",
    steep2Label: "—",
    steep3Label: "—",
    minVolumeMl: 250,
    maxVolumeMl: 1500,
    defaultVolumeMl: 750,
    caffeineNote: "Varies with leaf quantity, temperature and time",
    tip: "Fukamushi sencha and regular sencha excel as mizudashi. Stir gently once before pouring.",
    howToSlug: "how-to-cold-brew-green-tea",
    productSlug: "sencha-fukuoaka"
  }
];
var looseLeafCups = [8, 12, 16].map((oz) => ({
  oz,
  ml: Math.round(oz * 29.5735 / 5) * 5
}));
var looseLeafPots = [250, 500, 1000].map((ml) => ({ ml }));
var everydayTeas = brewTeaProfiles.filter(({ slug }) => ["sencha", "hojicha", "genmaicha", "japanese-black-tea"].includes(slug));
function sharedPotOptions(profile) {
  if (["matcha", "koicha", "koridashi", "cold-brew"].includes(profile.slug))
    return [];
  const perPersonMl = profile.slug === "gyokuro" ? 50 : 100;
  return [2, 3, 4].map((people) => ({ people, perPersonMl, ml: people * perPersonMl })).filter(({ ml }) => ml >= profile.minVolumeMl && ml <= profile.maxVolumeMl);
}
var vesselPresets = [
  { label: "Koicha bowl", ml: 35 },
  { label: "Matcha bowl", ml: 70 },
  { label: "Small kyusu", ml: 150 },
  { label: "Standard kyusu", ml: 200 },
  { label: "Mug / Glass infuser", ml: 250 },
  { label: "Large mug", ml: 350 },
  { label: "Cold brew carafe", ml: 750 }
];
function brewAbout(tea) {
  if (tea.slug === "shincha")
    return "/learn/what-is-shincha";
  if (tea.slug === "koicha")
    return "/learn/koicha-vs-usucha";
  if (tea.slug === "bancha")
    return "/learn/what-is-bancha";
  if (tea.slug === "koridashi" || tea.slug === "matcha-iri-genmaicha" || !tea.typeSlug)
    return;
  return `/tea/${tea.typeSlug}`;
}
function brewGuideLinks(tea) {
  if (tea.slug === "shincha")
    return { about: brewAbout(tea), method: "/learn/what-is-shincha#brew-shincha" };
  const method = tea.slug === "matcha-iri-genmaicha" ? "/how-to/how-to-brew-genmaicha#infusion-matcha-iri-genmaicha" : tea.howToSlug ? `/how-to/${tea.howToSlug}${tea.slug === "koicha" ? "#koicha" : ""}` : undefined;
  return { about: brewAbout(tea), method };
}
function standardBrewTimer(tea, { unit = "metric", infusion = 1 } = {}) {
  const units = unit === "imperial" ? "&unit=imperial" : "";
  const pour = infusion === 1 ? "" : `&infusion=${infusion}`;
  return `/japanese-tea-brew-calculator?tea=${tea.slug}${units}${pour}#brew-timer`;
}
function brewTimerLabel(slug) {
  const tea = brewTeaProfiles.find((profile) => profile.slug === slug);
  return tea ? `${tea.shortName} timer` : "Open Brew Timer";
}
function brewTemperature(tea) {
  const { tempMinC: lo, tempMaxC: hi } = tea;
  if (tea.slug === "cold-brew")
    return `≤${hi}°C (≤${cToF(hi)}°F)`;
  return lo === hi ? `${lo}°C (${cToF(lo)}°F)` : `${lo}–${hi}°C (${cToF(lo)}–${cToF(hi)}°F)`;
}
function displayGramsPer100ml(tea) {
  return Number(tea.gramsPer100ml.toFixed(2));
}
function calculateLeafGrams(profile, volumeMl) {
  if (profile.slug === "matcha")
    return powderGrams(usucha, volumeMl);
  if (profile.slug === "koicha")
    return powderGrams(koicha, volumeMl);
  const raw = profile.gramsPer100ml * volumeMl / 100;
  return Math.max(1, Math.round(raw * 2) / 2);
}
function leafWeightOptions(profile) {
  if (["matcha", "koicha", "koridashi", "cold-brew"].includes(profile.slug))
    return [];
  const maximum = Math.floor(profile.maxVolumeMl * profile.gramsPer100ml / 50);
  return Array.from({ length: maximum }, (_, index) => {
    const grams = (index + 1) / 2;
    return { grams, ml: Math.round(grams * 20 / profile.gramsPer100ml) * 5 };
  }).filter(({ grams, ml }) => ml >= profile.minVolumeMl && ml <= profile.maxVolumeMl && calculateLeafGrams(profile, ml) === grams);
}
function calculateTeaspoons(profile, grams) {
  if (profile.slug === "matcha" || profile.slug === "koicha")
    return powderTeaspoons(grams);
  const raw = grams / profile.gramsPerTeaspoon;
  return Math.max(0.5, Math.round(raw * 2) / 2);
}
function brewCaffeineNote(profile, grams) {
  if (profile.slug !== "matcha" && profile.slug !== "koicha")
    return profile.caffeineNote;
  return `About ${Math.round(grams * matchaCaffeinePerGram)} mg in ${grams} g of matcha`;
}
function getInfusionSpec(profile, infusion) {
  if (infusion === 1) {
    return {
      infusion,
      sec: profile.steep1Sec,
      label: profile.steep1Label,
      tempMinC: profile.tempMinC,
      tempMaxC: profile.tempMaxC,
      tempC: profile.tempMinC === profile.tempMaxC ? `${profile.tempMinC}°C` : `${profile.tempMinC}–${profile.tempMaxC}°C`
    };
  }
  if (infusion === 2) {
    return {
      infusion,
      sec: profile.steep2Sec,
      label: profile.steep2Label,
      tempMinC: profile.temp2MinC,
      tempMaxC: profile.temp2MaxC,
      tempC: profile.temp2MinC === profile.temp2MaxC ? `${profile.temp2MinC}°C` : `${profile.temp2MinC}–${profile.temp2MaxC}°C`
    };
  }
  return {
    infusion,
    sec: profile.steep3Sec,
    label: profile.steep3Label,
    tempMinC: profile.temp3MinC,
    tempMaxC: profile.temp3MaxC,
    tempC: profile.temp3MinC === profile.temp3MaxC ? `${profile.temp3MinC}°C` : `${profile.temp3MinC}–${profile.temp3MaxC}°C`
  };
}
var coolingExample = "Count the pour from the kettle into a room-temperature ceramic cup as pour one. Starting at 100°C (212°F), a rough 10°C (18°F) drop per fresh cup gives 90°C on pour one, 80°C on pour two, 70°C on pour three and 60°C on pour four. The cup and water volume affect the drop. Use a thermometer for precision.";
function coolingHint({ tempMinC, tempMaxC }) {
  if (tempMinC === 0)
    return "Use solid ice cubes (1 g ice ≈ 1 ml water)";
  if (tempMaxC === 4)
    return "Refrigerate at 4°C (39°F) or below";
  if (tempMaxC === 100)
    return "Use freshly boiled water";
  if (tempMinC > 90)
    return "Let the kettle cool briefly after boiling";
  const pours = Math.min(Math.floor((100 - tempMinC) / 10), Math.max(1, Math.ceil((100 - tempMaxC) / 10)));
  const estimate = 100 - pours * 10;
  const pause = estimate > tempMaxC ? ", then let it cool further" : "";
  return `${pours === 1 ? "Try 1 pour into a room-temperature cup" : `Try ${pours} pours into separate room-temperature cups`}${pause}`;
}
function parseInfusion(profile, value) {
  const choice = value === "2" ? 2 : value === "3" ? 3 : 1;
  return getInfusionSpec(profile, choice).sec > 0 ? choice : 1;
}
function formatClock(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor(seconds / 60) % 60;
  const tail = String(seconds % 60).padStart(2, "0");
  return hours ? `${hours}:${String(minutes).padStart(2, "0")}:${tail}` : `${minutes}:${tail}`;
}
function packetYield(grams) {
  return { small: Math.floor(50 / grams), large: Math.floor(100 / grams) };
}
var packetQuestion = {
  q: "How many cups of tea does 50 g of loose leaf tea make?",
  a: "A 50 g bag makes 10 cups of sencha at 5 g per 200 ml cup, or 8 larger cups at 6 g per 8 fl oz. At 6 g each, a 100 g bag makes 16 full cups with 4 g left. Divide the bag weight by the dry leaf weight for one brew and round down. You can re-steep the same leaves for extra cups."
};
var leafWaterQuestion = {
  q: "How much water do I need for 2 g of loose leaf tea?",
  a: "For 2 g of dry leaves, start with 80 ml of water for sencha, 100 ml for hojicha or 50 ml for gyokuro. For 5 g, use 200 ml, 250 ml or 125 ml respectively. Choose your tea and first infusion, then select the dry leaf weight to set the water volume to the nearest 5 ml. These amounts measure the water you pour in. Some stays in the leaves."
};
var shinchaQuestion = {
  q: "Which timer should I use for a packet of sencha?",
  a: "Look for 新茶 (shincha) on the packet. It means tea from the new spring harvest. 煎茶 (sencha) describes how the tea was made and can appear on later pickings too. For 5 g of leaves, our shincha timer starts at 50 seconds in 180 ml and our regular sencha timer at 60 seconds in 200 ml. Follow the packet if it gives different instructions."
};
var shinchaLabelPath = "/learn/what-is-shincha#shincha-label";
var reuseLeaves = "Reuse the leaves from the first steep";
var brewCalculatorFaq = [
  shinchaQuestion,
  {
    q: "Do I need fresh tea leaves for a second or third steep?",
    a: `${reuseLeaves}. Drain the pot fully after each pour, add fresh water and choose the next infusion for its temperature and timer. Count the dry leaves only once when estimating cost.`
  },
  packetQuestion,
  {
    q: "Can I share a second or third steep timer?",
    a: "Select the infusion and copy the recipe link. It opens with the same tea, water volume, units and infusion, ready for a fresh countdown. A running clock stays on your device."
  },
  {
    q: "How do the matcha and cold brew timers work?",
    a: "Whisk thin matcha for up to 20 seconds or knead thick koicha for 45 seconds. For refrigerated cold brew, taste after four hours. Keep the tab open. A sleeping device can delay the chime, so set a separate alarm if timing matters."
  },
  leafWaterQuestion,
  {
    q: "How many grams of Japanese green tea per cup?",
    a: "For sencha or fukamushi sencha, start with 6 g for an 8 fl oz cup or 6.5 g for a 250 ml mug. The calculator uses 2.5 g per 100 ml of water and rounds to the nearest half gram. For gyokuro, start with 4 g per 100 ml."
  },
  {
    q: "How much sencha should I brew for two people?",
    a: "For two small cups, use 5 g of sencha and 200 ml of water at 70–80°C (158–176°F). Steep for 60 seconds. Pour a little into each cup in turn until the pot is empty. For three people, use 7.5 g in 300 ml and keep the same steep time. The leaves absorb some water, so each cup gets a little less than 100 ml."
  },
  {
    q: "How do I get 70–80°C water without a thermometer?",
    a: coolingExample
  },
  {
    q: "How many times can you re-steep Japanese loose leaf tea?",
    a: "Good loose leaf sencha, fukamushi sencha, gyokuro, kamairicha, and wakocha can usually be brewed 3 times. Because the leaves have already opened, the second infusion of green tea is much shorter (often 15–30 seconds) with slightly hotter water."
  },
  {
    q: "Why does my green tea taste bitter?",
    a: "Bitterness usually comes from water that is too hot or steeping too long, both of which extract catechins faster than sweet amino acids. Lower the water temperature by 10°C and shorten the steep by 15–20 seconds."
  }
];
export {
  brewCaffeineNote,
  brewCalculatorFaq,
  brewGuideLinks,
  brewTeaProfiles,
  brewTemperature,
  brewTimerLabel,
  cToF,
  calculateLeafGrams,
  calculateTeaspoons,
  coolingExample,
  coolingHint,
  displayGramsPer100ml,
  everydayTeas,
  formatClock,
  getInfusionSpec,
  leafWaterQuestion,
  leafWeightOptions,
  looseLeafCups,
  looseLeafPots,
  mlToOz,
  packetQuestion,
  packetYield,
  parseInfusion,
  reuseLeaves,
  sharedPotOptions,
  shinchaLabelPath,
  shinchaQuestion,
  standardBrewTimer,
  vesselPresets
};
