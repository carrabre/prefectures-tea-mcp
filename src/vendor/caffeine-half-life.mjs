// Generated snapshot of the open data and calculators behind https://www.prefecturestea.com (2026-12-20).
// Data: MAFF (農林水産省), MEXT (文部科学省), EFSA, USDA FoodData Central and the cited studies. Do not edit by hand.
// lib/bottled-tea.ts
var mugicha = { id: "mugicha", name: "Kenko Mineral Mugicha", ml: 650, mg: 0, basis: 650 };
var bottleLabels = [
  { id: "green", name: "Oi Ocha green tea", ml: 600, mg: 13 },
  { id: "koi-cha", name: "Oi Ocha Koi-cha", ml: 600, mg: 20 },
  { id: "namacha", name: "Kirin Namacha", ml: 600, mg: 10 },
  { id: "hojicha", name: "Oi Ocha hojicha", ml: 600, mg: 13 },
  { id: "genmaicha", name: "Oi Ocha genmaicha", ml: 600, mg: 5 },
  { id: "ayataka-mineral-525", name: "Ayataka Mineral Green Tea", ml: 525, mg: 7 },
  { id: "ayataka-mineral-650", name: "Ayataka Mineral Green Tea", ml: 650, mg: 7 },
  { id: "sanpin", name: "Okinawa Pokka Sanpin Tea", ml: 600, mg: 15 },
  { id: "kuro-oolong", name: "Suntory Kuro Oolong", ml: 350, mg: 10 },
  { id: "oolong", name: "Ito En oolong tea", ml: 500, mg: 12 },
  { id: "iyemon", name: "Iyemon green tea", ml: 600, mg: 10 },
  { id: "iyemon-genmaicha", name: "Iyemon genmaicha", ml: 600, mg: 10 },
  { id: mugicha.id, name: mugicha.name, ml: mugicha.ml, mg: mugicha.mg * 100 / mugicha.basis }
];
var calculatorBottles = [
  ...bottleLabels.map((label) => label.id === mugicha.id ? mugicha : { ...label, basis: 100 }),
  { id: "us-green", name: "US Oi Ocha Unsweetened", ml: 500, basis: 500, mg: 60 },
  { id: "us-bold", name: "US Oi Ocha Bold", ml: 500, basis: 500, mg: 100 },
  { id: "us-organic", name: "US Oi Ocha Organic", ml: 500, basis: 500, mg: 60 }
];

// lib/matcha-powder.mjs
var matchaCaffeinePerGram = 32;
var ticksPerGram = 20;
var caffeineDoseStep = 1 / ticksPerGram;

// lib/caffeine-calculator.ts
var BREW_METHOD_MULTIPLIERS = {
  hot: 1,
  "cold-brew": 0.55,
  "second-steep": 0.45
};
var caffeineTeaEntries = [
  {
    slug: "sencha",
    name: "Sencha",
    shortName: "Sencha",
    mode: "per100ml",
    mgRate: 20,
    defaultAmount: 200,
    unitLabel: "ml",
    basisNote: "MAFF reference: ~20 mg per 100 ml (10 g leaf, 430 ml, 90°C, 1 min)",
    typeSlug: "sencha",
    productSlug: "sencha-miyazaki"
  },
  {
    slug: "matcha",
    name: "Matcha (powder)",
    shortName: "Matcha",
    mode: "perGramPowder",
    mgRate: matchaCaffeinePerGram,
    defaultAmount: 2,
    unitLabel: "g powder",
    basisNote: "MEXT food composition tables, item 16035. About 32 mg per gram of powder, whisked hot or cold.",
    typeSlug: "matcha"
  },
  {
    slug: "gyokuro",
    name: "Gyokuro (shade-grown)",
    shortName: "Gyokuro",
    mode: "per100ml",
    mgRate: 160,
    defaultAmount: 60,
    unitLabel: "ml",
    basisNote: "MAFF uses 10 g of leaves in 60 ml of water at 60°C for 2½ minutes. Enter the volume of tea you drink at that strength, before adding water",
    typeSlug: "gyokuro"
  },
  {
    slug: "hojicha",
    name: "Hojicha (roasted green tea)",
    shortName: "Hojicha",
    mode: "per100ml",
    mgRate: 20,
    defaultAmount: 200,
    unitLabel: "ml",
    basisNote: "MAFF reference: ~20 mg per 100 ml (15 g leaf, 650 ml, 90°C, 30 sec); not caffeine-free",
    typeSlug: "hojicha",
    productSlug: "mint-hojicha"
  },
  {
    slug: "genmaicha",
    name: "Genmaicha (green tea with toasted rice)",
    shortName: "Genmaicha",
    mode: "per100ml",
    mgRate: 10,
    defaultAmount: 200,
    unitLabel: "ml",
    basisNote: "MAFF reference: ~10 mg per 100 ml (15 g leaf, 650 ml, 90°C, 30 sec)",
    typeSlug: "genmaicha"
  },
  {
    slug: "bancha",
    name: "Bancha (late-harvest green tea)",
    shortName: "Bancha",
    mode: "per100ml",
    mgRate: 10,
    defaultAmount: 240,
    unitLabel: "ml",
    basisNote: "MEXT lists 10 mg per 100 g of brewed bancha (about 100 ml). The reference brew uses 15 g of leaf in 650 ml at 90°C for 30 seconds."
  },
  {
    slug: "kukicha",
    name: "Kukicha (twig & stem tea)",
    shortName: "Kukicha",
    mode: "per100ml",
    mgRate: 12.5 * 1.5 * 100 / 250,
    defaultAmount: 200,
    unitLabel: "ml",
    basisNote: "Friedman et al. (2005) extracted 12.5 mg/g from kukicha sample 41 in 5 min with just-boiled water. About 1.5 g in 250 ml gives an estimated 7.5 mg per 100 ml",
    basisUrl: "https://doi.org/10.1111/j.1365-2621.2005.tb08304.x",
    typeSlug: "kukicha"
  },
  {
    slug: "oolong",
    name: "Oolong tea",
    shortName: "Oolong",
    mode: "per100ml",
    mgRate: 20,
    defaultAmount: 240,
    unitLabel: "ml",
    basisNote: "MAFF reference: ~20 mg per 100 ml (15 g leaf, 650 ml, 90°C, 30 sec)"
  },
  {
    slug: "black-tea",
    name: "Black tea / Wakocha (general reference)",
    shortName: "Black Tea",
    mode: "per100ml",
    mgRate: 30,
    defaultAmount: 240,
    unitLabel: "ml",
    basisNote: "MAFF general black tea reference: ~30 mg per 100 ml (5 g leaf, 360 ml boiling water, 1.5–4 min)",
    typeSlug: "japanese-black-tea",
    productSlug: "black-tea-nara"
  },
  {
    slug: "mugicha",
    name: "Mugicha (roasted barley tisane)",
    shortName: "Mugicha",
    mode: "per100ml",
    mgRate: 0,
    defaultAmount: 250,
    unitLabel: "ml",
    basisNote: "Plain roasted barley tea contains no caffeine",
    typeSlug: "mugicha"
  },
  {
    slug: "sobacha",
    name: "Sobacha (roasted buckwheat tea)",
    shortName: "Sobacha",
    mode: "per100ml",
    mgRate: 0,
    defaultAmount: 250,
    unitLabel: "ml",
    basisNote: "Plain roasted buckwheat tea contains no caffeine",
    typeSlug: "sobacha"
  },
  {
    slug: "drip-coffee",
    name: "Drip coffee (for comparison)",
    shortName: "Drip Coffee",
    mode: "per100ml",
    mgRate: 60,
    defaultAmount: 240,
    unitLabel: "ml",
    basisNote: "MAFF reference: ~60 mg per 100 ml (10 g grounds, 150 ml hot water)"
  }
];
var matchaCaffeineByWeight = [1, 1.5, 2, 2.5, 3, 4].map((grams) => {
  const matcha = caffeineTeaEntries.find((entry) => entry.slug === "matcha");
  if (!matcha)
    throw new Error("Missing matcha caffeine reference");
  return { grams, mg: calculateCaffeineMg(matcha, grams, 1) };
});
function caffeineMethodFor(entry, method) {
  if (entry.mode === "perGramPowder" || entry.slug === "drip-coffee")
    return "hot";
  return method === "cold-brew" || method === "second-steep" ? method : "hot";
}
function caffeineMicrograms(entry, amount, servings, method) {
  const factor = BREW_METHOD_MULTIPLIERS[caffeineMethodFor(entry, method)];
  const referenceAmount = entry.mode === "perGramPowder" ? 1 : 100;
  return Math.round(entry.mgRate * amount * factor * 1000 / referenceAmount) * servings;
}
function calculateCaffeineMg(entry, amount, servings, brewMethod = "hot") {
  return Math.round(caffeineMicrograms(entry, amount, servings, brewMethod) / 1000);
}
var caffeineChartRows = [
  "genmaicha",
  "sencha",
  "hojicha",
  "black-tea",
  "gyokuro",
  "drip-coffee",
  "matcha"
].map((slug) => {
  const entry = caffeineTeaEntries.find((item) => item.slug === slug);
  if (!entry)
    throw new Error(`Missing caffeine reference for ${slug}`);
  return { ...entry, servingMg: calculateCaffeineMg(entry, entry.defaultAmount, 1) };
});

// lib/coffee-sources.ts
var usdaBeverages = "https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg14.pdf";
var coffeeSources = {
  usdaDrip: {
    label: "USDA SR28 · Brewed coffee, item 14209 (PDF, p. 548)",
    url: `${usdaBeverages}#page=548`
  },
  usdaEspresso: {
    label: "USDA SR28 · Espresso, item 14210 (PDF, p. 541)",
    url: `${usdaBeverages}#page=541`
  }
};
var coffeeEnergySources = {
  [`${usdaBeverages}#page=546`]: "USDA SR28 · Brewed coffee calories, item 14209 (PDF, p. 546)",
  [`${usdaBeverages}#page=540`]: "USDA SR28 · Espresso calories, item 14210 (PDF, p. 540)",
  "https://fooddb.mext.go.jp/details/details.pl?ITEM_NO=16_16035_7": "Japan’s food composition tables, matcha powder (16035)"
};

// lib/switch-planner.ts
var SWITCH_SOURCES = {
  ...coffeeSources,
  cspi: {
    label: "Center for Science in the Public Interest, How much caffeine is in coffee, tea, soda and other foods",
    url: "https://cspi.org/article/how-much-caffeine-coffee-tea-soda-and-other-foods"
  },
  mextMatcha: {
    label: "Japanese food composition tables, matcha powder (item 16035)",
    url: "https://fooddb.mext.go.jp/details/foodInfo.pl?ITEM_NO=16_16035_7&VIEW_POPUP=1"
  },
  maff: {
    label: "Japan Ministry of Agriculture, Forestry and Fisheries (MAFF), caffeine in foods",
    url: "https://www.maff.go.jp/j/syouan/seisaku/risk_analysis/priority/hazard_chem/caffeine.html"
  },
  fda: {
    label: "U.S. FDA, Spilling the Beans: How Much Caffeine is Too Much?",
    url: "https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much"
  },
  medlineplus: {
    label: "MedlinePlus (U.S. National Library of Medicine), Caffeine",
    url: "https://medlineplus.gov/caffeine.html"
  }
};
var COFFEE_TYPES = {
  drip: {
    label: "Drip coffee",
    serving: "8 fl oz cup",
    mg: Math.round(40 * 237 / 100),
    basis: "USDA lists 40 mg per 100 g of brewed coffee and 237 g per 8 fl oz cup.",
    source: "usdaDrip"
  },
  espresso: {
    label: "Espresso (double shot)",
    serving: "2 fl oz double shot",
    mg: Math.round(212 * 60 / 100),
    basis: "USDA lists 212 mg per 100 g of espresso. We round 29.6 g per fl oz to 30 g and use 60 g for a double.",
    source: "usdaEspresso"
  },
  "cold-brew": {
    label: "Cold brew",
    serving: "16 fl oz cup",
    mg: 205,
    basis: "CSPI: about 205 mg in a Starbucks grande (16 fl oz) cold brew; cold brew strength varies widely",
    source: "cspi"
  }
};
var matchaEntry = caffeineTeaEntries.find((entry) => entry.slug === "matcha");
var hojichaEntry = caffeineTeaEntries.find((entry) => entry.slug === "hojicha");
var MATCHA_SERVING_G = 2;
var MATCHA_TIN_G = 30;
var HOJICHA_SERVING_ML = 200;
var MATCHA_SERVING_MG = matchaEntry ? calculateCaffeineMg(matchaEntry, MATCHA_SERVING_G, 1) : 64;
var HOJICHA_SERVING_MG = hojichaEntry ? calculateCaffeineMg(hojichaEntry, HOJICHA_SERVING_ML, 1) : 40;
function getDrinkMg(kind, coffeeType) {
  if (kind === "coffee")
    return COFFEE_TYPES[coffeeType].mg;
  if (kind === "coffee-half")
    return Math.round(COFFEE_TYPES[coffeeType].mg / 2);
  if (kind === "matcha")
    return MATCHA_SERVING_MG;
  return HOJICHA_SERVING_MG;
}
var switchPlannerFaq = [
  {
    q: `How many cups of matcha does a ${MATCHA_TIN_G} g tin make?`,
    a: `A ${MATCHA_TIN_G} g tin makes ${MATCHA_TIN_G / MATCHA_SERVING_G} bowls at ${MATCHA_SERVING_G} g each, or ${MATCHA_TIN_G / 3} lattes at 3 g each. This planner counts each scheduled matcha bowl at ${MATCHA_SERVING_G} g, including the days you drink matcha on the way to switching to hojicha.`
  },
  {
    q: "How much caffeine is in matcha compared with coffee?",
    a: `Japan’s food composition tables list matcha powder at 3.2 g of caffeine per 100 g, so a ${MATCHA_SERVING_G} g serving has about ${MATCHA_SERVING_MG} mg. USDA lists brewed coffee at 40 mg per 100 g, which is about ${COFFEE_TYPES.drip.mg} mg in an 8 fl oz (237 g) cup. Actual amounts vary with how much powder or coffee you use.`
  },
  {
    q: "Will I get caffeine withdrawal when I switch from coffee to matcha?",
    a: "MedlinePlus notes that if you consume caffeine regularly and then suddenly stop, you may have withdrawal symptoms such as headaches, drowsiness, irritability, nausea and trouble concentrating, which usually go away after a couple of days. The FDA advises that if you want to cut back, it is best to do so gradually. Short schedules with many coffees can change several drinks on the same day."
  },
  {
    q: "Is hojicha caffeine-free?",
    a: `No. MAFF lists hojicha at about 20 mg of caffeine per 100 ml (brewed with 15 g leaf in 650 ml of 90°C water for 30 seconds), so a ${HOJICHA_SERVING_ML} ml cup has roughly ${HOJICHA_SERVING_MG} mg. It is lower than coffee or matcha but not caffeine-free.`
  },
  {
    q: "How much caffeine per day is too much?",
    a: "The FDA has cited 400 mg a day for most adults as an amount not generally associated with negative effects, but sensitivity varies. If you are pregnant, trying to become pregnant or breastfeeding, the FDA recommends talking to your health care provider, and MedlinePlus suggests checking with a provider if you have conditions such as arrhythmia or high blood pressure."
  }
];

// lib/caffeine-half-life.ts
var CAFFEINE_HALF_LIFE_PATH = "/caffeine-half-life-calculator";
var CAFFEINE_HALF_LIFE_EMBED_PATH = "/embed/caffeine-half-life";
var CUTOFF_ICS_FILENAME = "prefectures-caffeine-cutoff-reminder.ics";
var EFSA_HALF_LIFE_FAST_H = 2;
var EFSA_HALF_LIFE_TYPICAL_H = 4;
var EFSA_HALF_LIFE_SLOW_H = 8;
var MIN_HALF_LIFE_H = 2;
var MAX_HALF_LIFE_H = 10;
var HALF_LIFE_STEP_H = 0.5;
var PREGNANCY_LATE_HALF_LIFE_H = 10.5;
var DRAKE_SLEEP_STUDY_HOURS = 6;
var EFSA_SLEEP_SENSITIVITY_MG = 100;
var DAY_START_MINUTES = 5 * 60;
var MINUTES_PER_DAY = 24 * 60;
var TIMELINE_STEP_MINUTES = 30;
var MAX_SCHEDULE_DRINKS = 8;
var BEDTIME_OPTIONS = [
  "21:00",
  "21:30",
  "22:00",
  "22:30",
  "23:00",
  "23:30",
  "00:00",
  "00:30",
  "01:00",
  "01:30",
  "02:00"
];
var DEFAULT_BEDTIME = "23:00";
var BEDTIME_CAP_OPTIONS = [15, 25, 50, 100];
var DEFAULT_BEDTIME_CAP_MG = 25;
var HALF_LIFE_CITATIONS = [
  {
    id: "efsa-explainer",
    label: "European Food Safety Authority (EFSA), Caffeine Explainer (2015)",
    note: "Healthy-adult average half-life ~4 hours (range 2–8 hours); onset 15–30 minutes.",
    url: "https://www.efsa.europa.eu/sites/default/files/corporate_publications/files/efsaexplainscaffeine150527.pdf"
  },
  {
    id: "efsa-topic",
    label: "European Food Safety Authority (EFSA), Scientific Opinion on Caffeine",
    note: "Single 100 mg dose may affect sleep duration and patterns close to bedtime; 400 mg/day adult and 200 mg/day pregnancy references.",
    url: "https://www.efsa.europa.eu/en/topics/topic/caffeine"
  },
  {
    id: "drake-2013",
    label: "Drake et al., Journal of Clinical Sleep Medicine (2013)",
    note: "400 mg caffeine taken 0, 3, or 6 hours before bedtime reduced objectively monitored total sleep time by >1 hour even at 6 hours.",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3805807/"
  },
  {
    id: "knutti-1982",
    label: "Knutti et al., European Journal of Clinical Pharmacology (1982)",
    note: "Caffeine half-life rose from ~3 hours in non-pregnant women to ~10.5 hours in the last 4 weeks of pregnancy.",
    url: "https://pubmed.ncbi.nlm.nih.gov/6954898/"
  },
  {
    id: "harvard-chan",
    label: "Harvard T.H. Chan School of Public Health, Caffeine",
    note: "Oral contraceptives slow caffeine breakdown while smoking accelerates it.",
    url: "https://nutritionsource.hsph.harvard.edu/caffeine/"
  },
  {
    id: "frontiers-pk",
    label: "Frontiers in Pharmacology (2021), Systematic Analysis of Caffeine Pharmacokinetics",
    note: "Documents clearance changes from smoking, oral contraceptives, pregnancy, and liver impairment.",
    url: "https://doi.org/10.3389/fphar.2021.752826"
  },
  {
    id: "fda",
    label: SWITCH_SOURCES.fda.label,
    note: "Notes wide individual sensitivity and lists 400 mg/day for most healthy adults.",
    url: SWITCH_SOURCES.fda.url
  },
  {
    id: "maff",
    label: SWITCH_SOURCES.maff.label,
    note: "Reference brewed caffeine rates for sencha, gyokuro, hojicha, and genmaicha.",
    url: SWITCH_SOURCES.maff.url
  },
  {
    id: "mext-matcha",
    label: SWITCH_SOURCES.mextMatcha.label,
    note: "Matcha powder caffeine: 3.2 g per 100 g (32 mg per gram).",
    url: SWITCH_SOURCES.mextMatcha.url
  },
  {
    id: "usda-drip",
    label: coffeeSources.usdaDrip.label,
    note: "Brewed drip coffee: 40 mg per 100 g (about 95 mg per 8 fl oz / 237 g cup).",
    url: coffeeSources.usdaDrip.url
  },
  {
    id: "usda-espresso",
    label: coffeeSources.usdaEspresso.label,
    note: "Espresso: 212 mg per 100 g (about 64 mg per 30 g single shot, 127 mg per 60 g double).",
    url: coffeeSources.usdaEspresso.url
  },
  {
    id: "cspi",
    label: SWITCH_SOURCES.cspi.label,
    note: "Grande 16 fl oz cafe cold brew coffee benchmark (~205 mg; varies by brand).",
    url: SWITCH_SOURCES.cspi.url
  },
  {
    id: "ito-en-grain",
    label: "Ito En FAQ, Caffeine-Free Barley & Buckwheat Teas (Japanese)",
    note: "Plain mugicha (roasted barley) and sobacha (roasted buckwheat) contain 0 mg caffeine.",
    url: "https://www.itoen.jp/customer/faq/38826/"
  }
];
var HALF_LIFE_CATEGORY_LABELS = {
  coffee: "Coffee",
  matcha: "Matcha",
  "japanese-tea": "Japanese Tea",
  konbini: "Konbini Bottle",
  "caffeine-free": "Caffeine-Free"
};
function requireTeaMg(slug, amount, method = "hot") {
  const entry = caffeineTeaEntries.find((item) => item.slug === slug);
  if (!entry)
    throw new Error(`Missing caffeine tea entry: ${slug}`);
  return calculateCaffeineMg(entry, amount, 1, method);
}
function requireBottleMg(id) {
  const bottle = bottleLabels.find((item) => item.id === id);
  if (!bottle)
    throw new Error(`Missing bottled tea entry: ${id}`);
  return Math.round(bottle.mg * bottle.ml / 100);
}
var HALF_LIFE_DRINK_PRESETS = [
  {
    id: "drip-coffee",
    name: "Drip Coffee (8 fl oz)",
    shortName: "Drip Coffee",
    serving: "8 fl oz (237 g)",
    mg: COFFEE_TYPES.drip.mg,
    category: "coffee",
    sourceNote: "USDA SR28 item 14209: 40 mg/100 g × 237 g",
    guideHref: "/learn/matcha-vs-coffee"
  },
  {
    id: "espresso-single",
    name: "Single Espresso (1 oz)",
    shortName: "Single Espresso",
    serving: "1 fl oz (30 g shot)",
    mg: getDrinkMg("coffee-half", "espresso"),
    category: "coffee",
    sourceNote: "USDA SR28 item 14210: 212 mg/100 g × 30 g",
    guideHref: "/coffee-to-matcha-switch-planner"
  },
  {
    id: "espresso-double",
    name: "Double Espresso (2 oz)",
    shortName: "Double Espresso",
    serving: "2 fl oz (60 g shot)",
    mg: COFFEE_TYPES.espresso.mg,
    category: "coffee",
    sourceNote: "USDA SR28 item 14210: 212 mg/100 g × 60 g",
    guideHref: "/coffee-to-matcha-switch-planner"
  },
  {
    id: "cold-brew-coffee",
    name: "Cold Brew Coffee (16 oz)",
    shortName: "Cold Brew",
    serving: "16 fl oz grande",
    mg: COFFEE_TYPES["cold-brew"].mg,
    category: "coffee",
    sourceNote: "CSPI chart: ~205 mg per 16 fl oz grande cold brew",
    guideHref: "/coffee-to-matcha-switch-planner"
  },
  {
    id: "matcha-usucha",
    name: "Matcha Usucha (2 g)",
    shortName: "Matcha (2 g)",
    serving: "2 g powder in 70 ml",
    mg: requireTeaMg("matcha", 2),
    category: "matcha",
    sourceNote: "MEXT item 16035: 32 mg/g × 2 g",
    guideHref: "/tea/matcha"
  },
  {
    id: "matcha-thin",
    name: "Matcha Thin Bowl (1 g)",
    shortName: "Matcha Thin (1 g)",
    serving: "1 g powder in 70 ml",
    mg: requireTeaMg("matcha", 1),
    category: "matcha",
    sourceNote: "MEXT item 16035: 32 mg/g × 1 g",
    guideHref: "/learn/matcha-before-bed"
  },
  {
    id: "matcha-latte",
    name: "Matcha Latte (3 g)",
    shortName: "Matcha Latte (3 g)",
    serving: "3 g powder with milk",
    mg: requireTeaMg("matcha", 3),
    category: "matcha",
    sourceNote: "MEXT item 16035: 32 mg/g × 3 g",
    guideHref: "/matcha-ratio-calculator"
  },
  {
    id: "matcha-koicha",
    name: "Matcha Koicha (4 g)",
    shortName: "Matcha Koicha (4 g)",
    serving: "4 g powder, thick bowl",
    mg: requireTeaMg("matcha", 4),
    category: "matcha",
    sourceNote: "MEXT item 16035: 32 mg/g × 4 g",
    guideHref: "/tea/matcha"
  },
  {
    id: "sencha",
    name: "Sencha (200 ml)",
    shortName: "Sencha (200 ml)",
    serving: "200 ml hot first steep",
    mg: requireTeaMg("sencha", 200, "hot"),
    category: "japanese-tea",
    sourceNote: "Japan MAFF: 20 mg/100 ml × 200 ml",
    guideHref: "/tea/sencha"
  },
  {
    id: "gyokuro",
    name: "Gyokuro (100 ml)",
    shortName: "Gyokuro (100 ml)",
    serving: "100 ml concentrated",
    mg: requireTeaMg("gyokuro", 100, "hot"),
    category: "japanese-tea",
    sourceNote: "Japan MAFF: 160 mg/100 ml concentrated brew",
    guideHref: "/tea/gyokuro"
  },
  {
    id: "hojicha",
    name: "Hojicha (200 ml)",
    shortName: "Hojicha (200 ml)",
    serving: "200 ml roasted green tea",
    mg: requireTeaMg("hojicha", 200, "hot"),
    category: "japanese-tea",
    sourceNote: "Japan MAFF: 20 mg/100 ml × 200 ml (not caffeine-free)",
    guideHref: "/tea/hojicha"
  },
  {
    id: "genmaicha",
    name: "Genmaicha (200 ml)",
    shortName: "Genmaicha (200 ml)",
    serving: "200 ml green tea & rice",
    mg: requireTeaMg("genmaicha", 200, "hot"),
    category: "japanese-tea",
    sourceNote: "Japan MAFF: 10 mg/100 ml × 200 ml",
    guideHref: "/tea/genmaicha"
  },
  {
    id: "cold-brew-sencha",
    name: "Cold-Brew Sencha (200 ml)",
    shortName: "Cold-Brew Sencha",
    serving: "200 ml mizudashi",
    mg: requireTeaMg("sencha", 200, "cold-brew"),
    category: "japanese-tea",
    sourceNote: "MAFF sencha with 0.55× cold-brew model assumption",
    guideHref: "/how-to/how-to-cold-brew-green-tea"
  },
  {
    id: "bancha",
    name: "Bancha (240 ml)",
    shortName: "Bancha (240 ml)",
    serving: "240 ml late-harvest green tea",
    mg: requireTeaMg("bancha", 240, "hot"),
    category: "japanese-tea",
    sourceNote: "MEXT brewed bancha: 10 mg/100 g × 240 ml",
    guideHref: "/learn/what-is-bancha"
  },
  {
    id: "kukicha",
    name: "Kukicha (200 ml)",
    shortName: "Kukicha (200 ml)",
    serving: "200 ml twig & stem tea",
    mg: requireTeaMg("kukicha", 200, "hot"),
    category: "japanese-tea",
    sourceNote: "Friedman et al. (2005): ~7.5 mg/100 ml × 200 ml",
    guideHref: "/tea/kukicha"
  },
  {
    id: "oolong",
    name: "Oolong Tea (240 ml)",
    shortName: "Oolong (240 ml)",
    serving: "240 ml brewed leaf",
    mg: requireTeaMg("oolong", 240, "hot"),
    category: "japanese-tea",
    sourceNote: "Japan MAFF: 20 mg/100 ml × 240 ml",
    guideHref: "/learn/japanese-oolong-tea"
  },
  {
    id: "black-tea",
    name: "Black Tea / Wakocha (240 ml)",
    shortName: "Black Tea (240 ml)",
    serving: "240 ml brewed leaf",
    mg: requireTeaMg("black-tea", 240, "hot"),
    category: "japanese-tea",
    sourceNote: "Japan MAFF: 30 mg/100 ml × 240 ml",
    guideHref: "/tea/japanese-black-tea"
  },
  {
    id: "oi-ocha",
    name: "Oi Ocha Green (600 ml)",
    shortName: "Oi Ocha (600 ml)",
    serving: "600 ml PET bottle",
    mg: requireBottleMg("green"),
    category: "konbini",
    sourceNote: "Ito En bottle label: 13 mg/100 ml × 600 ml",
    guideHref: "/learn/japanese-bottled-tea-guide"
  },
  {
    id: "oi-ocha-koicha",
    name: "Oi Ocha Koi-cha (600 ml)",
    shortName: "Oi Ocha Koi-cha",
    serving: "600 ml bold PET bottle",
    mg: requireBottleMg("koi-cha"),
    category: "konbini",
    sourceNote: "Ito En bottle label: 20 mg/100 ml × 600 ml",
    guideHref: "/learn/japanese-bottled-tea-guide"
  },
  {
    id: "oi-ocha-hojicha",
    name: "Oi Ocha Hojicha (600 ml)",
    shortName: "Oi Ocha Hojicha",
    serving: "600 ml PET bottle",
    mg: requireBottleMg("hojicha"),
    category: "konbini",
    sourceNote: "Ito En bottle label: 13 mg/100 ml × 600 ml",
    guideHref: "/learn/japanese-bottled-tea-guide"
  },
  {
    id: "oi-ocha-genmaicha",
    name: "Oi Ocha Genmaicha (600 ml)",
    shortName: "Oi Ocha Genmaicha",
    serving: "600 ml PET bottle",
    mg: requireBottleMg("genmaicha"),
    category: "konbini",
    sourceNote: "Ito En bottle label: 5 mg/100 ml × 600 ml",
    guideHref: "/learn/japanese-bottled-tea-guide"
  },
  {
    id: "kirin-namacha",
    name: "Kirin Namacha (600 ml)",
    shortName: "Namacha (600 ml)",
    serving: "600 ml PET bottle",
    mg: requireBottleMg("namacha"),
    category: "konbini",
    sourceNote: "Kirin bottle label: 10 mg/100 ml × 600 ml",
    guideHref: "/learn/japanese-bottled-tea-guide"
  },
  {
    id: "ayataka-mineral",
    name: "Ayataka Mineral Green Tea (650 ml)",
    shortName: "Ayataka Mineral",
    serving: "650 ml PET bottle",
    mg: requireBottleMg("ayataka-mineral-650"),
    category: "konbini",
    sourceNote: "Coca-Cola Japan label: 7 mg/100 ml × 650 ml",
    guideHref: "/learn/japanese-bottled-tea-guide"
  },
  {
    id: "ito-en-oolong",
    name: "Ito En Oolong (500 ml)",
    shortName: "Ito En Oolong",
    serving: "500 ml PET bottle",
    mg: requireBottleMg("oolong"),
    category: "konbini",
    sourceNote: "Ito En bottle label: 12 mg/100 ml × 500 ml",
    guideHref: "/learn/japanese-bottled-tea-guide"
  },
  {
    id: "sanpin-jasmine",
    name: "Pokka Sanpin Jasmine (600 ml)",
    shortName: "Sanpin Jasmine",
    serving: "600 ml PET bottle",
    mg: requireBottleMg("sanpin"),
    category: "konbini",
    sourceNote: "Pokka Sapporo label: 15 mg/100 ml × 600 ml",
    guideHref: "/learn/japanese-bottled-tea-guide"
  },
  {
    id: "mugicha",
    name: "Mugicha (Barley Tea)",
    shortName: "Mugicha (0 mg)",
    serving: "250 ml roasted barley",
    mg: requireTeaMg("mugicha", 250, "hot"),
    category: "caffeine-free",
    sourceNote: "Ito En / plain roasted barley grain: 0 mg caffeine",
    guideHref: "/tea/mugicha"
  },
  {
    id: "sobacha",
    name: "Sobacha (Buckwheat Tea)",
    shortName: "Sobacha (0 mg)",
    serving: "250 ml roasted buckwheat",
    mg: requireTeaMg("sobacha", 250, "hot"),
    category: "caffeine-free",
    sourceNote: "Ito En / plain roasted buckwheat grain: 0 mg caffeine",
    guideHref: "/tea/sobacha"
  }
];
var PRESET_BY_ID = new Map(HALF_LIFE_DRINK_PRESETS.map((preset) => [preset.id, preset]));
function getDrinkPreset(id) {
  return PRESET_BY_ID.get(id);
}
var SCHEDULE_PRESETS = [
  {
    id: "coffee-afternoon-matcha",
    label: "Coffee + 2 PM Matcha",
    description: "8:00 AM drip coffee (95 mg) + 2:00 PM matcha usucha (64 mg)",
    bedtime: "23:00",
    halfLifeHours: EFSA_HALF_LIFE_TYPICAL_H,
    capMg: DEFAULT_BEDTIME_CAP_MG,
    drinks: [
      { presetId: "drip-coffee", time: "08:00" },
      { presetId: "matcha-usucha", time: "14:00" }
    ]
  },
  {
    id: "two-coffees-evening-hojicha",
    label: "2 Drip Coffees + Evening Hojicha",
    description: "7:30 AM & 1:30 PM drip coffees (95 mg each) + 7:00 PM hojicha (40 mg)",
    bedtime: "23:00",
    halfLifeHours: EFSA_HALF_LIFE_TYPICAL_H,
    capMg: DEFAULT_BEDTIME_CAP_MG,
    drinks: [
      { presetId: "drip-coffee", time: "07:30" },
      { presetId: "drip-coffee", time: "13:30" },
      { presetId: "hojicha", time: "19:00" }
    ]
  },
  {
    id: "afternoon-cold-brew",
    label: "2 PM Cold Brew",
    description: "8:00 AM drip coffee (95 mg) + 2:00 PM 16 oz cold brew (205 mg)",
    bedtime: "23:00",
    halfLifeHours: EFSA_HALF_LIFE_TYPICAL_H,
    capMg: DEFAULT_BEDTIME_CAP_MG,
    drinks: [
      { presetId: "drip-coffee", time: "08:00" },
      { presetId: "cold-brew-coffee", time: "14:00" }
    ]
  }
];
var EMBED_HALF_LIFE_PRESETS = [
  {
    key: "coffee-matcha",
    label: "Coffee + 2 PM Matcha",
    sourcePath: `${CAFFEINE_HALF_LIFE_PATH}?bed=23:00&hl=4&cap=25&drinks=drip-coffee@08:00,matcha-usucha@14:00`,
    previewSrc: `${CAFFEINE_HALF_LIFE_EMBED_PATH}?bed=23:00&hl=4&cap=25&drinks=drip-coffee@08:00,matcha-usucha@14:00`
  },
  {
    key: "cold-brew",
    label: "2 PM Cold Brew",
    sourcePath: `${CAFFEINE_HALF_LIFE_PATH}?bed=23:00&hl=4&cap=25&drinks=drip-coffee@08:00,cold-brew-coffee@14:00`,
    previewSrc: `${CAFFEINE_HALF_LIFE_EMBED_PATH}?bed=23:00&hl=4&cap=25&drinks=drip-coffee@08:00,cold-brew-coffee@14:00`
  },
  {
    key: "matcha-hojicha",
    label: "Afternoon Matcha & Hojicha",
    sourcePath: `${CAFFEINE_HALF_LIFE_PATH}?bed=23:00&hl=4&cap=25&drinks=matcha-usucha@13:30,hojicha@17:00`,
    previewSrc: `${CAFFEINE_HALF_LIFE_EMBED_PATH}?bed=23:00&hl=4&cap=25&drinks=matcha-usucha@13:30,hojicha@17:00`
  }
];
var CLOCK_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/;
function isValidClock(value) {
  return typeof value === "string" && CLOCK_PATTERN.test(value);
}
function parseClockToMinutes(clock) {
  const match = CLOCK_PATTERN.exec(clock);
  if (!match)
    return null;
  return Number(match[1]) * 60 + Number(match[2]);
}
function clockToDayMinutes(clock) {
  const raw = parseClockToMinutes(clock);
  if (raw === null)
    return DAY_START_MINUTES;
  return raw < DAY_START_MINUTES ? raw + MINUTES_PER_DAY : raw;
}
function minutesToClock24(totalMinutes) {
  const normalized = (Math.round(totalMinutes) % MINUTES_PER_DAY + MINUTES_PER_DAY) % MINUTES_PER_DAY;
  const hours = Math.floor(normalized / 60);
  const mins = normalized % 60;
  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
}
function formatClock12(clockOrMinutes) {
  const total = typeof clockOrMinutes === "number" ? clockOrMinutes : parseClockToMinutes(clockOrMinutes) ?? 0;
  const normalized = (Math.round(total) % MINUTES_PER_DAY + MINUTES_PER_DAY) % MINUTES_PER_DAY;
  const h24 = Math.floor(normalized / 60);
  const mins = normalized % 60;
  const suffix = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(mins).padStart(2, "0")} ${suffix}`;
}
function clampHalfLife(value) {
  if (!Number.isFinite(value))
    return EFSA_HALF_LIFE_TYPICAL_H;
  const clamped = Math.min(MAX_HALF_LIFE_H, Math.max(MIN_HALF_LIFE_H, value));
  return Math.round(clamped / HALF_LIFE_STEP_H) * HALF_LIFE_STEP_H;
}
function isBedtimeClock(value) {
  return typeof value === "string" && BEDTIME_OPTIONS.includes(value);
}
function parseBedtimeCap(raw) {
  const num = typeof raw === "number" ? raw : Number(raw);
  if (BEDTIME_CAP_OPTIONS.includes(num)) {
    return num;
  }
  return DEFAULT_BEDTIME_CAP_MG;
}
function calculateRemainingMg(drinks, targetDayMinutes, halfLifeHours) {
  const h = clampHalfLife(halfLifeHours);
  return drinks.reduce((sum, drink) => {
    const preset = getDrinkPreset(drink.presetId);
    if (!preset || preset.mg <= 0)
      return sum;
    const drinkMin = clockToDayMinutes(drink.time);
    const elapsedHours = (targetDayMinutes - drinkMin) / 60;
    if (elapsedHours < 0)
      return sum;
    return sum + preset.mg * 0.5 ** (elapsedHours / h);
  }, 0);
}
function buildDecaySeries(drinks, halfLifeHours) {
  const stepCount = MINUTES_PER_DAY / TIMELINE_STEP_MINUTES + 1;
  return Array.from({ length: stepCount }, (_, index) => {
    const dayMinutes = DAY_START_MINUTES + index * TIMELINE_STEP_MINUTES;
    const clock24 = minutesToClock24(dayMinutes);
    return {
      dayMinutes,
      clock24,
      clock12: formatClock12(dayMinutes),
      fastMg: Math.round(calculateRemainingMg(drinks, dayMinutes, EFSA_HALF_LIFE_FAST_H) * 10) / 10,
      selectedMg: Math.round(calculateRemainingMg(drinks, dayMinutes, halfLifeHours) * 10) / 10,
      slowMg: Math.round(calculateRemainingMg(drinks, dayMinutes, EFSA_HALF_LIFE_SLOW_H) * 10) / 10
    };
  });
}
function calculateBedtimeSummary(drinks, bedtime, halfLifeHours) {
  const bedtimeDayMinutes = clockToDayMinutes(bedtime);
  const totalIntakeMg = drinks.reduce((sum, item) => sum + (getDrinkPreset(item.presetId)?.mg ?? 0), 0);
  const drinksAfterBedtime = drinks.filter((item) => {
    const preset = getDrinkPreset(item.presetId);
    return Boolean(preset && preset.mg > 0 && clockToDayMinutes(item.time) > bedtimeDayMinutes);
  }).length;
  const selectedMg = Math.round(calculateRemainingMg(drinks, bedtimeDayMinutes, halfLifeHours));
  const fastMg = Math.round(calculateRemainingMg(drinks, bedtimeDayMinutes, EFSA_HALF_LIFE_FAST_H));
  const slowMg = Math.round(calculateRemainingMg(drinks, bedtimeDayMinutes, EFSA_HALF_LIFE_SLOW_H));
  const candidateMinutes = drinks.map((item) => clockToDayMinutes(item.time));
  const peakCandidate = candidateMinutes.reduce((best, minute) => {
    const mg = calculateRemainingMg(drinks, minute, halfLifeHours);
    return mg > best.mg ? { mg, minute } : best;
  }, { mg: 0, minute: DAY_START_MINUTES });
  return {
    bedtime,
    bedtimeDayMinutes,
    totalIntakeMg,
    selectedMg,
    fastMg,
    slowMg,
    peakMg: Math.round(peakCandidate.mg),
    peakClock12: formatClock12(peakCandidate.minute),
    drinksAfterBedtime
  };
}
function computeSingleCutoff(mg, bedtimeDayMinutes, halfLifeHours, capMg) {
  if (mg <= 0) {
    return {
      hoursBeforeBed: 0,
      cutoffClock24: null,
      cutoffClock12: "Anytime (0 mg)",
      anytime: true,
      exceedsDay: false
    };
  }
  if (mg <= capMg) {
    return {
      hoursBeforeBed: 0,
      cutoffClock24: minutesToClock24(bedtimeDayMinutes),
      cutoffClock12: `Anytime (≤${capMg} mg)`,
      anytime: true,
      exceedsDay: false
    };
  }
  const h = clampHalfLife(halfLifeHours);
  const exactHours = h * Math.log2(mg / capMg);
  if (exactHours >= 24) {
    return {
      hoursBeforeBed: Math.round(exactHours * 10) / 10,
      cutoffClock24: null,
      cutoffClock12: ">24 h before bed",
      anytime: false,
      exceedsDay: true
    };
  }
  const requiredMinutes = Math.ceil(exactHours * 60);
  const cutoffMinutes = bedtimeDayMinutes - requiredMinutes;
  return {
    hoursBeforeBed: Math.round(exactHours * 10) / 10,
    cutoffClock24: minutesToClock24(cutoffMinutes),
    cutoffClock12: formatClock12(cutoffMinutes),
    anytime: false,
    exceedsDay: false
  };
}
function calculateDrinkCutoff(preset, bedtime, halfLifeHours, capMg) {
  const bedtimeDayMinutes = clockToDayMinutes(bedtime);
  const selected = computeSingleCutoff(preset.mg, bedtimeDayMinutes, halfLifeHours, capMg);
  const fast = computeSingleCutoff(preset.mg, bedtimeDayMinutes, EFSA_HALF_LIFE_FAST_H, capMg);
  const slow = computeSingleCutoff(preset.mg, bedtimeDayMinutes, EFSA_HALF_LIFE_SLOW_H, capMg);
  return {
    preset,
    hoursBeforeBed: selected.hoursBeforeBed,
    cutoffClock24: selected.cutoffClock24,
    cutoffClock12: selected.cutoffClock12,
    fastCutoffClock12: fast.cutoffClock12,
    slowCutoffClock12: slow.cutoffClock12,
    anytime: selected.anytime,
    exceedsDay: selected.exceedsDay
  };
}
function buildCutoffTable(bedtime, halfLifeHours, capMg) {
  return HALF_LIFE_DRINK_PRESETS.map((preset) => calculateDrinkCutoff(preset, bedtime, halfLifeHours, capMg));
}
var SWAP_TARGET_IDS = ["matcha-usucha", "genmaicha", "mugicha"];
function calculateAfternoonSwaps(drinks, bedtime, halfLifeHours, capMg) {
  const bedtimeMin = clockToDayMinutes(bedtime);
  const eligible = drinks.map((drink) => ({
    drink,
    preset: getDrinkPreset(drink.presetId),
    dayMin: clockToDayMinutes(drink.time)
  })).filter((item) => Boolean(item.preset && item.preset.mg > 0 && item.dayMin <= bedtimeMin)).sort((a, b) => b.dayMin - a.dayMin);
  const afternoon = eligible.find((item) => item.dayMin >= 12 * 60);
  const target = afternoon ?? eligible[0];
  if (!target)
    return null;
  const originalBedtimeMg = Math.round(calculateRemainingMg(drinks, bedtimeMin, halfLifeHours));
  const options = SWAP_TARGET_IDS.map((targetId) => {
    const targetPreset = getDrinkPreset(targetId);
    if (!targetPreset)
      throw new Error(`Missing swap preset ${targetId}`);
    const swappedDrinks = drinks.map((item) => item.id === target.drink.id ? { ...item, presetId: targetPreset.id } : item);
    const swappedBedtimeMg = Math.round(calculateRemainingMg(swappedDrinks, bedtimeMin, halfLifeHours));
    const swappedFastMg = Math.round(calculateRemainingMg(swappedDrinks, bedtimeMin, EFSA_HALF_LIFE_FAST_H));
    const swappedSlowMg = Math.round(calculateRemainingMg(swappedDrinks, bedtimeMin, EFSA_HALF_LIFE_SLOW_H));
    return {
      targetPreset,
      originalBedtimeMg,
      swappedBedtimeMg,
      savedMg: originalBedtimeMg - swappedBedtimeMg,
      swappedFastMg,
      swappedSlowMg,
      meetsCap: swappedBedtimeMg <= capMg
    };
  });
  return {
    replacedDrink: target.drink,
    replacedPreset: target.preset,
    options
  };
}
function createDefaultHalfLifeState() {
  const first = SCHEDULE_PRESETS[0];
  return {
    bedtime: first.bedtime,
    halfLifeHours: first.halfLifeHours,
    capMg: first.capMg,
    drinks: first.drinks.map((drink, index) => ({
      id: `drink-${index + 1}`,
      presetId: drink.presetId,
      time: drink.time
    }))
  };
}
function serializeHalfLifeDrinks(drinks) {
  return drinks.slice(0, MAX_SCHEDULE_DRINKS).filter((drink) => Boolean(getDrinkPreset(drink.presetId)) && isValidClock(drink.time)).map((drink) => `${drink.presetId}@${drink.time}`).join(",");
}
function parseHalfLifeDrinks(raw) {
  if (!raw)
    return [];
  return raw.split(",").slice(0, MAX_SCHEDULE_DRINKS).map((part, index) => {
    const [presetId, time] = part.trim().split("@");
    if (!presetId || !time || !getDrinkPreset(presetId) || !isValidClock(time))
      return null;
    return {
      id: `url-${index + 1}`,
      presetId,
      time
    };
  }).filter((item) => item !== null);
}
function serializeHalfLifeQuery(state) {
  const params = new URLSearchParams;
  params.set("bed", state.bedtime);
  params.set("hl", String(clampHalfLife(state.halfLifeHours)));
  params.set("cap", String(state.capMg));
  const encodedDrinks = serializeHalfLifeDrinks(state.drinks);
  if (encodedDrinks)
    params.set("drinks", encodedDrinks);
  return params.toString();
}
function parseHalfLifeQuery(input) {
  const fallback = createDefaultHalfLifeState();
  const rawBed = input.get("bed");
  const bedtime = isBedtimeClock(rawBed) ? rawBed : fallback.bedtime;
  const rawHl = input.get("hl");
  const parsedHl = rawHl !== null && rawHl.trim() !== "" ? Number(rawHl) : Number.NaN;
  const halfLifeHours = Number.isFinite(parsedHl) ? clampHalfLife(parsedHl) : fallback.halfLifeHours;
  const capMg = parseBedtimeCap(input.get("cap"));
  const parsedDrinks = parseHalfLifeDrinks(input.get("drinks"));
  return {
    bedtime,
    halfLifeHours,
    capMg,
    drinks: parsedDrinks.length > 0 ? parsedDrinks : fallback.drinks
  };
}
function escapeIcsText(text) {
  return text.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}
function foldIcsLine(line) {
  if (line.length <= 73)
    return line;
  const chunks = Array.from({ length: Math.ceil(line.length / 73) }, (_, index) => line.slice(index * 73, index * 73 + 73));
  return chunks.join(`\r
 `);
}
function formatIcsUtcStamp(date) {
  return `${date.toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`;
}
function formatIcsLocalDateTime(date, hours, minutes) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  const hh = String(hours).padStart(2, "0");
  const mm = String(minutes).padStart(2, "0");
  return `${y}${m}${d}T${hh}${mm}00`;
}
function buildCutoffReminderIcs({
  preset,
  bedtime,
  halfLifeHours,
  capMg,
  now = new Date,
  calculatorUrl = `https://www.prefecturestea.com${CAFFEINE_HALF_LIFE_PATH}`
}) {
  const cutoff = calculateDrinkCutoff(preset, bedtime, halfLifeHours, capMg);
  const fallbackClock24 = minutesToClock24(clockToDayMinutes(bedtime) - DRAKE_SLEEP_STUDY_HOURS * 60);
  const clock24 = cutoff.cutoffClock24 ?? fallbackClock24;
  const startTotal = parseClockToMinutes(clock24) ?? 15 * 60;
  const endTotal = (startTotal + 15) % MINUTES_PER_DAY;
  const startHours = Math.floor(startTotal / 60);
  const startMins = startTotal % 60;
  const endHours = Math.floor(endTotal / 60);
  const endMins = endTotal % 60;
  const startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, startHours, startMins, 0, 0);
  const endDate = endTotal < startTotal ? new Date(now.getFullYear(), now.getMonth(), now.getDate() + 2, endHours, endMins, 0, 0) : startDate;
  const summary = `Caffeine cutoff: finish ${preset.shortName} (${preset.mg} mg) for ${formatClock12(bedtime)} bed`;
  const description = [
    `Target: <=${capMg} mg remaining at ${formatClock12(bedtime)} bedtime (${clampHalfLife(halfLifeHours)} h half-life model).`,
    `Evening caffeine-free swap: Mugicha (roasted barley tea, 0 mg) or Sobacha (buckwheat tea, 0 mg).`,
    `Model estimate only, not medical advice. Calculator: ${calculatorUrl}`
  ].join(`
`);
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Prefectures Tea//Caffeine Half-Life Cutoff Reminder//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:caffeine-cutoff-${preset.id}-${bedtime.replace(":", "")}-${capMg}mg@prefecturestea.com`,
    `DTSTAMP:${formatIcsUtcStamp(now)}`,
    `DTSTART:${formatIcsLocalDateTime(startDate, startHours, startMins)}`,
    `DTEND:${formatIcsLocalDateTime(endDate, endHours, endMins)}`,
    "RRULE:FREQ=DAILY",
    "TRANSP:TRANSPARENT",
    `SUMMARY:${escapeIcsText(summary)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `URL:${calculatorUrl}`,
    "BEGIN:VALARM",
    "TRIGGER:PT0S",
    "ACTION:DISPLAY",
    `DESCRIPTION:${escapeIcsText(`Last call for ${preset.shortName} before ${formatClock12(bedtime)} bedtime`)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
    ""
  ].map(foldIcsLine).join(`\r
`);
}
function buildTextSummary(state, shareUrl) {
  const summary = calculateBedtimeSummary(state.drinks, state.bedtime, state.halfLifeHours);
  const swaps = calculateAfternoonSwaps(state.drinks, state.bedtime, state.halfLifeHours, state.capMg);
  const drinkLines = state.drinks.map((item) => {
    const preset = getDrinkPreset(item.presetId);
    if (!preset)
      return null;
    return `- ${formatClock12(item.time)}: ${preset.name} (~${preset.mg} mg)`;
  }).filter((line) => line !== null);
  const status = summary.selectedMg <= state.capMg ? `Under your ${state.capMg} mg bedtime ceiling` : `${summary.selectedMg - state.capMg} mg above your ${state.capMg} mg bedtime ceiling`;
  const swapLine = swaps ? `Swap ${formatClock12(swaps.replacedDrink.time)} ${swaps.replacedPreset.shortName} -> Mugicha (0 mg): saves ${swaps.options.find((o) => o.targetPreset.id === "mugicha")?.savedMg ?? 0} mg at bedtime.` : null;
  return [
    `Caffeine Half-Life Schedule (${formatClock12(state.bedtime)} bedtime · ${clampHalfLife(state.halfLifeHours)} h half-life)`,
    ...drinkLines,
    `Total daily caffeine: ~${summary.totalIntakeMg} mg`,
    `Estimated remaining at ${formatClock12(state.bedtime)}: ~${summary.selectedMg} mg (EFSA 2–8 h range: ${summary.fastMg}–${summary.slowMg} mg) — ${status}.`,
    ...swapLine ? [swapLine] : [],
    `Calculator: ${shareUrl}`
  ].join(`
`);
}
var HALF_LIFE_FAQ = [
  {
    q: "What is the average half-life of caffeine in healthy adults?",
    a: "The European Food Safety Authority (EFSA, 2015) puts the average caffeine elimination half-life in healthy adults at about 4 hours, with a typical range of 2 to 8 hours. After one half-life, half the caffeine remains; after two half-lives (8 hours at the 4-hour average), about a quarter remains."
  },
  {
    q: "How much caffeine is left at bedtime after a 2 PM matcha vs coffee?",
    a: "Assuming a 4-hour half-life and an 11:00 PM bedtime (9 hours later), a 2:00 PM 2 g bowl of matcha (64 mg) leaves about 13 mg (EFSA 2–8 h range: 3–29 mg), an 8 fl oz drip coffee (95 mg) leaves about 20 mg (4–44 mg), and a 16 oz cafe cold brew (205 mg) leaves about 43 mg (9–94 mg)."
  },
  {
    q: "Why can my personal caffeine half-life be faster or slower than 4 hours?",
    a: "Liver enzymes clear most caffeine, so factors that change liver enzyme activity shift your half-life. Knutti et al. (1982) measured an average half-life of ~10.5 hours in the last 4 weeks of pregnancy compared with ~3 hours in non-pregnant women. Harvard T.H. Chan School of Public Health notes oral contraceptives slow breakdown while smoking speeds it up, and liver disease can markedly prolong clearance."
  },
  {
    q: "Does hojicha keep you awake if you drink it at night?",
    a: "It can if you are sensitive. Japan’s MAFF lists brewed hojicha at about 20 mg per 100 ml (~40 mg per 200 ml cup), the same reference rate as hot sencha. At a 4-hour half-life, a 7:00 PM cup still leaves about 20 mg at 11:00 PM. For a zero-caffeine roasted evening tea, choose plain mugicha (barley tea) or sobacha (buckwheat tea)."
  },
  {
    q: "What does sleep research say about stopping caffeine 6 hours before bed?",
    a: "In a 2013 Journal of Clinical Sleep Medicine study (Drake et al.), 400 mg of caffeine taken 6 hours before bedtime still reduced objectively monitored total sleep time by more than an hour, even when participants did not notice it in sleep diaries. EFSA also notes that a single 100 mg dose close to bedtime may affect sleep duration and patterns in some adults."
  },
  {
    q: "Is this caffeine half-life calculator medical advice?",
    a: "No. This tool uses a simplified exponential decay model assuming immediate absorption and a single fixed half-life. Real absorption takes 15–45 minutes, brew strength varies, and pregnancy, medications, or medical conditions can change how you process caffeine. Consult a clinician for personal guidance."
  }
];
export {
  BEDTIME_CAP_OPTIONS,
  BEDTIME_OPTIONS,
  CAFFEINE_HALF_LIFE_EMBED_PATH,
  CAFFEINE_HALF_LIFE_PATH,
  CUTOFF_ICS_FILENAME,
  DAY_START_MINUTES,
  DEFAULT_BEDTIME,
  DEFAULT_BEDTIME_CAP_MG,
  DRAKE_SLEEP_STUDY_HOURS,
  EFSA_HALF_LIFE_FAST_H,
  EFSA_HALF_LIFE_SLOW_H,
  EFSA_HALF_LIFE_TYPICAL_H,
  EFSA_SLEEP_SENSITIVITY_MG,
  EMBED_HALF_LIFE_PRESETS,
  HALF_LIFE_CATEGORY_LABELS,
  HALF_LIFE_CITATIONS,
  HALF_LIFE_DRINK_PRESETS,
  HALF_LIFE_FAQ,
  HALF_LIFE_STEP_H,
  MAX_HALF_LIFE_H,
  MAX_SCHEDULE_DRINKS,
  MINUTES_PER_DAY,
  MIN_HALF_LIFE_H,
  PREGNANCY_LATE_HALF_LIFE_H,
  SCHEDULE_PRESETS,
  TIMELINE_STEP_MINUTES,
  buildCutoffReminderIcs,
  buildCutoffTable,
  buildDecaySeries,
  buildTextSummary,
  calculateAfternoonSwaps,
  calculateBedtimeSummary,
  calculateDrinkCutoff,
  calculateRemainingMg,
  clampHalfLife,
  clockToDayMinutes,
  createDefaultHalfLifeState,
  formatClock12,
  getDrinkPreset,
  isBedtimeClock,
  isValidClock,
  minutesToClock24,
  parseBedtimeCap,
  parseClockToMinutes,
  parseHalfLifeDrinks,
  parseHalfLifeQuery,
  serializeHalfLifeDrinks,
  serializeHalfLifeQuery
};
