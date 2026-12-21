// Generated snapshot of the open data and calculators behind https://www.prefecturestea.com (2026-12-20).
// Data: MAFF (農林水産省), MEXT (文部科学省), EFSA, USDA FoodData Central and the cited studies. Do not edit by hand.
// lib/tea-area-data.ts
var teaAreaPrefectures = [
  ["Hokkaido", "北海道", "-", "x"],
  ["Aomori", "青森", "x", 0],
  ["Iwate", "岩手", 3, 0],
  ["Miyagi", "宮城", 14, 3],
  ["Akita", "秋田", "x", 1],
  ["Yamagata", "山形", "x", 0],
  ["Fukushima", "福島", 1, "-"],
  ["Ibaraki", "茨城", 347, 249],
  ["Tochigi", "栃木", 20, 13],
  ["Gunma", "群馬", 8, 8],
  ["Saitama", "埼玉", 825, 642],
  ["Chiba", "千葉", 185, 155],
  ["Tokyo", "東京", 120, 104],
  ["Kanagawa", "神奈川", 229, 207],
  ["Niigata", "新潟", 22, 21],
  ["Toyama", "富山", "x", 0],
  ["Ishikawa", "石川", 4, 4],
  ["Fukui", "福井", 2, 2],
  ["Yamanashi", "山梨", 102, 80],
  ["Nagano", "長野", 52, 45],
  ["Gifu", "岐阜", 592, 404],
  ["Shizuoka", "静岡", 15200, 11100],
  ["Aichi", "愛知", 500, 383],
  ["Mie", "三重", 2710, 2570],
  ["Shiga", "滋賀", 545, 270],
  ["Kyoto", "京都", 1560, 1510],
  ["Osaka", "大阪", "-", "…"],
  ["Hyogo", "兵庫", 83, 42],
  ["Nara", "奈良", 654, 539],
  ["Wakayama", "和歌山", 26, 22],
  ["Tottori", "鳥取", 10, 8],
  ["Shimane", "島根", 182, 118],
  ["Okayama", "岡山", 120, 83],
  ["Hiroshima", "広島", 21, 15],
  ["Yamaguchi", "山口", 70, 46],
  ["Tokushima", "徳島", 217, 119],
  ["Kagawa", "香川", 27, 14],
  ["Ehime", "愛媛", 121, 61],
  ["Kochi", "高知", 269, 128],
  ["Fukuoka", "福岡", 1540, 1420],
  ["Saga", "佐賀", 705, 552],
  ["Nagasaki", "長崎", 725, 611],
  ["Kumamoto", "熊本", 1170, 892],
  ["Oita", "大分", 471, 429],
  ["Miyazaki", "宮崎", 1330, 987],
  ["Kagoshima", "鹿児島", 8360, 8000],
  ["Okinawa", "沖縄", 24, 16]
];

// lib/tea-expiration.ts
var REIWA_REFERENCE_TABLE = Array.from({ length: 12 }, (_, index) => {
  const reiwaYear = index + 1;
  const year = 2018 + reiwaYear;
  return {
    code: `R${reiwaYear}`,
    kanji: `令和${reiwaYear === 1 ? "元" : reiwaYear}年`,
    gregorianYear: year,
    exampleStamp: `R${reiwaYear}.10.15`,
    convertedExample: `October 15, ${year}`
  };
});

// lib/tea-label-decoder.ts
var TEA_LABEL_CATEGORY_LABELS = {
  harvest: "Harvest & Flush",
  "tea-type": "Tea Style & Grade",
  processing: "Steaming & Finishing",
  "origin-quality": "Origin & Quality Seals",
  cultivar: "Tea Cultivars",
  package: "Back of pack"
};
var teaLabelTerms = [
  {
    id: "ichibancha",
    aliases: ["first harvest", "first flush", "1st flush", "first picking"],
    kanji: "一番茶",
    kana: "いちばんちゃ",
    romaji: "Ichibancha",
    english: "First flush (spring harvest)",
    category: "harvest",
    meaning: "The year's first spring harvest picked after winter dormancy, naturally richest in sweet L-theanine amino acids and fresh aroma.",
    buyingTip: "Prioritize 一番茶 on sencha, fukamushi, gyokuro, and ceremonial matcha pouches whenever you want peak sweetness and low bitterness.",
    guideHref: "/learn/japanese-tea-harvest-seasons"
  },
  {
    id: "shincha",
    kanji: "新茶",
    kana: "しんちゃ",
    romaji: "Shincha",
    english: "New tea of the spring season",
    category: "harvest",
    meaning: "Freshly packed earliest first-flush ichibancha released right after spring picking (late March in Kagoshima through May in Uji/Shizuoka).",
    buyingTip: "Drink within a few weeks of opening (at most about 1–2 months), and steep slightly cooler (~70°C / 158°F) to bring out the tender spring aroma.",
    guideHref: "/learn/what-is-shincha"
  },
  {
    id: "nibancha",
    aliases: ["second harvest", "second flush", "2nd flush", "second picking"],
    kanji: "二番茶",
    kana: "にばんちゃ",
    romaji: "Nibancha",
    english: "Second flush (summer harvest)",
    category: "harvest",
    meaning: "Leaves harvested roughly 45 days after first flush in June–July; higher sun exposure yields more catechins and a brisker, crisper cup.",
    buyingTip: "Great everyday value for iced green tea or brisk afternoon sencha, though less sweet and umami-dense than ichibancha.",
    guideHref: "/learn/japanese-tea-harvest-seasons"
  },
  {
    id: "shuto-bancha",
    kanji: "秋冬番茶",
    kana: "しゅうとうばんちゃ",
    romaji: "Shuto Bancha",
    english: "Autumn/winter late-harvest tea",
    category: "harvest",
    meaning: "A late harvest of mature tea leaves. In Shizuoka, growers often pick this crop in autumn, around October.",
    buyingTip: "秋冬 describes the harvest season. Check the packet for ほうじ茶 if you want roasted tea.",
    guideHref: "/learn/what-is-bancha"
  },
  {
    id: "kuradashi",
    kanji: "蔵出し",
    kana: "くらだし",
    romaji: "Kuradashi",
    english: "Cellar-aged autumn release tea",
    category: "harvest",
    meaning: "Spring first-flush leaves cold-stored in sealed containers until autumn, rounding sharp green edges into a mellow, deeper aroma.",
    buyingTip: "Look for kuradashi releases in September–November when you want spring umami softened into cozy autumn smoothness.",
    guideHref: "/learn/japanese-tea-harvest-seasons"
  },
  {
    id: "sencha",
    kanji: "煎茶",
    kana: "せんちゃ",
    romaji: "Sencha",
    english: "Steamed sun-grown green tea",
    category: "tea-type",
    meaning: "Japan's signature loose leaf green tea: sun-grown shoots steamed promptly after picking and rolled into fine emerald needles.",
    buyingTip: "Check whether the label adds steaming depth (浅蒸し or 深蒸し) and brew around 70–80°C (158–176°F) for 60 seconds.",
    guideHref: "/tea/sencha"
  },
  {
    id: "fukamushi-cha",
    kanji: "深蒸し茶",
    kana: "ふかむしちゃ",
    romaji: "Fukamushi-cha",
    english: "Deep-steamed green tea",
    category: "processing",
    meaning: "Steamed 2–3 times longer (60–120 seconds) than standard sencha, breaking down leaf cells for a cloudy emerald cup with plush sweetness.",
    buyingTip: "Use a fine stainless-steel mesh kyusu strainer and keep the first steep brief (30–45 seconds) so fine particles pour cleanly.",
    guideHref: "/tea/fukamushi-sencha"
  },
  {
    id: "asamushi-cha",
    kanji: "浅蒸し茶",
    kana: "あさむしちゃ",
    romaji: "Asamushi-cha",
    english: "Light-steamed needle green tea",
    category: "processing",
    meaning: "Steamed briefly (~20–30 seconds) so leaves stay whole and glossy, producing a clear pale-gold liquor with crisp floral fragrance.",
    buyingTip: "Choose asamushi when you value delicate top-note aroma and visual clarity in a ceramic kyusu; steep 60–90 seconds.",
    guideHref: "/learn/asamushi-vs-chumushi-vs-fukamushi"
  },
  {
    id: "chumushi-cha",
    kanji: "中蒸し茶",
    kana: "ちゅうむしちゃ",
    romaji: "Chumushi-cha",
    english: "Medium-steamed classic sencha",
    category: "processing",
    meaning: "Steamed for ~30–60 seconds (also called futsumushi), balancing intact needle elegance with rounded sweetness and mild briskness.",
    buyingTip: "An all-purpose daily sencha style that works equally well in ceramic sasame pots and glass infusers.",
    guideHref: "/learn/asamushi-vs-chumushi-vs-fukamushi"
  },
  {
    id: "gyokuro",
    kanji: "玉露",
    kana: "ぎょくろ",
    romaji: "Gyokuro",
    english: "Shade-grown jade dew tea",
    category: "tea-type",
    meaning: "Japan's highest-grade leaf tea, shaded from direct sunlight for 20+ days before harvest to lock in intense savory umami broth.",
    buyingTip: "Requires cool water (50–60°C / 122–140°F) and a small teapot with high leaf ratio; boiling water ruins its sweetness.",
    guideHref: "/tea/gyokuro"
  },
  {
    id: "kabusecha",
    kanji: "かぶせ茶",
    kana: "かぶせちゃ",
    romaji: "Kabusecha",
    english: "Partially shaded green tea",
    category: "tea-type",
    meaning: "Covered with shade netting for roughly 7–14 days before harvest — bridging crisp everyday sencha and brothy gyokuro.",
    buyingTip: "One of the best value upgrades in Japanese tea; brew around 60–70°C (140–158°F) for creamy sweetness.",
    guideHref: "/tea/kabusecha"
  },
  {
    id: "ryokucha",
    kanji: "緑茶",
    kana: "りょくちゃ",
    romaji: "Ryokucha",
    aliases: ["green tea"],
    english: "Green tea",
    category: "tea-type",
    meaning: "A broad name for green tea. You might see it on the ingredients line even when a more specific tea name appears on the front.",
    buyingTip: "Look for the product name near 名称. Check for 煎茶 (sencha) or 抹茶 (matcha) to narrow down the style.",
    guideHref: "/learn/matcha-vs-green-tea"
  },
  {
    id: "gyokuro-powder",
    kanji: "玉露パウダー",
    kana: "ぎょくろパウダー",
    romaji: "Gyokuro paudā",
    english: "Gyokuro powder",
    aliases: ["powdered gyokuro", "ground gyokuro"],
    category: "tea-type",
    meaning: "Ground gyokuro leaves. Gyokuro is rolled before drying. Matcha is ground from unrolled tencha.",
    buyingTip: "Check the packet for powder directions. A steeping time for whole gyokuro leaves won’t apply.",
    guideHref: "/tea/gyokuro#gyokuro-powder",
    source: "https://www.ibicha-tea.shop/view/item/000000000143?category_page_id=ct12"
  },
  {
    id: "powdered-sencha",
    kanji: "粉末煎茶",
    kana: "ふんまつせんちゃ",
    romaji: "Funmatsu sencha",
    english: "Powdered sencha",
    aliases: ["sencha powder", "sencha green tea powder", "powdered sencha green tea", "powdered sencha tea"],
    category: "tea-type",
    meaning: "Sencha leaves are rolled and dried before grinding. Matcha starts with tencha, which dries without rolling.",
    buyingTip: "Look for 煎茶 (sencha) or 抹茶 (matcha) on the packet. 粉末 means powder and can describe several kinds of tea.",
    guideHref: "/learn/matcha-vs-green-tea#matcha-powder",
    source: "https://www.ja-kakegawa.jp/shop/matcha_sencha.php"
  },
  {
    id: "funmatsucha",
    kanji: "粉末茶",
    kana: "ふんまつちゃ",
    romaji: "Funmatsucha",
    aliases: [
      "粉末緑茶",
      "ふんまつりょくちゃ",
      "funmatsu ryokucha",
      "powdered green tea",
      "green tea powder",
      "ground tea",
      "tea powder",
      "powdered tea"
    ],
    english: "Powdered tea",
    category: "tea-type",
    meaning: "Ground tea leaves. 粉末緑茶 means powdered green tea. Those four characters alone leave the type of green tea open.",
    buyingTip: "Stir the powder into water. Tiny particles may settle, so swirl the last sip. Check the name and ingredients for the tea used.",
    guideHref: "/learn/matcha-vs-green-tea",
    source: "https://www.itoen.jp/customer/faq/38948/"
  },
  {
    id: "instant-tea",
    kanji: "インスタントティー",
    kana: "いんすたんとてぃー",
    romaji: "Insutanto tī",
    aliases: [
      "instant tea",
      "instant green tea",
      "instant black tea",
      "instant black tea powder",
      "インスタント紅茶",
      "紅茶エキスパウダー",
      "インスタント緑茶",
      "insutanto ti"
    ],
    english: "Instant tea",
    category: "tea-type",
    meaning: "A producer brews tea and dries the extract to make a soluble powder. 紅茶エキスパウダー means black tea extract powder.",
    buyingTip: "Dissolve it according to the packet. Check the ingredients for any added ground leaf, which can settle in your cup.",
    guideHref: "/learn/how-to-read-japanese-tea-labels",
    source: "https://www.itoen.jp/customer/faq/38948/"
  },
  {
    id: "matcha",
    aliases: ["matcha powder", "抹茶パウダー", "maccha", "maccha powder"],
    kanji: "抹茶",
    kana: "まっちゃ",
    romaji: "Matcha",
    english: "Finely milled tencha",
    category: "tea-type",
    meaning: "Shade-grown tencha leaves deveined and slow-ground into micro-fine powder meant to be whisked directly into water or milk.",
    buyingTip: "Look for 抹茶 as the tea name. If you see 抹茶入り, the product includes matcha as part of a blend.",
    guideHref: "/tea/matcha"
  },
  {
    id: "matcha-latte",
    kanji: "抹茶ラテ",
    kana: "まっちゃらて",
    romaji: "Matcha latte",
    aliases: ["抹茶オレ", "抹茶オーレ", "matcha latte mix", "matcha au lait"],
    english: "Matcha with milk",
    category: "tea-type",
    meaning: "ラテ and オレ describe a milky drink. On a powder packet, check the ingredients to see whether the maker has already added sugar or creamer.",
    buyingTip: "For example, MUJI’s 宇治抹茶ラテ lists sugar and creaming powder before matcha. Its 17 g serving measures the whole mix. Follow the packet directions for the amount of water or milk.",
    guideHref: "/tea/matcha",
    source: "https://www.muji.com/public/media/jp/doc/item/13_4550583992545_00001.pdf"
  },
  {
    id: "milk-ingredients",
    kanji: "乳成分",
    kana: "にゅうせいぶん",
    romaji: "Nyūseibun",
    aliases: ["乳成分を含む", "contains milk ingredients"],
    english: "Milk ingredients",
    category: "package",
    meaning: "乳成分を含む means the product contains milk ingredients. On a latte packet, look for this phrase in parentheses after the creamer or at the end of the ingredient list.",
    buyingTip: "Check the full label on the packet you have. A mix that calls for water can already contain milk.",
    guideHref: "/tea/matcha#matcha-dairy",
    source: "https://agf.ajinomoto.co.jp/product/detail/77037"
  },
  {
    id: "uroncha",
    kanji: "烏龍茶",
    kana: "うーろんちゃ",
    aliases: ["ウーロン茶", "烏龍茶（中国）"],
    romaji: "Ūroncha",
    english: "Oolong tea",
    category: "tea-type",
    meaning: "ウーロン茶 and 烏龍茶 both mean oolong tea. You may see one on the front and the other in the ingredients.",
    buyingTip: "Look for a country in parentheses. Ito En lists 烏龍茶（中国） on its 500 ml bottle, which means the oolong comes from China.",
    guideHref: "/learn/japanese-oolong-tea#oolong-label",
    source: "https://www.itoen.jp/products/41192/"
  },
  {
    id: "per-100-ml",
    kanji: "100ml当たり",
    kana: "ひゃくみりりっとるあたり",
    romaji: "Hyaku miririttoru atari",
    aliases: ["100mlあたり", "表示単位：100ml当たり", "表示単位:100mlあたり", "per 100 ml"],
    english: "Per 100 ml",
    category: "package",
    meaning: "表示単位 gives the amount the figures refer to. When it says 100ml当たり, a 600 ml bottle contains six of those portions.",
    buyingTip: "On Ito En’s Japanese Oi Ocha green tea, カフェイン is caffeine (13 mg per 100 ml) and カテキン is catechins (40 mg per 100 ml). Use the caffeine number for the calculator.",
    guideHref: "/learn/japanese-bottled-tea-guide#bottle-caffeine",
    source: "https://www.itoen.jp/products/45534/"
  },
  {
    id: "caffeine",
    kanji: "カフェイン",
    kana: "かふぇいん",
    romaji: "Kafein",
    english: "Caffeine",
    category: "package",
    meaning: "Check 表示単位 for the serving size. 100ml当たり means per 100 ml. With 1本当たり, the figure already covers the whole bottle.",
    buyingTip: "Ito En lists 13 mg per 100 ml for its Japanese Oi Ocha green tea. The whole 600 ml bottle has about 78 mg (13 × 6). Half has about 39 mg.",
    guideHref: "/learn/japanese-bottled-tea-guide#bottle-caffeine",
    source: "https://www.itoen.jp/products/45534/"
  },
  {
    id: "caffeine-free",
    kanji: "カフェインフリー",
    kana: "かふぇいんふりー",
    romaji: "Kafein furī",
    english: "Caffeine free",
    category: "package",
    aliases: [
      "Kafein furii",
      "生茶 カフェインフリー",
      "Namacha Caffeine Free",
      "Kirin Namacha Caffeine Free"
    ],
    meaning: "Kirin prints 0 g on Namacha Caffeine Free for amounts below 1 mg of caffeine per 100 ml.",
    buyingTip: "Look for the 500 ml bottle. It contains less than 5 mg in total. The older 430 ml bottle says カフェインゼロ.",
    source: "https://products.kirin.co.jp/softdrink/softdrink/detail.html?id=9049",
    guideHref: "/learn/decaf-green-tea#zero-labels"
  },
  {
    id: "caffeine-zero",
    kanji: "カフェインゼロ",
    kana: "かふぇいんぜろ",
    romaji: "Kafein zero",
    english: "Caffeine zero",
    category: "package",
    aliases: ["お～いお茶 カフェインゼロ", "Oi Ocha Caffeine Zero", "Ito En Oi Ocha Caffeine Zero"],
    meaning: "On Oi Ocha Caffeine Zero, Ito En lists 0 g when the caffeine content is below 1 mg per 100 ml.",
    buyingTip: "A 470 ml bottle contains less than 4.7 mg. Check the small print for the threshold on other brands.",
    source: "https://www.itoen.jp/products/41929/",
    guideHref: "/learn/decaf-green-tea#zero-labels"
  },
  {
    id: "skim-milk-powder",
    kanji: "脱脂粉乳",
    kana: "だっしふんにゅう",
    romaji: "Dasshi funnyū",
    english: "Skim milk powder",
    category: "package",
    meaning: "Milk with most of the fat removed, dried into powder. Some instant tea latte mixes include it.",
    buyingTip: "If you see 脱脂粉乳 in the ingredients, the mix already contains dairy even when you prepare it with oat milk.",
    guideHref: "/tea/matcha#matcha-dairy",
    source: "https://agf.ajinomoto.co.jp/product/detail/77037"
  },
  {
    id: "sugar",
    kanji: "砂糖",
    kana: "さとう",
    romaji: "Satō",
    aliases: ["satou", "sugar"],
    english: "Sugar",
    category: "package",
    meaning: "When 砂糖 appears in 原材料名 (ingredients), the maker has added sugar.",
    buyingTip: "For plain matcha, look for a single tea ingredient. On a sweetened mix, the net weight includes the sugar, so you cannot use it as the weight of tea alone.",
    guideHref: "/learn/how-to-read-japanese-tea-labels",
    source: "https://www.muji.com/public/media/jp/doc/item/13_4550583992545_00001.pdf"
  },
  {
    id: "tencha",
    aliases: ["てん茶", "碾ちゃ"],
    kanji: "碾茶",
    kana: "てんちゃ",
    romaji: "Tencha",
    english: "Unmilled shade-grown matcha leaf",
    category: "tea-type",
    meaning: "Shaded leaves steamed and dried flat without rolling, then stripped of stems and veins before milling into matcha.",
    buyingTip: "Rarely sold unmilled outside specialty houses; steep gently at 60°C for a silky, ultra-clean shaded leaf infusion.",
    guideHref: "/learn/what-is-tencha"
  },
  {
    id: "sanpin-cha",
    aliases: ["sanpin tea", "jasmine tea", "沖縄ポッカさんぴん茶"],
    kanji: "さんぴん茶",
    kana: "さんぴんちゃ",
    romaji: "Sanpin-cha",
    english: "Okinawan jasmine tea",
    category: "tea-type",
    meaning: "In Okinawa, this is the name for tea scented with jasmine. The base is usually green tea.",
    buyingTip: "The name alone doesn’t tell you where the leaves grew. Look for 原料原産地名 (origin of the raw ingredients) on the back.",
    guideHref: "/japanese-tea/sanpin-cha-okinawa",
    source: "https://www.pokkasapporo-fb.jp/products/cha/jasmin-tea/WR69.html"
  },
  {
    id: "light-roast",
    kanji: "浅煎り",
    kana: "あさいり",
    romaji: "Asairi",
    aliases: ["浅炒り", "浅焙り", "light roast"],
    english: "Light roast",
    category: "processing",
    meaning: "浅 means shallow. On a hojicha packet it describes a lighter roast within the maker’s range.",
    buyingTip: "For Kaga Bocha, try a light roast if you want to taste more of the tea’s savory character.",
    guideHref: "/tea/hojicha#hojicha-roast-levels",
    source: "https://japan-hojicha.org/read/hojicha-roast-levels"
  },
  {
    id: "dark-roast",
    kanji: "深煎り",
    kana: "ふかいり",
    romaji: "Fukairi",
    aliases: ["深炒り", "深焙り", "dark roast"],
    english: "Dark roast",
    category: "processing",
    meaning: "深 means deep. 深煎り describes a darker roast. 深蒸し describes how long the leaves were steamed.",
    buyingTip: "For Kaga Bocha, choose a darker roast for a stronger toasted aroma and more sweetness.",
    guideHref: "/tea/hojicha#hojicha-roast-levels",
    source: "https://japan-hojicha.org/read/hojicha-roast-levels"
  },
  {
    id: "hojicha",
    aliases: ["焙じ茶", "ほうじちゃ", "hōjicha", "houjicha", "roasted tea", "roasted green tea"],
    kanji: "ほうじ茶",
    kana: "ほうじちゃ",
    romaji: "Hojicha",
    english: "High-heat roasted green tea",
    category: "tea-type",
    meaning: "Roasted green tea made from leaves or stems. The roast gives it a toasty aroma and a brown color.",
    buyingTip: "For loose leaves, steep 5 g in 250 ml at 90–95°C for 30 seconds and strain. If you see パウダー, check the ingredients before preparing it as a powder.",
    guideHref: "/tea/hojicha"
  },
  {
    id: "hojicha-powder",
    kanji: "ほうじ茶パウダー",
    kana: "ほうじちゃぱうだー",
    romaji: "Hojicha powder",
    aliases: [
      "焙じ茶パウダー",
      "ほうじ茶粉末",
      "焙じ茶粉末",
      "粉末ほうじ茶",
      "粉末焙じ茶",
      "houjicha powder",
      "hōjicha powder",
      "hojicha paudā",
      "hojicha paudaa"
    ],
    english: "Powdered roasted green tea",
    category: "tea-type",
    meaning: "パウダー and 粉末 both mean powder. For plain hojicha powder, the roasted tea itself is ground fine enough to whisk into a drink.",
    buyingTip: "Check 原材料名 (ingredients). If tea is the only ingredient, whisk 3 g with a little warm water for a latte, then add milk. A mix containing sugar or creamer needs its own packet directions.",
    guideHref: "/how-to/how-to-make-hojicha-latte",
    source: "https://jhba.jp/product/17566/"
  },
  {
    id: "hojicha-latte",
    kanji: "ほうじ茶ラテ",
    kana: "ほうじちゃらて",
    romaji: "Hojicha latte",
    aliases: [
      "焙じ茶ラテ",
      "ほうじ茶オレ",
      "焙じ茶オレ",
      "houjicha latte",
      "hōjicha latte",
      "hojicha rate",
      "hojicha latte mix",
      "houjicha latte mix",
      "hōjicha latte mix",
      "houjicha latte powder",
      "hōjicha latte powder",
      "hojicha latte powder"
    ],
    english: "Roasted tea latte",
    category: "tea-type",
    meaning: "ラテ means latte. A packet labeled ほうじ茶ラテ may contain a prepared drink mix. The name alone does not tell you what has been added.",
    buyingTip: "Look under 原材料名 (ingredients) for 砂糖 (sugar) or クリーミングパウダー (creaming powder). The AGF stick mix linked below lists both. Follow the serving size on your packet.",
    guideHref: "/how-to/how-to-make-hojicha-latte#hojicha-latte-mix",
    source: "https://agf.ajinomoto.co.jp/product/detail/30426"
  },
  {
    id: "obukucha",
    kanji: "大福茶",
    kana: "おおぶくちゃ",
    romaji: "Obukucha",
    aliases: ["oobukucha", "good fortune tea", "Japanese New Year tea"],
    english: "New Year tea",
    category: "tea-type",
    meaning: "Tea shared at New Year as a wish for good fortune. The blend varies by maker.",
    buyingTip: "Look for 玄米茶 if you want toasted rice. Other versions pair tea with pickled plum and kelp.",
    guideHref: "/tea/genmaicha#obukucha",
    source: "https://global.ippodo-tea.co.jp/blogs/story/holidays"
  },
  {
    id: "genmaicha",
    aliases: ["popcorn tea", "brown rice tea", "roasted rice tea", "toasted rice tea"],
    kanji: "玄米茶",
    kana: "げんまいちゃ",
    romaji: "Genmaicha",
    english: "Green tea with toasted rice",
    category: "tea-type",
    meaning: "Genmai means brown rice. Some blends use polished white rice instead. Popped grains give the tea its nickname, popcorn tea.",
    buyingTip: "Look for 抹茶入り玄米茶 if you want a blend with matcha added for a greener cup.",
    guideHref: "/tea/genmaicha"
  },
  {
    id: "kukicha",
    kanji: "茎茶",
    kana: "くきちゃ",
    romaji: "Kukicha",
    english: "Green tea stem and twig tea",
    category: "tea-type",
    meaning: "Crafted from sweet, aromatic young tea stems sorted out during sencha or gyokuro finishing — crisp, clean, and light in caffeine.",
    buyingTip: "Look for green kukicha (75–80°C steep) for refreshing sweetness, or roasted kuki-hojicha (Ishikawa's Kaga Bocha is the best-known example) for toasted warmth.",
    guideHref: "/tea/kukicha"
  },
  {
    id: "bocha",
    kanji: "棒茶",
    kana: "ぼうちゃ",
    romaji: "Bōcha",
    english: "Stick tea (tea stems)",
    category: "tea-type",
    meaning: "Bōcha means stick tea. Some regions use this name for thick tea stems. The two characters alone don’t tell you whether the stems were roasted.",
    buyingTip: "Look for 加賀棒茶 (Kaga bōcha) for roasted stems from Ishikawa’s tea makers. For plain 棒茶, check the maker’s brewing directions before choosing a water temperature.",
    aliases: ["bocha", "boucha", "bocha tea"],
    guideHref: "/tea/kukicha",
    source: "https://www.ocha.tv/varieties/nihoncha_varieties/kukicha/"
  },
  {
    id: "karigane",
    kanji: "雁ヶ音",
    kana: "かりがね",
    aliases: ["雁ケ音", "雁が音"],
    romaji: "Karigane",
    english: "Stem tea from sencha or gyokuro",
    category: "tea-type",
    meaning: "In Kyoto and Shiga, karigane is a name for kukicha (茎茶). Tea makers sort out the stems while finishing sencha or gyokuro.",
    buyingTip: "Look for 玉露 (gyokuro) or 煎茶 (sencha) beside the name to see which tea the stems came from.",
    guideHref: "/learn/what-is-karigane-tea",
    source: "https://www.senkien.jp/c/tea/karigane"
  },
  {
    id: "kamairicha",
    kanji: "釜炒り茶",
    kana: "かまいりちゃ",
    romaji: "Kamairicha",
    english: "Pan-fired green tea",
    category: "tea-type",
    aliases: [
      "釜炒り製玉緑茶",
      "釡炒り製玉緑茶",
      "釡炒り茶",
      "かまいりせいたまりょくちゃ",
      "kamairi-sei tamaryokucha"
    ],
    meaning: "釜炒り means pan-fired. On a packet of curled green tea, 釜炒り製玉緑茶 is the full name for kamairicha. The hot pan gives the leaves a lightly toasted aroma.",
    buyingTip: "Start with 4.5 g in 180 ml of water at 85°C for 75 seconds. Follow the packet if the producer suggests a different steep.",
    source: "https://www.nihon-cha.or.jp/pdf/meisyou180710.pdf",
    guideHref: "/tea/kamairicha"
  },
  {
    id: "tamaryokucha",
    kanji: "玉緑茶",
    kana: "たまりょくちゃ",
    romaji: "Tamaryokucha",
    english: "Curled green tea",
    category: "tea-type",
    aliases: [
      "蒸し製玉緑茶",
      "むしせいたまりょくちゃ",
      "mushisei tamaryokucha",
      "グリ茶",
      "ぐりちゃ",
      "guricha"
    ],
    meaning: "玉緑茶 describes the curl of the leaves. 蒸し製玉緑茶 is steamed. If the packet says only 玉緑茶 or グリ茶 (guricha), check the processing details before choosing a brewing temperature.",
    buyingTip: "For the steamed style, try 4.5 g in 180 ml at 75°C for 60 seconds. If you see 釜炒り, use the hotter kamairicha recipe.",
    source: "https://www.nihon-cha.or.jp/pdf/meisyou180710.pdf",
    guideHref: "/tea/tamaryokucha"
  },
  {
    id: "wakocha-powder",
    kanji: "和紅茶パウダー",
    kana: "わこうちゃぱうだー",
    romaji: "Wakōcha paudā",
    aliases: ["wakocha powder", "Japanese black tea powder", "powdered wakocha"],
    english: "Japanese black tea powder",
    category: "tea-type",
    meaning: "Japanese black tea ground into powder. The leaf stays in your cup and can settle.",
    buyingTip: "Stir the powder into water. If the ingredients also list tea extract, follow the packet’s mixing directions.",
    guideHref: "/tea/japanese-black-tea",
    source: "https://ujichagang.com/products/2025%E5%B9%B4%E5%8F%8E%E7%A9%AB-%E5%92%8C%E7%B4%85%E8%8C%B6%E3%83%91%E3%82%A6%E3%83%80%E3%83%BC?variant=56802187640998"
  },
  {
    id: "wakocha",
    kanji: "和紅茶",
    kana: "わこうちゃ",
    romaji: "Wakocha",
    english: "Japanese single-origin black tea",
    category: "tea-type",
    meaning: "Fully oxidized tea made in Japan from gentle domestic cultivars (like Benifuuki or Yamanami), offering honeyed sweetness without harsh tannins.",
    buyingTip: "Try Japanese black tea plain without milk or sugar first — brew near boiling (95–100°C) for 2–3 minutes.",
    guideHref: "/tea/japanese-black-tea"
  },
  {
    id: "hakucha",
    kanji: "白茶",
    kana: "はくちゃ",
    romaji: "Hakucha",
    english: "White tea",
    category: "tea-type",
    meaning: "White tea is made by withering and drying the leaves. These characters describe the tea style.",
    buyingTip: "Look for a country or region of origin elsewhere on the package to check where the tea was grown.",
    guideHref: "/tea/japanese-white-tea"
  },
  {
    id: "konacha",
    kanji: "粉茶",
    kana: "こなちゃ",
    romaji: "Konacha",
    english: "Fine sieved leaf fragments",
    category: "tea-type",
    meaning: "Tiny leaf fragments sieved during sencha and gyokuro refining — famous as the brisk, vibrant tea served at sushi counters.",
    buyingTip: "Use a fine mesh strainer to catch the tiny pieces. Try a short steep of 20 to 30 seconds.",
    guideHref: "/tea/konacha"
  },
  {
    id: "bancha",
    kanji: "番茶",
    kana: "ばんちゃ",
    romaji: "Bancha",
    english: "Everyday mature-leaf green tea",
    category: "tea-type",
    meaning: "Larger, tougher leaves harvested later in summer or autumn after spring shoots, prized for a clean, earthy, low-bitterness daily cup.",
    buyingTip: "Forgiving with hot water (90–95°C) and great alongside savory meals or as a gentle afternoon infusion.",
    guideHref: "/learn/what-is-bancha"
  },
  {
    id: "mecha",
    kanji: "芽茶",
    kana: "めちゃ",
    romaji: "Mecha",
    aliases: ["bud tea", "Japanese bud tea"],
    english: "Green tea bud tips",
    category: "tea-type",
    meaning: "芽 means bud. Mecha consists of small bud and leaf tips sorted out when finishing sencha or gyokuro.",
    buyingTip: "Check the first character. 芽茶 gives you bud tips to steep. 抹茶 (matcha) gives you powder to whisk.",
    guideHref: "/tea/mecha",
    source: "https://www.ocha.tv/varieties/nihoncha_varieties/kukicha/"
  },
  {
    id: "konbu-cha",
    kanji: "昆布茶",
    kana: "こんぶちゃ",
    romaji: "Konbu-cha",
    aliases: [
      "こんぶ茶",
      "こぶ茶",
      "こぶちゃ",
      "梅昆布茶",
      "梅こんぶ茶",
      "梅こぶ茶",
      "kombu tea",
      "kelp tea",
      "konbu tea"
    ],
    english: "Japanese kelp tea",
    category: "tea-type",
    meaning: "昆布 means kelp. Look for 昆布茶 or こんぶ茶 on a packet of savory kelp granules to dissolve in hot water.",
    buyingTip: "梅 means plum, as in 梅こんぶ茶 (plum kelp tea). コンブチャ can also mean fermented kombucha. Look for 昆布 (kelp) in the ingredients. 紅茶キノコ refers to the fermented drink.",
    guideHref: "/tea/kombucha-kelp-tea",
    source: "https://www.marukome.co.jp/marukome_omiso/hakkoubishoku/20260723/23543/"
  },
  {
    id: "sakurayu",
    kanji: "桜湯",
    kana: "さくらゆ",
    romaji: "Sakurayu",
    aliases: ["桜の花漬け", "さくらのはなづけ", "cherry blossom tea"],
    english: "Salted cherry blossom infusion",
    category: "tea-type",
    meaning: "桜 means cherry blossom and 湯 means hot water. The pickled flower opens as it floats in the cup.",
    buyingTip: "Look for 桜の花漬け if you want the whole blossoms. They are preserved in salt and plum vinegar.",
    guideHref: "/tea/sakurayu",
    source: "https://www.maff.go.jp/j/keikaku/syokubunka/traditional-foods/menu/sakura_no_hana_zuke.html"
  },
  {
    id: "mugicha",
    kanji: "麦茶",
    kana: "むぎちゃ",
    romaji: "Mugicha",
    aliases: ["麥茶", "むぎ茶", "barley tea", "roasted barley tea", "mugi cha"],
    english: "Roasted barley tea",
    category: "tea-type",
    meaning: "Roasted barley gives mugicha its toasted cereal aroma. It can be brewed hot or cold.",
    buyingTip: "Barley in Japanese is 大麦 (おおむぎ, ōmugi). Look for it under 原材料名 (ingredients). 麦茶 (mugicha) is the drink.",
    guideHref: "/tea/mugicha",
    source: "https://www.itoen.jp/products/41447/"
  },
  {
    id: "sobacha",
    kanji: "蕎麦茶",
    kana: "そばちゃ",
    romaji: "Sobacha",
    aliases: [
      "そば茶",
      "蕎麥茶",
      "荞麦茶",
      "buckwheat tea",
      "roasted buckwheat tea",
      "soba cha",
      "韃靼そば茶",
      "ダッタンそば茶",
      "韃靼蕎麦茶",
      "だったんそばちゃ",
      "国内産韃靼そば茶",
      "Dattan sobacha",
      "Tartary buckwheat tea"
    ],
    english: "Roasted buckwheat tea",
    category: "tea-type",
    meaning: "Sobacha is made from roasted buckwheat. The first two characters, 蕎麦, form the word soba. On Chinese labels, 蕎麥茶 and 荞麦茶 both mean buckwheat tea.",
    buyingTip: "Dattan sobacha is tea made from roasted Tartary buckwheat. Look for 韃靼 or ダッタン on the packet. 普通そば means common buckwheat. In the ingredients, そばの実 means buckwheat kernels.",
    guideHref: "/tea/sobacha",
    source: "https://www.itoen.jp/products/41519/"
  },
  {
    id: "hi-ire",
    kanji: "火入れ",
    kana: "ひいれ",
    romaji: "Hi-ire",
    english: "Post-dry aroma finishing roast",
    category: "processing",
    meaning: "Controlled final low-to-medium heat firing applied to crude tea (aracha) to stabilize moisture and lock in nutty or floral aromatics.",
    buyingTip: "Light hi-ire preserves fresh grassy brightness (Kagoshima/Miyazaki shincha), while stronger hi-ire creates sweet toasted depth (Shizuoka/Sayama).",
    guideHref: "/learn/how-to-read-japanese-tea-labels"
  },
  {
    id: "ishi-usu-biki",
    kanji: "石臼挽き",
    kana: "いしうすびき",
    romaji: "Ishi-usu biki",
    english: "Granite stone-mill ground",
    category: "processing",
    meaning: "Tencha slowly ground between rotating granite stone wheels (~30–40 g per hour) so friction heat never scorches delicate matcha aroma.",
    buyingTip: "True stone-milling is the hallmark of authentic ceremonial matcha; avoid cheap high-speed ball-milled powders that taste flat or dusty.",
    guideHref: "/tea/matcha"
  },
  {
    id: "tezumi",
    kanji: "手摘み",
    kana: "てづみ",
    romaji: "Tezumi",
    english: "Hand-picked whole shoots",
    category: "processing",
    meaning: "Plucked individually by hand rather than mechanical hedge shears, keeping tender buds intact without bruising or woody stems.",
    buyingTip: "Common on competition gyokuro, Uji tencha, and artisanal mountain sencha; expect pristine whole leaves and clean, sweet infusions.",
    guideHref: "/tea/gyokuro"
  },
  {
    id: "tanitsu-hinshu",
    kanji: "単一品種",
    kana: "たんいつひんしゅ",
    romaji: "Tan'itsu Hinshu",
    english: "Single-cultivar unblended lot",
    category: "origin-quality",
    meaning: "Tea crafted from 100% one named cultivar (such as Saemidori, Okumidori, or Minekaori) rather than a multi-variety commercial blend.",
    buyingTip: "Choose 単一品種 when exploring distinct regional terroir and cultivar flavor signatures rather than standardized supermarket profiles.",
    guideHref: "/japanese-tea-cultivars"
  },
  {
    id: "yuki",
    kanji: "有機",
    kana: "ゆうき",
    romaji: "Yūki",
    aliases: ["yuki", "yuuki", "organic", "オーガニック"],
    english: "Organic",
    category: "origin-quality",
    meaning: "有機 means organic. In 有機宇治抹茶, 有機 describes the production method, 宇治 names Uji and 抹茶 identifies matcha.",
    buyingTip: "For tea sold as organic in Japan, look for the Organic JAS logo on the package. The word alone cannot verify a particular tea.",
    guideHref: "/learn/organic-japanese-green-tea-guide"
  },
  {
    id: "yuki-jas",
    kanji: "有機JAS",
    kana: "ゆうきじゃす",
    romaji: "Yūki JAS",
    aliases: ["Yuki JAS", "Yuuki JAS", "Organic JAS"],
    english: "Organic JAS mark",
    category: "origin-quality",
    meaning: "Japan’s Organic JAS logo identifies products certified under its organic standards. Only certified operators can apply the mark.",
    buyingTip: "Check the ingredient list and origin separately. The logo tells you about organic production, while the tea name tells you what you’re buying.",
    guideHref: "/learn/organic-japanese-green-tea-guide"
  },
  {
    id: "uji-cha",
    kanji: "宇治茶",
    kana: "うじちゃ",
    romaji: "Uji-cha",
    english: "Kyoto Uji-method regional tea",
    category: "origin-quality",
    meaning: "Under the Kyoto tea chamber’s definition, a Kyoto business finishes the tea in Kyoto Prefecture using leaves grown in Kyoto, Nara, Shiga or Mie.",
    buyingTip: "Look for a separate growing location if you want tea from Uji City itself.",
    source: "https://ujicha.or.jp/knowledge/qa/",
    guideHref: "/japanese-tea/uji-tea-kyoto"
  },
  {
    id: "shizuoka-cha",
    kanji: "静岡茶",
    kana: "しずおかちゃ",
    romaji: "Shizuoka-cha",
    english: "Shizuoka Prefecture origin tea",
    category: "origin-quality",
    meaning: "Tea grown and finished across Shizuoka's diverse valleys and plateaus (Hon.yama, Kawane, Kakegawa, Makinohara) — Japan's historic tea heartland.",
    buyingTip: "Highland Shizuoka tends toward fragrant asamushi needles, while sunny Makinohara and Kakegawa excel at sweet fukamushi sencha.",
    guideHref: "/japanese-tea/shizuoka-tea"
  },
  {
    id: "yame-cha",
    kanji: "八女茶",
    kana: "やめちゃ",
    romaji: "Yame-cha",
    english: "Fukuoka Yame origin tea",
    category: "origin-quality",
    meaning: "Misty river-valley tea from Yame, Fukuoka Prefecture — celebrated nationwide for competition-grade dentou hon-gyokuro and creamy sencha.",
    buyingTip: "When you spot 八女茶 on a pouch, expect dense umami, deep green color, and low astringency.",
    guideHref: "/japanese-tea/yame-tea-fukuoka"
  },
  {
    id: "kagoshima-cha",
    kanji: "鹿児島茶",
    kana: "かごしまちゃ",
    romaji: "Kagoshima-cha",
    english: "Kagoshima volcanic-soil tea",
    category: "origin-quality",
    meaning: "Sun-drenched southern Kyushu tea grown in mineral-rich volcanic ash (Shirasu) soil — Japan's earliest mainland spring harvest and organic leader.",
    buyingTip: "Great place to hunt for vibrant Saemidori sencha, early April shincha, and clean Organic JAS lots.",
    guideHref: "/japanese-tea/kagoshima-tea"
  },
  {
    id: "ureshino-cha",
    kanji: "嬉野茶",
    kana: "うれしのちゃ",
    romaji: "Ureshino-cha",
    english: "Saga Ureshino curled & pan-fired tea",
    category: "origin-quality",
    meaning: "Signature Kyushu tea from hot-spring town Ureshino in Saga Prefecture, specializing in curled mushisei tamaryokucha and pan-fired kamairicha.",
    buyingTip: "Pick Ureshino-cha when you want round, comma-curled leaves with gentle body and zero harsh grassy edge.",
    guideHref: "/japanese-tea/ureshino-tea-saga"
  },
  {
    id: "nishio-matcha",
    aliases: ["西尾の抹茶", "にしおのまっちゃ", "Nishio no matcha"],
    kanji: "西尾抹茶",
    kana: "にしおまっちゃ",
    romaji: "Nishio Matcha",
    english: "Aichi Nishio regional-trademark matcha",
    category: "origin-quality",
    meaning: "西尾の抹茶 (Nishio no matcha) is a regional collective trademark for stone-milled matcha from Nishio and Anjo in Aichi Prefecture.",
    buyingTip: "The trademark covers local growing, tencha processing, refining and stone milling. Look for the full name, including の, on the packet.",
    source: "https://www.jpo.go.jp/system/trademark/gaiyo/chidan/shoukai/ichiran/5204296.html",
    guideHref: "/japanese-tea/nishio-tea-aichi"
  },
  {
    id: "chiran-cha",
    kanji: "知覧茶",
    kana: "ちらんちゃ",
    romaji: "Chiran-cha",
    english: "Chiran tea from Kagoshima",
    category: "origin-quality",
    meaning: "Chiran is a tea name used across Minamikyushu, including Ei, Chiran and Kawanabe.",
    buyingTip: "Look for 深蒸し (deep steaming) or 煎茶 (sencha) beside 知覧 to identify the preparation.",
    guideHref: "/japanese-tea/kagoshima-tea",
    source: "https://www.city.minamikyushu.lg.jp/chirancha/about/chiranchatoha/8110.html"
  },
  {
    id: "miyazaki-cha",
    kanji: "みやざき茶",
    kana: "みやざきちゃ",
    romaji: "Miyazaki-cha",
    english: "Tea from Miyazaki",
    category: "origin-quality",
    meaning: "Miyazaki growers make both steamed teas and pan-fired green tea. The place name alone leaves the method open.",
    buyingTip: "Look for 釜炒り茶 if you want a pan-fired tea.",
    guideHref: "/japanese-tea/miyazaki-tea",
    source: "https://www.maff.go.jp/kyusyu/syohianzen/attach/pdf/Heya250507-1.pdf#page=6",
    aliases: ["宮崎茶"]
  },
  {
    id: "kumamoto-cha",
    kanji: "くまもと茶",
    kana: "くまもとちゃ",
    romaji: "Kumamoto-cha",
    english: "Green tea from Kumamoto",
    category: "origin-quality",
    meaning: "The name identifies green tea produced in Kumamoto Prefecture. A pack can blend leaves from several growers.",
    buyingTip: "Check the producer and cultivar lines if you want a single farm or variety.",
    guideHref: "/japanese-tea/kumamoto-tea",
    source: "https://www.jakk.or.jp/kumamotocha/goods.html",
    aliases: ["熊本茶"]
  },
  {
    id: "ise-cha",
    kanji: "伊勢茶",
    kana: "いせちゃ",
    romaji: "Ise-cha",
    english: "Ise tea from Mie",
    category: "origin-quality",
    meaning: "Ise tea is a regional name for green tea from Mie Prefecture. It covers several styles, including kabusecha and deep-steamed sencha.",
    buyingTip: "Look for かぶせ茶 for shaded leaves or 深蒸し for deep steaming.",
    guideHref: "/japanese-tea/ise-tea-mie",
    source: "https://www.maff.go.jp/j/keikaku/syokubunka/traditional-foods/menu/ise_tya.html"
  },
  {
    id: "asamiya-cha",
    kanji: "朝宮茶",
    kana: "あさみやちゃ",
    romaji: "Asamiya-cha",
    english: "Asamiya tea from Shiga",
    category: "origin-quality",
    meaning: "The name points to the mountain district of Asamiya in Shigaraki, Koka City, Shiga Prefecture.",
    buyingTip: "Read the next word for the style. 朝宮煎茶 pairs Asamiya with sencha.",
    guideHref: "/japanese-tea/asamiya-tea-shiga",
    source: "https://www.biwako-visitors.jp/spot/detail/23383/"
  },
  {
    id: "yamato-cha",
    kanji: "大和茶",
    kana: "やまとちゃ",
    romaji: "Yamato-cha",
    english: "Yamato tea from Nara",
    category: "origin-quality",
    meaning: "Yamato is a regional tea name associated with Nara and the Yamato Plateau.",
    buyingTip: "Look for 大和 followed by 煎茶 for green tea or 和紅茶 for Japanese black tea.",
    guideHref: "/japanese-tea/yamato-tea-nara",
    source: "https://www.city.nara.lg.jp/site/naranoshoku/5761.html"
  },
  {
    id: "sayama-cha",
    kanji: "狭山茶",
    kana: "さやまちゃ",
    romaji: "Sayama-cha",
    english: "Sayama tea",
    category: "origin-quality",
    meaning: "The Sayama tea region extends across parts of Saitama and neighboring western Tokyo. The tea takes its name from a wider area than Sayama City.",
    buyingTip: "Check the origin line for the specific growing area. ブレンド means blend.",
    guideHref: "/japanese-tea/sayama-tea-saitama",
    source: "https://saichakyo.com/sayama-main.php"
  },
  {
    id: "kaga-bocha",
    kanji: "加賀棒茶",
    kana: "かがぼうちゃ",
    romaji: "Kaga Bocha",
    english: "Roasted stem tea from Ishikawa",
    category: "origin-quality",
    meaning: "棒茶 means stem tea. Kaga Bocha identifies a tea finished by roasting stems in Ishikawa Prefecture.",
    buyingTip: "Look separately for the growing region if you want to know where the stems came from.",
    guideHref: "/japanese-tea/kaga-bocha-ishikawa",
    source: "https://www.jpo.go.jp/system/trademark/gaiyo/chidan/shoukai/ichiran/6219164.html",
    aliases: ["Kaga boucha", "Kaga bōcha"]
  },
  {
    id: "murakami-cha",
    kanji: "村上茶",
    kana: "むらかみちゃ",
    romaji: "Murakami-cha",
    aliases: ["Murakami tea"],
    english: "Murakami tea from Niigata",
    category: "origin-quality",
    meaning: "村上 names the tea region of Murakami in Niigata Prefecture.",
    buyingTip: "On a bag marked 村上煎茶, read 村上 as the place and 煎茶 as the tea style.",
    guideHref: "/japanese-tea/murakami-tea-niigata",
    source: "https://www.pref.niigata.lg.jp/sec/murakami_kikaku/1277247715429.html"
  },
  {
    id: "sashima-cha",
    kanji: "さしま茶",
    kana: "さしまちゃ",
    romaji: "Sashima-cha",
    aliases: ["Sashima tea"],
    english: "Sashima tea from Ibaraki",
    category: "origin-quality",
    meaning: "さしま points to a tea-growing area in western Ibaraki Prefecture.",
    buyingTip: "Check for 粉末緑茶 on the same packet. That means powdered green tea, which you stir into water.",
    guideHref: "/japanese-tea/sashima-tea-ibaraki",
    source: "https://exports.pref.ibaraki.jp/product/detail?id=715004"
  },
  {
    id: "tekisaibi",
    kanji: "摘採日",
    kana: "てきさいび",
    romaji: "Tekisaibi",
    english: "Picking date",
    aliases: ["harvest date", "picked", "picked on", "picking date"],
    category: "harvest",
    meaning: "The day the leaves were picked. A grower may give a range when a harvest takes several days.",
    buyingTip: "Compare the dates for the same garden and tea across years. A first flush can start on a different day each spring.",
    guideHref: "/learn/japanese-tea-harvest-seasons",
    source: "https://kaneka-kitagawa-tea.stores.jp/items/570b893c6c96e6c989011a00"
  },
  {
    id: "seizo-nen-gappi",
    kanji: "製造年月日",
    kana: "せいぞうねんがっぴ",
    romaji: "Seizō nengappi",
    english: "Date of manufacture",
    aliases: ["seizo nengappi", "seizou nengappi", "manufacturing date", "manufactured", "production date"],
    category: "processing",
    meaning: "The year, month and day of manufacture. The Japanese tea trade’s bulk label example uses this heading for finished tea.",
    buyingTip: "Look for a separate picking date if you want to know how long the leaves spent in storage before finishing.",
    guideHref: "/learn/how-to-read-japanese-tea-labels",
    source: "https://www.nihon-cha.or.jp/pdf/hyoujikijyun.pdf#page=11"
  },
  {
    id: "fukurozumebi",
    kanji: "袋詰め日",
    kana: "ふくろづめび",
    romaji: "Fukurozumebi",
    english: "Bagging date",
    aliases: ["bagged", "packing date", "packed on", "bagging date", "packaging date"],
    category: "origin-quality",
    meaning: "The date the tea went into its bag. A producer may store a batch before dividing it into retail pouches.",
    buyingTip: "If a seller says freshly packed, ask which harvest went into the bag.",
    guideHref: "/learn/how-to-buy-fresh-japanese-green-tea",
    source: "https://zest-net.jp/e-otya/preservation.cgi"
  },
  {
    id: "shohi-kigen",
    kanji: "消費期限",
    kana: "しょうひきげん",
    romaji: "Shōhi kigen",
    english: "Use-by date",
    aliases: ["shohi kigen", "shouhi kigen", "use by", "use by date"],
    category: "origin-quality",
    meaning: "This is the use-by mark. The similar-looking 賞味期限 is the best-before mark.",
    buyingTip: "Check the first two characters and follow the storage directions. Enter a full date in the reader for 消費期限.",
    guideHref: "/learn/how-to-read-japanese-tea-labels",
    source: "https://www.caa.go.jp/policies/policy/food_labeling/food_labeling_act/"
  },
  {
    id: "shomikigen",
    kanji: "賞味期限",
    kana: "しょうみきげん",
    romaji: "Shomikigen",
    english: "Best-before date",
    aliases: ["best before", "best before date", "shōmi kigen", "shoumi kigen"],
    source: "https://www.caa.go.jp/policies/policy/food_labeling/food_labeling_act/",
    category: "origin-quality",
    meaning: "The maker expects the unopened tea to keep its quality through this date when stored as directed. For example, 2027.05 covers all of May 2027.",
    buyingTip: "Check the harvest year separately. Look for 摘採日 (picking date) on the pack or in the producer’s description.",
    guideHref: "/learn/how-to-read-japanese-tea-labels"
  },
  {
    id: "yabukita",
    kanji: "やぶきた",
    kana: "やぶきた",
    romaji: "Yabukita",
    english: "Japan's benchmark balanced cultivar",
    category: "cultivar",
    meaning: "Selected in Shizuoka from about 1887, Yabukita covers about two-thirds of Japan's tea area and defines classic sencha's brisk grassy-sweet equilibrium.",
    buyingTip: "For a regional comparison, try two Yabukita senchas from different prefectures with the same harvest season and steaming style.",
    guideHref: "/cultivar/yabukita"
  },
  {
    id: "saemidori",
    kanji: "さえみどり",
    kana: "さえみどり",
    aliases: ["冴え緑"],
    romaji: "Saemidori",
    english: "Sweet vivid-jade southern cultivar",
    category: "cultivar",
    meaning: "Cross of Yabukita × Asatsuyu prized across Kagoshima, Miyazaki, and Yame for striking bright green liquor, high umami, and minimal bitterness.",
    buyingTip: "Look for the extra え (e) after さ. On a bag marked さえみどり煎茶, the final two characters tell you the tea is sencha.",
    guideHref: "/cultivar/saemidori",
    source: "https://www.naro.go.jp/publicity_report/publication/files/cha_hinshu_handbook06.pdf#page=12"
  },
  {
    id: "samidori",
    kanji: "さみどり",
    kana: "さみどり",
    romaji: "Samidori",
    english: "Uji cultivar for tencha and gyokuro",
    category: "cultivar",
    meaning: "Masajiro Koyama selected this cultivar from local tea plants in Uji. Growers use it for tencha, the leaf milled into matcha, and for gyokuro.",
    buyingTip: "On a tin marked さみどり抹茶, 抹茶 means matcha. Samidori can also be a product name. Check for 品種 (cultivar) beside さみどり.",
    guideHref: "/cultivar/samidori",
    source: "https://www.pref.kyoto.jp/chaken/mame_ujihinnshu.html"
  },
  {
    id: "okumidori",
    kanji: "おくみどり",
    kana: "おくみどり",
    romaji: "Okumidori",
    english: "Late-maturing cultivar for sencha and matcha",
    category: "cultivar",
    meaning: "Breeders crossed Yabukita with Shizuoka Zairai No. 16. The first spring crop was ready about eight days after Yabukita in the original trials.",
    buyingTip: "A later spring picking can still be the first harvest. Check for 一番茶 (first crop) if that matters to you.",
    guideHref: "/cultivar/okumidori",
    source: "https://www.jstage.jst.go.jp/article/cha1953/1975/43/1975_43_1/_pdf#page=2"
  },
  {
    id: "gokou",
    kanji: "ごこう",
    kana: "ごこう",
    romaji: "Gokou",
    english: "Uji cultivar for gyokuro and matcha",
    category: "cultivar",
    meaning: "Kyoto lists this selection from Uji tea plants as ごこう. You may see its name written Gokou, Goko or Gokō in English.",
    buyingTip: "Check the tea style before brewing. Whisk 抹茶 (matcha) as powder and steep 玉露 (gyokuro) as leaves.",
    guideHref: "/cultivar/gokou",
    source: "https://www.pref.kyoto.jp/chaken/mame_ujihinnshu.html",
    aliases: ["Goko", "Gokō"]
  },
  {
    id: "asahi",
    kanji: "あさひ",
    kana: "あさひ",
    romaji: "Asahi",
    english: "Uji cultivar for tencha",
    category: "cultivar",
    meaning: "Kyoto records Asahi as Hirano No. 11, a selection from Uji tea plants valued for tencha, the tea milled into matcha.",
    buyingTip: "Look for 品種 (cultivar) beside あさひ. A name on the front of a tin alone may be a product name.",
    guideHref: "/cultivar/asahi",
    source: "https://www.pref.kyoto.jp/chaken/mame_ujihinnshu.html"
  },
  {
    id: "asatsuyu",
    kanji: "あさつゆ",
    kana: "あさつゆ",
    romaji: "Asatsuyu",
    english: "Tea cultivar selected from Uji plants",
    category: "cultivar",
    meaning: "Asatsuyu is a Japanese green tea cultivar selected from Uji seed stock. It is also one of the parents of Saemidori.",
    buyingTip: "Read the word beside the name. 煎茶 means sencha leaves and 抹茶 means matcha powder.",
    guideHref: "/cultivar/asatsuyu",
    source: "https://www.naro.go.jp/publicity_report/publication/archive/files/vt_s_1.pdf#page=74"
  },
  {
    id: "benifuuki",
    kanji: "べにふうき",
    kana: "べにふうき",
    romaji: "Benifuuki",
    english: "Aromatic wakocha & methylated-catechin cultivar",
    category: "cultivar",
    meaning: "Bred from Assam-hybrid lineage for Japanese black tea (wakocha) and semi-oxidized teas with floral citrus warmth and brisk structure.",
    buyingTip: "Look for べにふうき on single-origin wakocha tins when you want deeper body and crisp aromatic finish.",
    guideHref: "/cultivar/benifuuki"
  },
  {
    id: "ingredients",
    kanji: "原材料名",
    kana: "げんざいりょうめい",
    romaji: "Genzairyōmei",
    aliases: ["genzairyoumei", "genzairyomei", "原材料", "ingredients"],
    english: "Ingredients",
    category: "package",
    meaning: "大麦 means barley. On a genmaicha packet, 米 means rice, 緑茶 means green tea and 抹茶 means matcha. 日本 in parentheses gives the country of origin for that ingredient.",
    buyingTip: "Look for 抹茶 in the list to check whether the maker added matcha to the blend.",
    guideHref: "/learn/how-to-read-japanese-tea-labels",
    source: "https://www.itoen.jp/products/41783/"
  },
  {
    id: "ingredient-origin",
    kanji: "原料原産地名",
    kana: "げんりょうげんさんちめい",
    romaji: "Genryō gensanchimei",
    aliases: ["原料原産地", "ingredient origin", "genryou gensanchimei"],
    english: "Ingredient origin",
    category: "package",
    meaning: "On a Japanese green tea packet, this tells you where the leaves grew. 国産 means Japan and leaves the prefecture unspecified.",
    buyingTip: "Look for a place such as 静岡県 (Shizuoka Prefecture) here or in parentheses beside 緑茶 in the ingredients.",
    guideHref: "/learn/how-to-read-japanese-tea-labels",
    source: "https://www.caa.go.jp/policies/policy/food_labeling/food_labeling_act/assets/food_labeling_cms201_240328_13.pdf#page=27"
  },
  {
    id: "manufacturing-site",
    kanji: "製造所",
    kana: "せいぞうしょ",
    romaji: "Seizōsho",
    aliases: ["manufacturing site", "seizousho", "factory address"],
    english: "Manufacturing site",
    category: "package",
    meaning: "This address identifies the factory. A tea maker in Kyoto can use leaves grown in another prefecture.",
    buyingTip: "Check the ingredient origin before choosing a tea for its growing region.",
    guideHref: "/learn/how-to-read-japanese-tea-labels",
    source: "https://www.caa.go.jp/policies/policy/food_labeling/information/pamphlets/assets/food_labeling_cms201_261120_01.pdf#page=33"
  },
  {
    id: "tea-bag",
    kanji: "ティーバッグ",
    kana: "てぃーばっぐ",
    romaji: "Tī baggu",
    aliases: ["tea bag", "tea bags"],
    english: "Tea bag",
    category: "package",
    meaning: "ティーバッグ means tea bag. On a box of green tea, 20袋 means 20 bags and 1袋（1.8g） means each bag holds 1.8 g.",
    buyingTip: "The grams measure dry tea. For caffeine, check how much water the maker used and how long the bag steeped.",
    guideHref: "/learn/green-tea-vs-black-tea-caffeine#tea-bag-caffeine",
    source: "https://www.itoen.jp/products/41921/"
  },
  {
    id: "net-contents",
    kanji: "内容量",
    kana: "ないようりょう",
    romaji: "Naiyōryō",
    aliases: ["naiyouryou", "naiyoryo", "正味量", "net weight", "net contents"],
    english: "Net contents",
    category: "package",
    meaning: "内容量 or 正味量 gives the amount in the pack. In 2.3g × 50袋, each of the 50 tea bags holds 2.3 grams.",
    buyingTip: "Multiply the grams per bag by the number of bags to compare the total weight with a loose tea pouch.",
    guideHref: "/learn/how-to-read-japanese-tea-labels",
    source: "https://www.o-cha.net/teacha/nomikata/ryokuchahyouji.html"
  }
];
var blendExamples = [
  {
    label: "抹茶入り玄米茶",
    reading: "Matcha-iri genmaicha",
    explanation: "玄米茶 is green tea with toasted rice. 抹茶入り means matcha is blended in. Strain loose leaves and rice, lift out a tea bag (ティーバッグ) or stir instant powder (インスタント) into water.",
    source: "https://www.itoen.jp/products/61210/",
    names: ["抹茶入玄米茶", "まっちゃいりげんまいちゃ", "genmaicha with matcha", "matcha genmaicha"],
    added: "matcha",
    base: "genmaicha"
  },
  {
    label: "一番茶入りほうじ茶",
    reading: "Ichibancha-iri hojicha",
    explanation: "ほうじ茶 is roasted tea. 一番茶入り means it includes first-harvest tea. The wording alone gives no percentage.",
    source: "https://www.itoen.jp/products/41784/",
    names: [
      "一番茶入ほうじ茶",
      "一番茶入り焙じ茶",
      "いちばんちゃいりほうじちゃ",
      "ichibancha iri houjicha",
      "ichibancha iri hōjicha"
    ],
    added: "ichibancha",
    base: "hojicha"
  }
];
var labelExamples = [
  { label: "宇治抹茶", reading: "Uji matcha", explanation: "宇治 is Uji. 抹茶 is powdered matcha." },
  { label: "八女玉露", reading: "Yame gyokuro", explanation: "八女 is Yame. 玉露 is shade-grown gyokuro." },
  {
    label: "静岡深蒸し茶",
    reading: "Shizuoka fukamushicha",
    explanation: "静岡 is Shizuoka. 深蒸し茶 means deep-steamed tea."
  },
  { label: "鹿児島煎茶", reading: "Kagoshima sencha", explanation: "鹿児島 is Kagoshima. 煎茶 is sencha." }
];
function normalizeForLookup(value) {
  return value.normalize("NFKC").toLowerCase().replace(/[ァ-ヶ]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 96)).replace(/[\s'’・-]/g, "");
}
var blendsByName = new Map(blendExamples.flatMap((example) => [example.label, example.reading, ...example.names].map((name) => [normalizeForLookup(name), example])));
function findTeaBlend(query) {
  return blendsByName.get(normalizeForLookup(query));
}
var labelGuideNames = [
  {
    id: "minekaori",
    kanji: "みねかおり",
    kana: "みねかおり",
    romaji: "Minekaori",
    english: "Cultivar bred for pan-fired tea",
    category: "cultivar",
    meaning: "Minekaori is a cross between Yabukita and Unkai bred in Miyazaki.",
    buyingTip: "Check the tea style before brewing. 釜炒り茶 means pan-fired tea and 白茶 means white tea.",
    guideHref: "/cultivar/minekaori"
  },
  {
    id: "yutakamidori",
    kanji: "ゆたかみどり",
    kana: "ゆたかみどり",
    romaji: "Yutakamidori",
    english: "Early-harvest cultivar common in Kagoshima",
    category: "cultivar",
    meaning: "Yutakamidori is the name of the tea plant. Growers in southern Japan use it for sencha.",
    buyingTip: "Look for 深蒸し beside the name to identify deep-steamed leaves.",
    guideHref: "/cultivar/yutakamidori"
  },
  {
    id: "sayamakaori",
    kanji: "さやまかおり",
    kana: "さやまかおり",
    romaji: "Sayamakaori",
    english: "Cold-hardy cultivar bred in Saitama",
    category: "cultivar",
    meaning: "Sayamakaori is a cultivar selected from a Yabukita seedling.",
    buyingTip: "Check the origin separately. 狭山茶 identifies Sayama tea and さやまかおり names the plant.",
    guideHref: "/cultivar/sayamakaori"
  },
  {
    id: "zairai",
    kanji: "在来",
    kana: "ざいらい",
    romaji: "Zairai",
    aliases: ["在来種", "ざいらいしゅ", "zairai shu"],
    english: "Local seed-grown tea plants",
    category: "cultivar",
    meaning: "Zairai describes a local population of tea plants grown from seed. Individual plants can differ.",
    buyingTip: "Read 在来種 as a group of plants. Look for 煎茶 or another style to decide how to brew the leaves.",
    guideHref: "/cultivar/zairai"
  }
];
var searchableLabels = [...teaLabelTerms, ...labelGuideNames];
var labelParts = searchableLabels.flatMap((term) => {
  const names = [term.kanji, term.kana, term.romaji, ...term.aliases ?? []].map(normalizeForLookup);
  if ((term.category === "origin-quality" || term.category === "processing") && term.id.endsWith("-cha")) {
    names.push(...names.map((name) => name.replace(/(茶|ちゃ|cha)$/, "")));
  }
  return names.map((name) => ({ name, term }));
});
var termByName = new Map(labelParts.map(({ name, term }) => [name, term]));
function teaTypeLabelSlug(query) {
  const term = termByName.get(normalizeForLookup(query));
  return term?.category === "tea-type" ? term.id : undefined;
}
function grainTeaSlug(query) {
  const id = teaTypeLabelSlug(query);
  return id === "mugicha" || id === "sobacha" ? id : undefined;
}
function grainTranslationName(query) {
  const name = /^(.+?)\s*英文$/.exec(query.trim())?.[1];
  return name && grainTeaSlug(name) ? name : undefined;
}
function grainLabel(query) {
  const slug = grainTeaSlug(query);
  return slug && teaLabelTerms.find((term) => term.id === slug);
}
function splitLabel(query, prefix = []) {
  const exact = termByName.get(query);
  if (exact)
    return prefix.includes(exact) ? [] : [...prefix, exact];
  if (!prefix.length && query.endsWith("てぃーばっぐ")) {
    const blend = blendsByName.get(query.slice(0, -"てぃーばっぐ".length));
    if (blend)
      return [blend.added, blend.base, "tea-bag"].flatMap((id) => teaLabelTerms.filter((term) => term.id === id));
  }
  if (prefix.length >= 2)
    return [];
  return labelParts.reduce((result, { name, term }) => {
    if (result.length || !query.startsWith(name) || prefix.includes(term))
      return result;
    return splitLabel(query.slice(name.length), [...prefix, term]);
  }, []);
}
function weightedTeaLabel(raw) {
  if (raw.length > 64)
    return;
  const match = /^(.+?)\s*(\d{1,5}(?:\.\d{1,3})?)\s*(kg|g|グラム)$/i.exec(raw.normalize("NFKC").trim());
  if (!match || !Number(match[2]))
    return;
  const name = match[1].trim();
  if (/[+\d.-]$/.test(name))
    return;
  if (!findTeaBlend(name) && !splitLabel(normalizeForLookup(name)).some((term) => term.category === "tea-type" || term.id === "kaga-bocha"))
    return;
  return { name, weight: `${Number(match[2])} ${match[3].toLowerCase() === "kg" ? "kg" : "g"}` };
}
function matchTeaPackageLabel(raw) {
  if (raw.length > 64)
    return;
  const label = weightedTeaLabel(raw)?.name ?? raw.normalize("NFKC").trim();
  const englishPacket = /^(?:(?:kamairi|mushi)[ -]?sei[ -]?tamaryokucha|guricha)$/i.test(label) || /^h(?:ou|ō|o)jicha latte (?:mix|powder)$/i.test(label) || label !== raw.normalize("NFKC").trim() && /^h(?:ou|ō|o)jicha powder$/i.test(label);
  if (!englishPacket && !/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(label))
    return;
  const query = label.replace(/^静岡県(?:産)?$/, "静岡茶");
  const blend = findTeaBlend(query);
  if (/^(?:紅茶エキスパウダー|インスタント紅茶|和紅茶パウダー)$/.test(query)) {
    const section = query === "和紅茶パウダー" ? "wakocha-powder" : "black-tea-extract";
    return { query, baseGuide: undefined, guides: new Set([`/tea/japanese-black-tea#${section}`]) };
  }
  const terms = blend || readTeaPacket(query) ? searchTeaLabels(query) : splitLabel(normalizeForLookup(query));
  if (!terms.length)
    return;
  return {
    query: query === raw.normalize("NFKC") ? raw : query,
    baseGuide: blend ? terms.find((term) => term.id === blend.base)?.guideHref : terms.some((term) => term.id === "sencha") ? terms.find((term) => term.id === "fukamushi-cha")?.guideHref : undefined,
    guides: new Set(terms.map((term) => term.guideHref).filter(Boolean))
  };
}
var riceIngredients = "米（日本）、緑茶（日本）、抹茶（日本）";
var ingredients = new Map([
  ["大麦", "Barley"],
  ["烏龍茶", "Oolong tea"],
  ["ウーロン茶", "Oolong tea"],
  ["紅茶", "Black tea"],
  ["六条大麦", "Six-row barley"],
  ["二条大麦", "Two-row barley"],
  ["緑茶", "Green tea"],
  ["米", "Rice"],
  ["抹茶", "Matcha"]
]);
var prefectureOrigins = teaAreaPrefectures.flatMap(([name, kanji]) => {
  const suffix = kanji === "北海道" ? "" : kanji === "東京" ? "都" : kanji === "京都" || kanji === "大阪" ? "府" : "県";
  const place = name === "Hokkaido" ? name : name === "Tokyo" ? "Tokyo Metropolis" : `${name} Prefecture`;
  return [`${kanji}${suffix}`, `${kanji}${suffix}産`].map((key) => [key, place]);
});
var origins = new Map([
  ["カナダ", "Canada"],
  ["日本", "Japan"],
  ["国産", "Japan"],
  ...prefectureOrigins
]);
function readIngredients(line) {
  const itemList = line.replace(/^原材料名?:?/, "");
  if (itemList === line && !/[、,(]/.test(line) && !/^[六二]条大麦$/.test(line))
    return;
  const items = itemList.split(/[、,]/);
  if (items.length > ingredients.size)
    return;
  const parts = items.map((item) => {
    const match = /^([^()]+)(?:\(([^()]+)\))?$/.exec(item);
    if (!match)
      return;
    const name = ingredients.get(match[1]);
    const origin = origins.get(match[2]);
    if (!name || match[2] && !origin)
      return;
    return origin ? `${name} (${origin})` : name;
  });
  if (parts.some((part) => !part))
    return;
  return { id: "ingredients", text: parts.join(" · ") };
}
var headings = {
  賞味期限: "Best before",
  消費期限: "Use by",
  摘採日: "Picked",
  袋詰め日: "Bagged",
  製造年月日: "Manufactured"
};
function readTeaDate(value) {
  const input = value.normalize("NFKC").trim();
  const kind = Object.keys(headings).find((key) => input.startsWith(key));
  const stamp = kind ? input.slice(kind.length).replace(/^\s*:?\s*/, "") : input;
  const match = /^(?:(令和|[Rr])\s*(元|\d{1,2})|(\d{4}))\s*(?:年\s*(\d{1,2})月(?:\s*(\d{1,2})日)?|([./-])(\d{1,2})(?:\6(\d{1,2}))?)$/.exec(stamp);
  if (!match || match[2] === "元" && match[1] !== "令和")
    return;
  const eraYear = match[2] === "元" ? 1 : Number(match[2]);
  const year = match[1] ? 2018 + eraYear : Number(match[3]);
  const month = Number(match[4] ?? match[7]);
  const rawDay = match[5] ?? match[8];
  if (year < 1000 || month < 1 || month > 12 || match[1] && (eraYear < 1 || eraYear === 1 && month < 5))
    return;
  const last = new Date(Date.UTC(year, month, 0)).getUTCDate();
  if (rawDay === undefined && kind === "消費期限")
    return;
  const through = rawDay === undefined && kind === "賞味期限";
  const day = Number(rawDay ?? (through ? last : 1));
  if (day < 1 || day > last)
    return;
  const date = new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
    timeZone: "UTC",
    month: "long",
    day: rawDay || through ? "numeric" : undefined,
    year: "numeric"
  });
  return { label: through ? "Best before through" : kind ? headings[kind] : "Date", date };
}
function readBottleLine(line) {
  if (line.length > 128 || !/カフェイン|1\s*本/.test(line))
    return;
  const amounts = /(?:カテキン\s*:?\s*(\d{1,4}(?:\.\d{1,3})?)\s*mg\s*[、,]\s*)?カフェイン\s*:?\s*(\d{1,4}(?:\.\d{1,3})?)\s*mg/i.exec(line);
  if (amounts && amounts.index !== 0 && amounts.index + amounts[0].length !== line.length)
    return;
  const unit = amounts ? line.replace(amounts[0], "").trim() : line;
  const basis = unit.replace(/^【\s*(.+?)\s*】$/, "$1").replace(/^表示単位\s*:?\s*/, "");
  const bottle = /^1\s*本(?:\s*\(\s*([1-9]\d{0,3})\s*ml\s*\))?\s*(?:当たり|あたり)$/i.exec(basis);
  const perHundred = /^100\s*ml\s*(?:当たり|あたり)$/i.test(basis);
  if (unit && !bottle && !perHundred)
    return;
  const volume = bottle?.[1] ? ` ${bottle[1]} ml` : "";
  if (!amounts)
    return {
      id: "caffeine",
      text: `The listed amounts cover the whole${volume} bottle. Look for カフェイン to find caffeine.`
    };
  const serving = bottle ? ` for the whole${volume} bottle` : perHundred ? " per 100 ml" : "";
  const [, catechins, caffeine] = amounts;
  const extra = catechins ? ` Catechins: ${catechins} mg${serving}.` : "";
  const reminder = serving ? "" : " Check 表示単位 for the serving size.";
  return { id: "caffeine", text: `Caffeine: ${caffeine} mg${serving}.${extra}${reminder}` };
}
function readTeaPacket(query) {
  const stamp = readTeaDate(query);
  if (stamp) {
    const heading = teaLabelTerms.find((term) => Object.hasOwn(headings, term.kanji) && query.trimStart().startsWith(term.kanji));
    if (!heading)
      return;
    return { id: heading.id, text: `${stamp.label} · ${stamp.date}` };
  }
  const normalized = query.normalize("NFKC").trim();
  const bottleLine = readBottleLine(normalized);
  if (bottleLine)
    return bottleLine;
  const yearOnly = /^賞味期限\s*(R\d{1,2}|令和(?:元|\d{1,2})年)$/i.exec(normalized);
  if (yearOnly) {
    const code = yearOnly[1].toUpperCase();
    const year = REIWA_REFERENCE_TABLE.find((row) => row.code === code || row.kanji === code);
    if (year)
      return {
        id: "shomikigen",
        text: "Best before · " + year.kanji + " (" + year.gregorianYear + "). Check the packet for the month and any printed day."
      };
  }
  const singleBag = /^1袋\s*\(\s*(\d{1,3}(?:\.\d{1,3})?)\s*g\s*\)$/i.exec(normalized);
  if (singleBag && Number(singleBag[1]))
    return { id: "tea-bag", text: "One bag holds " + Number(singleBag[1]) + " g." };
  const line = normalized.replace(/\s/g, "");
  const net = /^(?:内容量|正味量)\s*:?\s*(\d{1,5}(?:\.\d{1,3})?)\s*(kg|g|グラム)$/i.exec(normalized);
  if (net && Number(net[1]))
    return {
      id: "net-contents",
      text: `Net weight: ${Number(net[1])} ${net[2].toLowerCase() === "kg" ? "kg" : "g"}.`
    };
  const originLine = /^原料原産地名?:?(.+)$/.exec(line);
  if (originLine) {
    const place = origins.get(originLine[1]);
    if (place)
      return { id: "ingredient-origin", text: `Ingredient origin: ${place}.` };
    return;
  }
  const list = readIngredients(line);
  if (list)
    return list;
  if (/\d\s+\d/.test(normalized))
    return;
  const bagLabel = line.startsWith("ティーバッグ");
  const amount = /^(?:(?:内容量|正味量):?)?(?:(\d{1,5}(?:\.\d{1,3})?)g)?(\()?(\d{1,3}(?:\.\d{1,3})?)g[×xX*](\d{1,4})袋(\))?$/i.exec(bagLabel ? line.slice("ティーバッグ".length) : line);
  if (!amount || Boolean(amount[1]) !== Boolean(amount[2]) || Boolean(amount[2]) !== Boolean(amount[5]))
    return;
  const grams = Number(amount[3]);
  const count = Number(amount[4]);
  const total = Math.round(grams * 1000) * count / 1000;
  if (!total || amount[1] && Number(amount[1]) !== total)
    return;
  return {
    id: bagLabel ? "tea-bag" : "net-contents",
    text: `${count} tea ${count === 1 ? "bag" : "bags"} × ${grams} g each = ${total} g in the pack.`
  };
}
var fieldCache = new Map;
function lookupFields(term) {
  const cached = fieldCache.get(term);
  if (cached)
    return cached;
  const fields = [
    term.id,
    term.kanji,
    term.kana,
    term.romaji,
    ...term.aliases ?? [],
    term.english,
    term.meaning,
    term.buyingTip
  ];
  const index = fields.map((field) => {
    const lower = field.toLowerCase();
    return { lower, normalized: normalizeForLookup(lower) };
  });
  fieldCache.set(term, index);
  return index;
}
var matchaAdded = {
  id: "matcha-iri",
  kanji: "抹茶入り",
  kana: "まっちゃいり",
  romaji: "Matcha-iri",
  category: "tea-type",
  english: "With added matcha",
  meaning: "入り means the product contains the named ingredient. 抹茶入り玄米茶 is genmaicha with matcha added.",
  buyingTip: "Read the name after 入り to find the base tea. For pure powder, check the ingredients for matcha alone.",
  guideHref: "/learn/matcha-tea-bags-vs-powder"
};
var matchaAddedNames = new Set([matchaAdded.kanji, matchaAdded.kana, matchaAdded.romaji].map(normalizeForLookup));
function comparisonTerms(query) {
  const names = query.normalize("NFKC").split(/\/|\s+vs\.?\s+/i);
  if (names.length !== 2)
    return;
  const [first, second] = names.map(normalizeForLookup).map((name) => matchaAddedNames.has(name) ? matchaAdded : termByName.get(name));
  if (!first || !second)
    return;
  return first === second ? [first] : [first, second];
}
function searchTeaLabels(query, category) {
  const labels = query.trim() ? searchableLabels : teaLabelTerms;
  const scoped = category && category !== "all" ? labels.filter((term) => term.category === category) : labels;
  const weighted = weightedTeaLabel(query);
  const rawQuery = (weighted?.name ?? grainTranslationName(query) ?? query.trim()).toLowerCase();
  if (!rawQuery) {
    return scoped;
  }
  const packet = readTeaPacket(rawQuery);
  if (packet)
    return scoped.filter((term) => term.id === packet.id);
  const blend = findTeaBlend(rawQuery);
  if (blend)
    return [blend.added, blend.base].flatMap((id) => scoped.filter((term) => term.id === id));
  const pair = comparisonTerms(rawQuery);
  if (pair)
    return pair.filter((term) => !category || category === "all" || term.category === category);
  const normalizedQuery = normalizeForLookup(rawQuery);
  if (matchaAddedNames.has(normalizedQuery))
    return !category || category === "all" || category === matchaAdded.category ? [matchaAdded] : [];
  if (!normalizedQuery)
    return [];
  const grain = grainTeaSlug(rawQuery.normalize("NFKC").replace(/\s*\d+(?:\.\d+)?\s*(?:kg|g|グラム)$/, ""));
  if (grain)
    return scoped.filter((term) => term.id === grain);
  const exact = termByName.get(normalizedQuery);
  if (exact && labelGuideNames.some((name) => name === exact))
    return scoped.includes(exact) ? [exact] : [];
  const parts = exact && !weighted ? [] : splitLabel(normalizedQuery);
  if (parts.length)
    return parts.filter((term) => scoped.includes(term));
  const matches = scoped.filter((term) => lookupFields(term).some(({ lower, normalized }) => lower.includes(rawQuery) || normalized.includes(normalizedQuery)));
  return exact && scoped.includes(exact) ? [exact, ...matches.filter((term) => term !== exact)] : matches;
}
var picturedLabels = new Set([
  "sencha",
  "fukamushi-cha",
  "gyokuro",
  "kabusecha",
  "matcha",
  "hojicha",
  "genmaicha",
  "kukicha",
  "kamairicha",
  "wakocha",
  "hakucha"
]);
function labelChartMatch(query, category) {
  const term = termByName.get(normalizeForLookup(query));
  if (!term || !picturedLabels.has(term.id) || category !== "all" && category !== term.category)
    return;
  return term;
}
var printedPlaces = new Set([
  "宇治茶",
  "静岡茶",
  "八女茶",
  "鹿児島茶",
  "嬉野茶",
  "西尾抹茶",
  "知覧茶",
  "みやざき茶",
  "くまもと茶",
  "伊勢茶",
  "朝宮茶",
  "大和茶",
  "狭山茶",
  "加賀棒茶"
]);
function regionalChartMatch(query, category) {
  if (category !== "all" && category !== "origin-quality")
    return;
  const term = termByName.get(normalizeForLookup(query));
  if (term && printedPlaces.has(term.kanji))
    return term;
}
var dateChartHeadings = new Set(["賞味期限", "摘採日", "製造年月日", "袋詰め日"]);
function dateChartMatch(query, category) {
  const term = termByName.get(normalizeForLookup(query));
  if (term && dateChartHeadings.has(term.kanji) && (category === "all" || term.category === category))
    return term;
}
export {
  TEA_LABEL_CATEGORY_LABELS,
  blendExamples,
  dateChartMatch,
  findTeaBlend,
  grainLabel,
  grainTranslationName,
  labelChartMatch,
  labelExamples,
  labelGuideNames,
  matchTeaPackageLabel,
  readTeaDate,
  readTeaPacket,
  regionalChartMatch,
  riceIngredients,
  searchTeaLabels,
  teaAreaPrefectures,
  teaLabelTerms,
  teaTypeLabelSlug,
  weightedTeaLabel
};
