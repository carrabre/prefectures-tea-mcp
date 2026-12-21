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

// lib/matcha-calculator.ts
var gramsPerMeasure = { grams: 1, teaspoons: gramsPerTeaspoon, tablespoons: gramsPerTeaspoon * 3 };
var kitchenFractions = new Map([
  ["¼", "1/4"],
  ["½", "1/2"],
  ["¾", "3/4"],
  ["⅓", "1/3"],
  ["⅔", "2/3"],
  ["⅛", "1/8"],
  ["⅜", "3/8"],
  ["⅝", "5/8"],
  ["⅞", "7/8"]
]);
function spoonFraction(raw) {
  const expanded = raw.replace(/[¼½¾⅓⅔⅛⅜⅝⅞]$/u, (glyph) => " " + kitchenFractions.get(glyph)).trim();
  const match = /^(?:(\d+)\s+)?([1-7])\s*[/⁄]\s*([2348])$/u.exec(expanded);
  if (!match || Number(match[2]) >= Number(match[3]))
    return Number.NaN;
  return Number(match[1] ?? 0) + Number(match[2]) / Number(match[3]);
}
function convertMatchaMeasure(input, source, scoopWeight = 1) {
  const raw = input.trim().replace(",", ".");
  const decimal = /^(?:[0-9]+(?:\.[0-9]{0,2})?|\.[0-9]{1,2})$/.test(raw);
  if (!decimal && source === "grams")
    return null;
  const weight = source === "scoops" ? scoopWeight : gramsPerMeasure[source];
  const grams = (decimal ? Number(raw) : spoonFraction(raw)) * weight;
  if (grams <= 0 || !Number.isSafeInteger(Math.round(grams * 100)))
    return null;
  return {
    grams: Number(grams.toFixed(2)),
    scoops: Number((grams / scoopWeight).toFixed(2)),
    teaspoons: Number((grams / gramsPerMeasure.teaspoons).toFixed(3)),
    tablespoons: Number((grams / gramsPerMeasure.tablespoons).toFixed(3))
  };
}
var cupSize = (oz) => ({
  oz,
  ml: Math.round(oz * 29.5735 / 5) * 5
});
var latteCupSizes = [8, 12, 16, 20, 24].map(cupSize);
var icedCardSizes = [10, 12].map(cupSize);
var icedLattePresets = [8, 10, 12, 16, 20, 24].map(cupSize);
var icedCardPath = "/pins/iced-matcha-latte.png";
var MATCHA_MODES = [
  {
    id: "usucha",
    name: "Usucha (Thin Ceremonial)",
    shortName: "Usucha",
    tagline: "Traditional whisked bowl with fine jade crema and crisp umami.",
    usesMilk: false,
    ...usucha,
    waterTempC: 80
  },
  {
    id: "koicha",
    name: "Koicha (Thick Tea)",
    shortName: "Koicha",
    tagline: "A thick, glossy bowl of matcha kneaded slowly until smooth.",
    usesMilk: false,
    ...koicha,
    waterTempC: 78
  },
  {
    id: "iced-latte",
    name: "Iced Matcha Latte",
    shortName: "Iced Latte",
    tagline: "Concentrated warm-whisked matcha shot poured over chilled milk and ice.",
    usesMilk: true,
    defaultVolumeMl: 300,
    minVolumeMl: 180,
    maxVolumeMl: 710,
    baseGramsPerDefault: 3,
    minGrams: 1.5,
    waterTempC: 78,
    whiskingSeconds: 20
  },
  {
    id: "hot-latte",
    name: "Hot Matcha Latte",
    shortName: "Hot Latte",
    tagline: "Balanced matcha base topped with steamed or micro-foamed milk.",
    usesMilk: true,
    defaultVolumeMl: 240,
    minVolumeMl: 150,
    maxVolumeMl: 710,
    baseGramsPerDefault: 2.5,
    minGrams: 1.5,
    waterTempC: 80,
    whiskingSeconds: 20
  },
  {
    id: "cold-whisk",
    name: "Cold-Whisk Matcha Latte",
    shortName: "Cold Whisk",
    tagline: "Whisked straight into chilled milk for sweeter umami and zero hot-water bitterness.",
    usesMilk: true,
    defaultVolumeMl: 200,
    minVolumeMl: 120,
    maxVolumeMl: 350,
    baseGramsPerDefault: 2.5,
    minGrams: 1.5,
    waterTempC: 8,
    whiskingSeconds: 30
  },
  {
    id: "matcha-tonic",
    name: "Sparkling Matcha Tonic",
    shortName: "Matcha Tonic",
    tagline: "Crisp ceremonial matcha shot layered over iced tonic or sparkling mineral water.",
    usesMilk: false,
    defaultVolumeMl: 240,
    minVolumeMl: 150,
    maxVolumeMl: 400,
    baseGramsPerDefault: 2.5,
    minGrams: 1.5,
    waterTempC: 78,
    whiskingSeconds: 20
  }
];
var MATCHA_MILK_INFO = {
  oat: {
    label: "Oat milk",
    pairingNote: "Neutral grain sweetness lifts umami and steams into silky microfoam."
  },
  whole: {
    label: "Whole dairy",
    pairingNote: "Rich butterfat softens brisk catechins for a dessert-like custard mouthfeel."
  },
  almond: {
    label: "Almond milk",
    pairingNote: "Light body lets delicate grassy matcha top notes shine; choose unsweetened barista blends."
  },
  soy: {
    label: "Soy milk",
    pairingNote: "High protein delivers crisp foam and savory richness that echoes traditional wagashi."
  },
  coconut: {
    label: "Coconut milk",
    pairingNote: "Adds tropical roundness; works best iced or in bold-strength lattes."
  }
};
var STRENGTH_MULTIPLIER = {
  mild: 0.75,
  standard: 1,
  bold: 1.25
};
var MAFF_CAFFEINE_MG_PER_G_MATCHA = matchaCaffeinePerGram;
var EXAMPLE_L_THEANINE_MG_PER_G_MATCHA = 17;
function clampRound5(value, min, max) {
  const rounded = Math.round(value / 5) * 5;
  return Math.max(min, Math.min(max, rounded));
}
function getMatchaModeConfig(mode) {
  return MATCHA_MODES.find((item) => item.id === mode) ?? MATCHA_MODES[0];
}
function matchaVolumeForMode(current, next, ml) {
  const { minVolumeMl, maxVolumeMl, defaultVolumeMl } = getMatchaModeConfig(next);
  const comparingLattes = current === "hot-latte" && next === "iced-latte" || current === "iced-latte" && next === "hot-latte";
  return (current === next || comparingLattes) && ml >= minVolumeMl && ml <= maxVolumeMl ? ml : defaultVolumeMl;
}
function matchaDisplayUnits(unit) {
  return {
    formatVol: (ml) => unit === "metric" ? `${ml} ml` : `${mlToOz(ml)} US fl oz`,
    formatTemp: (c) => unit === "metric" ? `${c}°C` : `${cToF(c)}°F`
  };
}
function calculateMatchaRecipe({
  mode,
  volumeMl,
  strength,
  milkType,
  unit = "metric"
}) {
  const config = getMatchaModeConfig(mode);
  const clampedVolume = Math.max(config.minVolumeMl, Math.min(config.maxVolumeMl, volumeMl));
  const mult = STRENGTH_MULTIPLIER[strength === "fixed-2g" ? "standard" : strength];
  const matchaGrams = mode === "usucha" && strength === "fixed-2g" ? 2 : powderGrams(config, clampedVolume, mult);
  const chasakuScoops = Math.max(0.5, Math.round(matchaGrams * 2) / 2);
  const teaspoons = powderTeaspoons(matchaGrams);
  let waterMl = 0;
  let milkMl = 0;
  let iceGrams = 0;
  let tonicMl = 0;
  if (mode === "usucha" || mode === "koicha") {
    waterMl = clampedVolume;
  } else if (mode === "iced-latte") {
    waterMl = clampRound5(clampedVolume * 0.2, 40, 80);
    iceGrams = clampRound5(clampedVolume * 0.25, 45, 140);
    milkMl = Math.max(60, clampedVolume - waterMl - iceGrams);
  } else if (mode === "hot-latte") {
    waterMl = clampRound5(clampedVolume * 0.25, 40, 80);
    milkMl = Math.max(80, clampedVolume - waterMl);
  } else if (mode === "cold-whisk") {
    iceGrams = clampRound5(clampedVolume * 0.2, 30, 90);
    milkMl = Math.max(80, clampedVolume - iceGrams);
  } else if (mode === "matcha-tonic") {
    waterMl = clampRound5(clampedVolume * 0.22, 40, 70);
    iceGrams = clampRound5(clampedVolume * 0.25, 40, 110);
    tonicMl = Math.max(60, clampedVolume - waterMl - iceGrams);
  }
  const caffeineMg = Math.round(matchaGrams * MAFF_CAFFEINE_MG_PER_G_MATCHA);
  const lTheanineMg = Math.round(matchaGrams * EXAMPLE_L_THEANINE_MG_PER_G_MATCHA);
  const milkLabel = MATCHA_MILK_INFO[milkType].label.toLowerCase();
  const steps = buildMatchaSteps({
    unit,
    mode,
    matchaGrams,
    chasakuScoops,
    waterMl,
    waterTempC: config.waterTempC,
    milkMl,
    iceGrams,
    tonicMl,
    milkLabel,
    whiskingSeconds: config.whiskingSeconds
  });
  return {
    modeConfig: config,
    matchaGrams,
    chasakuScoops,
    teaspoons,
    waterMl,
    waterTempC: config.waterTempC,
    milkMl,
    iceGrams,
    tonicMl,
    caffeineMg,
    lTheanineMg,
    whiskingSeconds: config.whiskingSeconds,
    steps
  };
}
function buildMatchaSteps({
  unit,
  mode,
  matchaGrams,
  chasakuScoops,
  waterMl,
  waterTempC,
  milkMl,
  iceGrams,
  tonicMl,
  milkLabel,
  whiskingSeconds
}) {
  const { formatVol, formatTemp } = matchaDisplayUnits(unit);
  const siftStep = `Sift ${matchaGrams} g (${chasakuScoops} chashaku ${chasakuScoops === 1 ? "scoop" : "scoops"}) of matcha into a warmed bowl to eliminate clumps.`;
  if (mode === "usucha") {
    return [
      siftStep,
      `Pour ${formatVol(waterMl)} of ${formatTemp(waterTempC)} water slowly down the side of the bowl.`,
      `Whisk briskly with a bamboo chasen in a tight M/W motion for ${whiskingSeconds} seconds until fine jade microfoam forms, then slow down near the surface to smooth bubbles.`
    ];
  }
  if (mode === "koicha") {
    return [
      siftStep,
      `Add roughly half of the ${formatVol(waterMl)} (${formatTemp(waterTempC)}) water first and gently knead (neri) the matcha into a smooth, lump-free glossy paste.`,
      `Pour in the remaining water and fold slowly with the chasen for ${whiskingSeconds} seconds without whipping air bubbles — koicha should coat the bowl like warm dark chocolate.`
    ];
  }
  if (mode === "iced-latte") {
    return [
      siftStep,
      `Whisk with ${formatVol(waterMl)} of ${formatTemp(waterTempC)} water for ${whiskingSeconds} seconds into a rich, smooth shot.`,
      `Fill a glass with ${iceGrams} g of ice and ${formatVol(milkMl)} of cold ${milkLabel}. The water and milk total ${formatVol(waterMl + milkMl)} before ice.`,
      "Pour the whisked matcha shot gently over the chilled milk to create clean green-and-ivory layers."
    ];
  }
  if (mode === "hot-latte") {
    return [
      siftStep,
      `Whisk with ${formatVol(waterMl)} of ${formatTemp(waterTempC)} water for ${whiskingSeconds} seconds until velvety and frothy.`,
      `Steam or warm ${formatVol(milkMl)} of ${milkLabel} to ${unit === "metric" ? "60–65°C" : "140–149°F"} (do not scald) and froth lightly.`,
      "Pour the steamed milk over your matcha base and serve immediately."
    ];
  }
  if (mode === "cold-whisk") {
    return [
      `Sift ${matchaGrams} g (${chasakuScoops} scoops) of matcha into a bowl and add a ~${formatVol(30)} splash of your cold ${milkLabel} (~${formatTemp(waterTempC)}).`,
      `Whisk into a smooth paste, then add the rest of the ${formatVol(milkMl)} cold ${milkLabel} and whisk vigorously for ${whiskingSeconds} seconds.`,
      `Pour over ${iceGrams} g of ice for a naturally sweet, zero-bitterness cold latte.`
    ];
  }
  const yuzuMl = clampRound5(tonicMl * 15 / 125, 5, 30);
  return [
    siftStep,
    `Whisk with ${formatVol(waterMl)} of ${formatTemp(waterTempC)} water for ${whiskingSeconds} seconds into a concentrated shot.`,
    `Fill a tall glass with ${iceGrams} g of ice and ${formatVol(tonicMl)} of chilled tonic or sparkling water. For a yuzu mocktail, use ${formatVol(yuzuMl)} of yuzu juice and ${formatVol(tonicMl - yuzuMl)} of tonic instead.`,
    "Float the whisked matcha slowly over the back of a spoon so the carbonation stays crisp."
  ];
}
var matchaMeasuringCups = {
  id: "matcha-measuring-cups",
  q: "What are the matcha measurements in cups?",
  a: "For one hot matcha latte, whisk 2.5 g of matcha (about 1¼ level teaspoons) with ¼ cup of warm water (60 ml). Add ¾ cup of warm milk (180 ml). For two lattes, use 5 g of matcha, ½ cup of water and 1½ cups of milk. These recipes count a cup as 240 ml. For a plain bowl without milk, whisk 2 g of matcha with ¼ cup plus 2 teaspoons of water (70 ml).",
  preset: "/matcha-ratio-calculator?mode=hot-latte&ml=240#calculator",
  action: "Adjust the one-cup hot latte"
};
var matchaShot = {
  id: "matcha-shot",
  q: "How do I make a matcha shot for a latte?",
  a: "For one 300 ml iced latte, sift 3 g of matcha into a bowl. Add 60 ml of water at 78°C (172°F) and whisk for 20 seconds. That makes a matcha concentrate at a ratio of 1 g of powder to 20 ml of water. Pour it over 165 ml of cold milk and 75 g of ice, then stir.",
  preset: "/matcha-ratio-calculator?mode=iced-latte&ml=300#calculator",
  action: "Adjust the 300 ml iced latte"
};
var coldWhisk = {
  id: "cold-whisk",
  q: "How does cold whisking differ from whisking matcha in warm water?",
  a: "For a 200 ml cold-whisk latte, use 2.5 g of matcha, 160 ml of cold milk and 40 g of ice. This version uses no water. Sift the powder, then whisk it into a paste with 30 ml of the milk. Add the remaining 130 ml and whisk for 30 seconds before pouring over ice. Choose the warm-water method if you want to taste the matcha before adding milk.",
  preset: "/matcha-ratio-calculator?mode=cold-whisk&ml=200#calculator",
  action: "Adjust the 200 ml cold-whisk latte"
};
function lemonadeAmounts(glasses) {
  return { grams: 2 * glasses, waterMl: 30 * glasses, lemonadeMl: 180 * glasses };
}
var matchaLemonade = {
  id: "matcha-lemonade",
  q: "Iced matcha lemonade ratios",
  a: "For one glass, whisk 2 g of matcha with 30 ml of water and pour over 180 ml of chilled lemonade. Start with ready-to-drink lemonade. Pure lemon juice would make the drink too sour."
};
var matchaTonic = {
  id: "matcha-tonic",
  q: "How do I make a matcha tonic or a yuzu matcha mocktail?",
  a: "For one 240 ml drink including ice, whisk 2.5 g of sifted matcha with 55 ml of water at 78°C (172°F) for 20 seconds. Put 60 g of ice in a tall glass and pour in 125 ml of chilled tonic water. For an unsweetened sparkling matcha soda, use plain sparkling water instead. Slowly pour the matcha over the back of a spoon onto the bubbles. For a yuzu matcha mocktail, use 15 ml (1 tablespoon) of yuzu juice and 110 ml of tonic in place of the 125 ml of tonic. Pour the juice over the ice first.",
  preset: "/matcha-ratio-calculator?mode=matcha-tonic&ml=240#calculator",
  action: "Adjust the 240 ml matcha tonic"
};
var wateryLatte = {
  id: "watery-latte",
  q: "Why does my matcha latte taste watery or mostly like milk?",
  a: "Taste it before adding ice. If the milk already hides the tea, try two small glasses. Whisk 3 g of matcha with 60 ml of warm water, stir and divide evenly. Add 60 ml of cold milk to one glass and 80 ml to the other. Taste both. For your next full drink, use 120 ml of milk if you preferred the first glass or 160 ml if you preferred the second. If the flavor fades only as the ice melts, chill the glass and milk first."
};
function standardLatte(volumeMl, mode) {
  return calculateMatchaRecipe({ volumeMl, mode, strength: "standard", milkType: "oat" });
}
function lattesFromGrams(grams) {
  if (!Number.isFinite(grams) || grams < 2 || grams > 6)
    return null;
  return ["hot-latte", "iced-latte"].map((mode) => {
    const config = getMatchaModeConfig(mode);
    const ml = clampRound5(grams * config.defaultVolumeMl / config.baseGramsPerDefault, config.minVolumeMl, config.maxVolumeMl);
    const { matchaGrams, waterMl, milkMl, iceGrams } = standardLatte(ml, mode);
    return {
      mode,
      ml,
      matchaGrams,
      waterMl,
      milkMl,
      iceGrams,
      href: `/matcha-ratio-calculator?mode=${mode}&ml=${ml}#calculator`
    };
  });
}
var metricLattes = [200, 250, 300, 350, 400, 450, 500].map((ml) => ({
  ml,
  hot: standardLatte(ml, "hot-latte"),
  iced: standardLatte(ml, "iced-latte")
}));
var hotMilkLattes = [270, 330, 380, 430, 480, 530, 580].map((ml) => {
  const { milkMl, waterMl, matchaGrams } = standardLatte(ml, "hot-latte");
  return { ml, milkMl, waterMl, matchaGrams };
});
var drinkNote = "Use the full drink size, including ice. For example, a 500 ml iced latte includes 80 ml of water, 295 ml of milk and 125 g of ice.";
var milkNote = "Whisk the powder into warm water before adding the milk. To split 500 ml of milk between two cups, make two 330 ml lattes using 6.8 g of matcha and 160 ml of water in total.";
var matchaCalculatorFaq = [
  {
    id: "metric-latte",
    q: "How much milk and matcha do I need for a 200 to 500 ml latte?",
    note: drinkNote,
    a: metricLattes.map(({ ml, hot, iced }) => `For a ${ml} ml latte, use ${hot.matchaGrams} g hot or ${iced.matchaGrams} g iced. Add ${hot.milkMl} ml of milk for hot or ${iced.milkMl} ml for iced. Whisk with ${hot.waterMl} ml of water for hot or ${iced.waterMl} ml for iced. Use ${iced.iceGrams} g of ice for the iced version.`).join(" ") + " " + drinkNote
  },
  {
    id: "matcha-milk",
    q: "How much matcha should I use for 200 to 500 ml of milk?",
    note: milkNote,
    a: hotMilkLattes.map(({ milkMl, matchaGrams, waterMl }) => `For ${milkMl} ml of milk, use ${matchaGrams} g of matcha and ${waterMl} ml of water.`).join(" ") + " " + milkNote
  },
  matchaMeasuringCups,
  matchaShot,
  coldWhisk,
  matchaTonic,
  wateryLatte,
  {
    id: "matcha-supply",
    q: "How long does a 30 g tin of matcha last?",
    a: "At one drink a day, a 30 g tin lasts 15 days for 2 g bowls, 12 days for 2.5 g hot lattes or 10 days for 3 g iced lattes. At five drinks a week, that is three weeks of bowls or two weeks of iced lattes. Divide your tin weight by the grams per drink and round down to count full servings."
  },
  {
    id: "matcha-price",
    q: "How much does matcha powder cost per gram, ounce or kg?",
    a: "Divide the tin price by the net weight in grams. For example, a $24 tin of 30 g costs $0.80 per gram, or $22.68 per ounce. An $18 tin of 20 g costs $0.90 per gram, or $25.51 per ounce. To compare either tin with a bulk bag, multiply the price per gram by 1,000. The 30 g tin works out to $800 per kg and the 20 g tin to $900 per kg. The larger tin saves $0.20 per 2 g bowl. One ounce of powder weighs about 28.35 g. Fluid ounces measure the drink."
  },
  {
    q: "How much does matcha cost per cup?",
    a: "Multiply the price per gram by the grams in your drink. At $0.80 per gram, a 2 g bowl costs $1.60. A hot latte uses $2 of matcha (2.5 g) and $0.72 of milk (180 ml at $4 per liter), bringing the total to $2.72."
  },
  {
    q: "What is the standard matcha-to-water ratio for usucha vs koicha?",
    a: "Usucha (thin tea) typically uses 2 g (2 bamboo chashaku scoops) of matcha whisked into 70 ml of 75–80°C water. Koicha (thick tea) doubles the powder and halves the water — about 4 g kneaded slowly into 35 ml of water. Knead for about 45 seconds, stopping when the tea looks smooth and glossy."
  },
  {
    q: "How many grams of matcha are in one chashaku scoop or teaspoon?",
    a: "The recipes use about 2 g per level US teaspoon and 1 g per bamboo scoop. The converter also lets you try 0.75 g per scoop. To check your own chashaku, put a bowl on a scale, zero it, add four scoops and divide the weight by four."
  },
  {
    q: "Which milk pairs best with a matcha latte?",
    a: "Try whole milk for a rich latte, oat milk for a little grain sweetness or unsweetened soy for a less sweet cup. To compare two milks, whisk 2 g of matcha with 60 ml of water, divide it evenly between two cups and add 90 ml of a different milk to each. Taste both before adding syrup."
  },
  {
    id: "matcha-caffeine",
    q: "How much caffeine and L-theanine are in a serving of matcha?",
    a: "A 2 g bowl has about 64 mg of caffeine using Japan’s MAFF figure of 32 mg per gram of powder. A 3 g iced latte has about 96 mg. L-theanine varies across matcha powders. At the calculator’s example rate of 17 mg per gram, the 2 g bowl would contain 34 mg of L-theanine."
  }
];
export {
  EXAMPLE_L_THEANINE_MG_PER_G_MATCHA,
  MAFF_CAFFEINE_MG_PER_G_MATCHA,
  MATCHA_MILK_INFO,
  MATCHA_MODES,
  calculateMatchaRecipe,
  coldWhisk,
  convertMatchaMeasure,
  getMatchaModeConfig,
  hotMilkLattes,
  icedCardPath,
  icedCardSizes,
  icedLattePresets,
  latteCupSizes,
  lattesFromGrams,
  lemonadeAmounts,
  matchaCalculatorFaq,
  matchaDisplayUnits,
  matchaLemonade,
  matchaMeasuringCups,
  matchaShot,
  matchaTonic,
  matchaVolumeForMode,
  metricLattes,
  wateryLatte
};
