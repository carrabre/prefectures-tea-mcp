// Generated snapshot of the open data and calculators behind https://www.prefecturestea.com (2026-12-20).
// Data: MAFF (農林水産省), MEXT (文部科学省), EFSA, USDA FoodData Central and the cited studies. Do not edit by hand.
// lib/csv-cell.ts
function csvCell(value) {
  if (value === null)
    return "";
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

// lib/kyoto-market-sources.ts
var kyotoMarketReport = "https://ujicha.or.jp/wp-content/uploads/2026/07/%E3%80%90%E4%BF%AE%E6%AD%A3%E3%80%912026%E5%B9%B4%E5%BA%A6%E8%8C%B6%E4%BE%A1%E6%A0%BC%E3%81%AE%E7%8A%B6%E6%B3%81%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6.pdf";
var kyotoMarketTables = "https://ujicha.or.jp/wp-content/uploads/2026/07/%EF%BC%88%E4%BF%AE%E6%AD%A3%EF%BC%89%E3%80%90%E5%88%A5%E7%B4%99%E8%B3%87%E6%96%99%E3%80%91%E5%B9%B4%E5%BA%A6%E5%88%A5%E4%B8%80%E7%95%AA%E8%8C%B6%E5%8F%96%E5%BC%95%E6%95%B0%E9%87%8F%E5%85%A8%E8%BE%B2%E8%8C%B6%E5%B8%82%E5%A0%B4%E3%83%87%E3%83%BC%E3%82%BF%E3%83%BB%E5%B9%B3%E5%9D%87%E5%8D%98%E4%BE%A1.pdf";
// lib/metadata.ts
var SITE_URL = process.env.NEXT_PUBLIC_URL ?? "https://www.prefecturestea.com";
var SITE_NAME = "Prefectures";
var FULL_SITE_NAME = "Prefectures Tea";
var HOME_TITLE = `${FULL_SITE_NAME} — Single-Origin Japanese Loose Leaf Tea`;
var TITLE_SUFFIX = ` — ${SITE_NAME}`;
var editorialJpegHeights = new Map([
  ["/recipes/iced-matcha-cold-foam.jpg", 1151],
  ["/recipes/matcha-ice-cream.jpg", 1094]
]);

// lib/spring-harvest.ts
var springHarvest = [
  [2017, 28200, 414, 116800, 23400],
  [2018, 27800, 472, 131200, 26200],
  [2019, 27100, 432, 117100, 23500],
  [2020, 26200, 413, 108100, 21200],
  [2021, 25300, 419, 106100, 21100],
  [2022, 24400, 475, 116000, 22600],
  [2023, 23800, 448, 106600, 21000],
  [2024, 23500, 493, 115900, 22300],
  [2025, 22300, 461, 102800, 20000],
  [2026, 22000, 571, 125600, 24100]
].map(([year, pluckedHa, freshKgPer10a, freshTonnes, arachaTonnes]) => ({
  year,
  pluckedHa,
  freshKgPer10a,
  freshTonnes,
  arachaTonnes,
  status: year === 2026 ? "preliminary" : "historical"
}));
var freshTotal = springHarvest.reduce((sum, row) => sum + row.freshTonnes, 0);
var arachaTotal = springHarvest.reduce((sum, row) => sum + row.arachaTonnes, 0);
var springLeafRatio = { freshTotal, arachaTotal, kgPerKg: (freshTotal / arachaTotal).toFixed(1) };
var trendPrefectures = ["Shizuoka", "Kagoshima", "Mie", "Kyoto", "Saitama"];
var trendSource = "https://www.maff.go.jp/j/tokei/kouhyou/sakumotu/sakkyou_kome/pdf/syukaku_1tya_26.pdf#page=2";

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

// lib/tea-production-data.ts
var teaProductionPrefectures = {
  shizuoka: { name: "Shizuoka", nameJa: "静岡", guideSlug: "shizuoka-tea" },
  kagoshima: { name: "Kagoshima", nameJa: "鹿児島", guideSlug: "kagoshima-tea" },
  mie: { name: "Mie", nameJa: "三重", guideSlug: "ise-tea-mie" },
  miyazaki: { name: "Miyazaki", nameJa: "宮崎", guideSlug: "miyazaki-tea" },
  kyoto: { name: "Kyoto", nameJa: "京都", guideSlug: "uji-tea-kyoto" },
  fukuoka: { name: "Fukuoka", nameJa: "福岡", guideSlug: "yame-tea-fukuoka" },
  nara: { name: "Nara", nameJa: "奈良", guideSlug: "yamato-tea-nara" },
  kumamoto: { name: "Kumamoto", nameJa: "熊本", guideSlug: "kumamoto-tea" },
  saga: { name: "Saga", nameJa: "佐賀", guideSlug: "ureshino-tea-saga" },
  saitama: { name: "Saitama", nameJa: "埼玉", guideSlug: "sayama-tea-saitama" },
  aichi: { name: "Aichi", nameJa: "愛知", guideSlug: "nishio-tea-aichi" },
  nagasaki: { name: "Nagasaki", nameJa: "長崎", guideSlug: null },
  shiga: { name: "Shiga", nameJa: "滋賀", guideSlug: "asamiya-tea-shiga" },
  oita: { name: "Oita", nameJa: "大分", guideSlug: null },
  gifu: { name: "Gifu", nameJa: "岐阜", guideSlug: null },
  ibaraki: { name: "Ibaraki", nameJa: "茨城", guideSlug: "sashima-tea-ibaraki" },
  kochi: { name: "Kochi", nameJa: "高知", guideSlug: "goishicha-kochi" },
  kanagawa: { name: "Kanagawa", nameJa: "神奈川", guideSlug: null },
  tokushima: { name: "Tokushima", nameJa: "徳島", guideSlug: "awa-bancha-tokushima" },
  shimane: { name: "Shimane", nameJa: "島根", guideSlug: null },
  yamaguchi: { name: "Yamaguchi", nameJa: "山口", guideSlug: null },
  okayama: { name: "Okayama", nameJa: "岡山", guideSlug: null },
  ehime: { name: "Ehime", nameJa: "愛媛", guideSlug: null },
  hyogo: { name: "Hyogo", nameJa: "兵庫", guideSlug: null },
  tokyo: { name: "Tokyo", nameJa: "東京", guideSlug: null },
  yamanashi: { name: "Yamanashi", nameJa: "山梨", guideSlug: null },
  okinawa: { name: "Okinawa", nameJa: "沖縄", guideSlug: "sanpin-cha-okinawa" },
  tottori: { name: "Tottori", nameJa: "鳥取", guideSlug: null },
  chiba: { name: "Chiba", nameJa: "千葉", guideSlug: null },
  nagano: { name: "Nagano", nameJa: "長野", guideSlug: null },
  hiroshima: { name: "Hiroshima", nameJa: "広島", guideSlug: null },
  wakayama: { name: "Wakayama", nameJa: "和歌山", guideSlug: null },
  niigata: { name: "Niigata", nameJa: "新潟", guideSlug: "murakami-tea-niigata" },
  tochigi: { name: "Tochigi", nameJa: "栃木", guideSlug: null },
  miyagi: { name: "Miyagi", nameJa: "宮城", guideSlug: null },
  ishikawa: { name: "Ishikawa", nameJa: "石川", guideSlug: "kaga-bocha-ishikawa" },
  kagawa: { name: "Kagawa", nameJa: "香川", guideSlug: null },
  gunma: { name: "Gunma", nameJa: "群馬", guideSlug: null },
  iwate: { name: "Iwate", nameJa: "岩手", guideSlug: null },
  fukui: { name: "Fukui", nameJa: "福井", guideSlug: null },
  toyama: { name: "Toyama", nameJa: "富山", guideSlug: "batabata-cha-toyama" },
  fukushima: { name: "Fukushima", nameJa: "福島", guideSlug: null }
};
var productionRows = [
  [2015, "shizuoka", 31800, 12600, 16300],
  [2015, "kagoshima", 22700, 7570, 8020],
  [2015, "mie", 6830, 3260, 2830],
  [2015, "miyazaki", 3620, 1370, 1230],
  [2015, "kyoto", 3190, 1550, 1410],
  [2015, "fukuoka", 1940, 1150, 1440],
  [2015, "nara", 1700, 1030, 648],
  [2015, "kumamoto", 1140, 667, 1140],
  [2015, "saga", 1240, 671, 802],
  [2015, "saitama", 598, 464, 652],
  [2015, "aichi", 887, 624, 495],
  [2015, "nagasaki", 709, 420, 625],
  [2016, "shizuoka", 30700, 12100, 15900],
  [2016, "kagoshima", 24600, 7440, 7890],
  [2016, "mie", 6370, 2870, 2780],
  [2016, "miyazaki", 3760, 1210, 1220],
  [2016, "kyoto", 3190, 1560, 1420],
  [2016, "fukuoka", 1870, 1080, 1460],
  [2016, "nara", 1720, 994, 637],
  [2016, "kumamoto", 1280, 687, 1070],
  [2016, "saga", 1240, 654, 774],
  [2016, "saitama", 652, 520, 687],
  [2016, "aichi", 914, 546, 488],
  [2016, "nagasaki", 775, 455, 623],
  [2017, "shizuoka", 30800, 11000, 15600],
  [2017, "kagoshima", 26600, 7880, 7930],
  [2017, "mie", 6130, 2560, 2720],
  [2017, "miyazaki", 3770, 1310, 1210],
  [2017, "kyoto", 3160, 1460, 1410],
  [2017, "fukuoka", 1920, 1010, 1440],
  [2017, "nara", 1710, 1010, 642],
  [2017, "kumamoto", 1290, 605, 1030],
  [2017, "saga", 1170, 623, 766],
  [2017, "saitama", 698, 457, 674],
  [2017, "aichi", 880, 526, 478],
  [2017, "nagasaki", 718, 426, 596],
  [2018, "shizuoka", 33400, 12700, 15100],
  [2018, "kagoshima", 28100, 8770, 7990],
  [2018, "mie", 6240, 2790, 2690],
  [2018, "miyazaki", 3800, 1260, 1190],
  [2018, "kyoto", 3070, 1420, 1400],
  [2018, "fukuoka", 1890, 951, 1440],
  [2018, "kumamoto", 1260, 594, 1020],
  [2018, "saga", 1270, 602, 723],
  [2018, "saitama", 898, 477, 657],
  [2018, "aichi", 863, 542, 468],
  [2018, "nagasaki", 733, 396, 578],
  [2019, "shizuoka", 29500, 11000, 14400],
  [2019, "kagoshima", 28000, 8270, 7960],
  [2019, "mie", 5910, 2480, 2620],
  [2019, "miyazaki", 3510, 1250, 1160],
  [2019, "kyoto", 2900, 1310, 1400],
  [2019, "fukuoka", 1780, 957, 1490],
  [2019, "kumamoto", 1270, 600, 980],
  [2019, "saga", 1240, 574, 679],
  [2019, "saitama", 881, 449, 629],
  [2019, "aichi", 832, 504, 463],
  [2019, "nagasaki", 693, 373, 559],
  [2020, "shizuoka", 25200, 9420, 13700],
  [2020, "kagoshima", 23900, 8010, 7970],
  [2020, "mie", 5080, 2090, 2520],
  [2020, "miyazaki", 3060, 1090, 1080],
  [2020, "kyoto", 2360, 1250, 1390],
  [2020, "fukuoka", 1600, 865, 1480],
  [2020, "nara", 1490, 950, 585],
  [2020, "kumamoto", 1120, 594, 950],
  [2020, "saga", 1140, 533, 635],
  [2020, "saitama", 754, 440, 610],
  [2020, "aichi", 744, 454, 425],
  [2020, "nagasaki", 578, 322, 510],
  [2020, "shiga", 549, 218, 339],
  [2020, "oita", 549, 286, 438],
  [2020, "gifu", 470, 269, 457],
  [2020, "ibaraki", 260, 109, 156],
  [2020, "kochi", 168, 85, 188],
  [2020, "kanagawa", 146, 90, 131],
  [2020, "tokushima", 118, 90, 188],
  [2020, "shimane", 115, 40, 69],
  [2020, "yamaguchi", 72, 26, 41],
  [2020, "okayama", 51, 25, 40],
  [2020, "ehime", 44, 38, 75],
  [2020, "hyogo", 42, 21, 41],
  [2020, "tokyo", 41, 30, 43],
  [2020, "yamanashi", 31, 27, 51],
  [2020, "okinawa", 24, 8, 15],
  [2020, "tottori", 20, 6, 8],
  [2020, "chiba", 18, 15, 22],
  [2020, "nagano", 13, 13, 24],
  [2020, "hiroshima", 10, 5, 7],
  [2020, "wakayama", 8, 7, 16],
  [2020, "niigata", 8, 5, 13],
  [2020, "tochigi", 5, 3, 6],
  [2020, "miyagi", 1, 1, 2],
  [2020, "ishikawa", 1, 1, 4],
  [2020, "fukui", 0, 0, 1],
  [2021, "shizuoka", 29700, 9680, 13000],
  [2021, "kagoshima", 26500, 7950, 7960],
  [2021, "mie", 5360, 1980, 2400],
  [2021, "miyazaki", 3050, 1000, 1060],
  [2021, "kyoto", 2450, 1060, 1370],
  [2021, "fukuoka", 1650, 888, 1450],
  [2021, "kumamoto", 1280, 669, 920],
  [2021, "saitama", 728, 381, 595],
  [2022, "shizuoka", 28600, 10500, 12300],
  [2022, "kagoshima", 26700, 8140, 7900],
  [2022, "mie", 5250, 2370, 2320],
  [2022, "miyazaki", 3000, 1030, 1050],
  [2022, "kyoto", 2600, 1160, 1400],
  [2022, "fukuoka", 1750, 893, 1440],
  [2022, "kumamoto", 1290, 675, 900],
  [2022, "saitama", 729, 418, 536],
  [2023, "shizuoka", 27200, 9060, 11800],
  [2023, "kagoshima", 26100, 8440, 7810],
  [2023, "mie", 5220, 1960, 2280],
  [2023, "miyazaki", 2940, 970, 1030],
  [2023, "kyoto", 2640, 1110, 1400],
  [2023, "fukuoka", 1750, 901, 1430],
  [2023, "kumamoto", 1320, 622, 870],
  [2023, "saitama", 793, 428, 543],
  [2024, "shizuoka", 25800, 1e4, 11600],
  [2024, "kagoshima", 27000, 8450, 7790],
  [2024, "mie", 5020, 2120, 2280],
  [2024, "miyazaki", 2640, 973, 1000],
  [2024, "kyoto", 2780, 1320, 1300],
  [2024, "fukuoka", 1650, 970, 1420],
  [2024, "kumamoto", 1200, 626, 799],
  [2024, "saitama", 838, 450, 547],
  [2025, "shizuoka", 24100, 8120, 10500],
  [2025, "kagoshima", 30000, 8440, 7670],
  [2025, "mie", 4860, 1940, 2280],
  [2025, "miyazaki", 2880, 817, 950],
  [2025, "kyoto", 2280, 1070, 1310],
  [2025, "fukuoka", 1850, 849, 1390],
  [2025, "kumamoto", 1140, 501, 755],
  [2025, "saitama", 921, 460, 550]
];
var prefectureProduction = productionRows.map(([year, prefecture, aracha, firstFlushAracha, pluckedHa]) => ({
  year,
  prefecture,
  aracha,
  firstFlushAracha,
  pluckedHa
}));
var nationalRows = [
  [2015, 79500, null, 76400, false],
  [2016, 80200, null, 77100, false],
  [2017, 82000, null, 78800, false],
  [2018, 86300, null, 81500, false],
  [2019, 81700, null, 76500, false],
  [2020, 69800, 27500, null, true],
  [2021, 78100, null, 70700, false],
  [2022, 77200, null, 69900, false],
  [2023, 75200, null, 68000, false],
  [2024, 73900, null, 66900, false],
  [2025, 75100, null, 68000, false]
];
var nationalProduction = nationalRows.map(([year, aracha, firstFlushAracha, mainPrefectureTotal, fullSurvey]) => ({
  year,
  aracha,
  firstFlushAracha,
  mainPrefectureTotal,
  fullSurvey
}));
var areaRows = [
  [2015, "shizuoka", 17800],
  [2015, "kagoshima", 8610],
  [2015, "mie", 3040],
  [2015, "miyazaki", 1450],
  [2015, "kyoto", 1580],
  [2015, "fukuoka", 1560],
  [2015, "nara", 726],
  [2015, "kumamoto", 1420],
  [2015, "saga", 891],
  [2015, "saitama", 890],
  [2015, "aichi", 555],
  [2015, "nagasaki", 750],
  [2015, "shiga", 617],
  [2015, "oita", 451],
  [2015, "gifu", 806],
  [2015, "ibaraki", 358],
  [2015, "kochi", 419],
  [2015, "kanagawa", 259],
  [2015, "tokushima", 254],
  [2015, "shimane", 194],
  [2015, "yamaguchi", 80],
  [2015, "okayama", 127],
  [2015, "ehime", 132],
  [2015, "hyogo", 127],
  [2015, "tokyo", 144],
  [2015, "yamanashi", 113],
  [2015, "okinawa", 31],
  [2015, "tottori", 10],
  [2015, "chiba", 203],
  [2015, "nagano", 75],
  [2015, "hiroshima", 61],
  [2015, "wakayama", 31],
  [2015, "niigata", 22],
  [2015, "tochigi", 66],
  [2015, "miyagi", 14],
  [2015, "ishikawa", 5],
  [2015, "kagawa", 65],
  [2015, "gunma", 44],
  [2015, "iwate", 3],
  [2015, "fukui", 2],
  [2015, "toyama", 2],
  [2015, "fukushima", 1],
  [2020, "shizuoka", 15200],
  [2020, "kagoshima", 8360],
  [2020, "mie", 2710],
  [2020, "miyazaki", 1330],
  [2020, "kyoto", 1560],
  [2020, "fukuoka", 1540],
  [2020, "nara", 654],
  [2020, "kumamoto", 1170],
  [2020, "saga", 705],
  [2020, "saitama", 825],
  [2020, "aichi", 500],
  [2020, "nagasaki", 725],
  [2020, "shiga", 545],
  [2020, "oita", 471],
  [2020, "gifu", 592],
  [2020, "ibaraki", 347],
  [2020, "kochi", 269],
  [2020, "kanagawa", 229],
  [2020, "tokushima", 217],
  [2020, "shimane", 182],
  [2020, "yamaguchi", 70],
  [2020, "okayama", 120],
  [2020, "ehime", 121],
  [2020, "hyogo", 83],
  [2020, "tokyo", 120],
  [2020, "yamanashi", 102],
  [2020, "okinawa", 24],
  [2020, "tottori", 10],
  [2020, "chiba", 185],
  [2020, "nagano", 52],
  [2020, "hiroshima", 21],
  [2020, "wakayama", 26],
  [2020, "niigata", 22],
  [2020, "tochigi", 20],
  [2020, "miyagi", 14],
  [2020, "ishikawa", 4],
  [2020, "kagawa", 27],
  [2020, "gunma", 8],
  [2020, "iwate", 3],
  [2020, "fukui", 2],
  [2020, "fukushima", 1],
  [2024, "shizuoka", 12800],
  [2024, "kagoshima", 8150],
  [2024, "mie", 2590],
  [2024, "miyazaki", 1160],
  [2024, "kyoto", 1500],
  [2024, "fukuoka", 1480],
  [2024, "kumamoto", 961],
  [2024, "saitama", 719],
  [2025, "shizuoka", 11600],
  [2025, "kagoshima", 8040],
  [2025, "mie", 2580],
  [2025, "miyazaki", 1110],
  [2025, "kyoto", 1510],
  [2025, "fukuoka", 1450],
  [2025, "kumamoto", 908],
  [2025, "saitama", 690]
];
var cultivatedAreaByPrefecture = areaRows.map(([year, prefecture, hectares]) => ({
  year,
  prefecture,
  hectares
}));
var longRunRows = [
  [1926, 35225.2, 44100],
  [1927, 36966.9, 42900],
  [1928, 39087.3, 42800],
  [1929, 39392.5, 42500],
  [1930, 38646.9, 37800],
  [1931, 38305.4, 37800],
  [1932, 40410, 38000],
  [1933, 43487.2, 38200],
  [1934, 44204, 38600],
  [1935, 45630.6, 39000],
  [1936, 47943.5, 39400],
  [1937, 53912.6, 39800],
  [1938, 54717, 39800],
  [1939, 57469.6, 40000],
  [1940, 58232.4, 40700],
  [1941, 61907, 38900],
  [1942, 61028, 36100],
  [1943, 56470.4, 34200],
  [1944, 47074.4, 31300],
  [1945, 23650.8, 26500],
  [1946, 21418.3, 24400],
  [1947, 22142.4, 24600],
  [1948, 26022.4, 25500],
  [1949, 32582.1, 26600],
  [1950, 41725.6, 27400],
  [1951, 44010.2, 28300],
  [1952, 57151.7, 30000],
  [1953, 56462.7, 33200],
  [1954, 67830.1, 35200],
  [1955, 72854.2, 38600],
  [1956, 70747.1, 42300],
  [1957, 72383.2, 44800],
  [1958, 74588.4, 46800],
  [1959, 79478.9, 47400],
  [1960, 77566.3, 48500],
  [1961, 81392, 48800],
  [1962, 77456.9, 49100],
  [1963, 81099.8, 48900],
  [1964, 83280.1, 48700],
  [1965, 77430.6, 48500],
  [1966, 83150, 48400],
  [1967, 83143.6, 48500],
  [1968, 84971.5, 48900],
  [1969, 89604.3, 49700],
  [1970, 91198.2, 51600],
  [1971, 92911.4, 53900],
  [1972, 94999.5, 55500],
  [1973, 101181.3, 57300],
  [1974, 95237.7, 58400],
  [1975, 105449, 59200],
  [1976, 100098, 59600],
  [1977, 102301, 59700],
  [1978, 104738, 60000],
  [1979, 98000, 60700],
  [1980, 102300, 61000],
  [1981, 102300, 61000],
  [1982, 98500, 61000],
  [1983, 102700, 61000],
  [1984, 92500, 60800],
  [1985, 95500, 60600],
  [1986, 93600, 60200],
  [1987, 96300, 59900],
  [1988, 89800, 59600],
  [1989, 90500, 59000],
  [1990, 89900, 58500],
  [1991, 87800, 57600],
  [1992, 92100, 56700],
  [1993, 92100, 55700],
  [1994, 81800, 54500],
  [1995, 80400, 53700],
  [1996, 88600, 52700],
  [1997, 87100, 51800],
  [1998, 78700, 51200],
  [1999, 88500, 50700],
  [2000, 84700, 50400],
  [2001, 84500, 50100],
  [2002, 84200, 49700],
  [2003, 91900, 49500],
  [2004, 100700, 49100],
  [2005, 1e5, 48700],
  [2006, 91800, 48500],
  [2007, 94100, 48200],
  [2008, 95500, 48000],
  [2009, 86000, 47300],
  [2010, 85000, 46800],
  [2011, 82100, 46200],
  [2012, 85900, 45900],
  [2013, 84800, 45400],
  [2014, 83600, 44800],
  [2015, 79500, 44000],
  [2016, 80200, 43100],
  [2017, 82000, 42400],
  [2018, 86300, 41500],
  [2019, 81700, 40600],
  [2020, 69800, 39100],
  [2021, 78100, 38000],
  [2022, 77200, 36900],
  [2023, 75200, 36000],
  [2024, 73900, 35100],
  [2025, 75100, 33400]
];
var nationalLongRun = longRunRows.map(([year, aracha, cultivatedHa]) => ({
  year,
  aracha,
  cultivatedHa
}));
var firstFlush2026Preliminary = {
  year: 2026,
  mainPrefectureTotal: 24100,
  byPrefecture: [
    { prefecture: "shizuoka", aracha: 10700, pluckedHa: 10200, freshKgPer10a: 536, freshTonnes: 54700 },
    { prefecture: "kagoshima", aracha: 9610, pluckedHa: 7650, freshKgPer10a: 676, freshTonnes: 51700 },
    { prefecture: "mie", aracha: 2150, pluckedHa: 2270, freshKgPer10a: 480, freshTonnes: 10900 },
    { prefecture: "kyoto", aracha: 1130, pluckedHa: 1310, freshKgPer10a: 457, freshTonnes: 5990 },
    { prefecture: "saitama", aracha: 475, pluckedHa: 540, freshKgPer10a: 419, freshTonnes: 2260 }
  ]
};
var firstPicking2025 = {
  shizuoka: { pluckedHa: 10500, freshKgPer10a: 380, freshTonnes: 39900 },
  kagoshima: { pluckedHa: 7670, freshKgPer10a: 589, freshTonnes: 45200 },
  mie: { pluckedHa: 2280, freshKgPer10a: 433, freshTonnes: 9880 },
  kyoto: { pluckedHa: 1310, freshKgPer10a: 430, freshTonnes: 5630 },
  saitama: { pluckedHa: 550, freshKgPer10a: 398, freshTonnes: 2190 }
};

// lib/tea-production-years.ts
var TEA_PRODUCTION_PATH = "/data/japanese-tea-production";
var TEA_PRODUCTION_LATEST_YEAR = 2025;
var TEA_PRODUCTION_FIRST_PREFECTURE_YEAR = 2015;
var TEA_RANKING_IMAGE = `/pins/japanese-tea-production-${TEA_PRODUCTION_LATEST_YEAR}.png`;
var FIRST_FLUSH_PATH = `${TEA_PRODUCTION_PATH}#ichibancha`;

// lib/tea-production.ts
var productionRepository = "https://github.com/carrabre/japanese-tea-production-data";
var archiveRevision = "a5334181c38e708ed93b666b615284403b395f58";
var productionResources = [
  {
    label: "7 CSVs, 3 charts, notebooks and citation (ZIP)",
    href: `${productionRepository}/archive/${archiveRevision}.zip`,
    event: "resource_downloaded"
  },
  {
    label: "View the 100-year analysis notebook on GitHub",
    href: `${productionRepository}/blob/${archiveRevision}/notebooks/japanese_tea_100_years.ipynb`,
    event: "dataset_link_clicked"
  }
];
var TEA_PRODUCTION_CSV_PATH = "/data/japanese-tea-production.csv";
var TEA_PRODUCTION_JSON_PATH = "/data/japanese-tea-production.json";
var TEA_PRODUCTION_TITLE = "Japan Green Tea Production by Prefecture";
var TEA_PRODUCTION_UPDATED = "2026-12-12";
var MAFF_CROP_STATS_URL = "https://www.maff.go.jp/j/tokei/kouhyou/sakumotu/sakkyou_kome/index.html";
var PDL_LICENSE_URL = "https://www.digital.go.jp/resources/open_data/public_data_license_v1.0";
var MAFF_TERMS_URL = "https://www.maff.go.jp/j/use/link.html";
function eStatFile(statInfId) {
  return `https://www.e-stat.go.jp/stat-search/file-download?statInfId=${statInfId}&fileKind=0`;
}
var productionTableByYear = {
  2015: eStatFile("000031419574"),
  2016: eStatFile("000031589180"),
  2017: eStatFile("000031730165"),
  2018: eStatFile("000031852259"),
  2019: eStatFile("000031956897"),
  2020: eStatFile("000032101839"),
  2021: eStatFile("000032210664"),
  2022: eStatFile("000040068751"),
  2023: eStatFile("000040187947"),
  2024: eStatFile("000040286495"),
  2025: eStatFile("000040469085")
};
var areaTableByYear = {
  2015: eStatFile("000031419573"),
  2020: eStatFile("000032101838"),
  2024: eStatFile("000040286494"),
  2025: eStatFile("000040469084")
};
var teaAreaSurvey = {
  previousSource: areaTableByYear[2020],
  source: eStatFile("000040499291"),
  release: "https://www.maff.go.jp/j/tokei/kouhyou/sakumotu/menseki/pdf/menseki_tya_26.pdf",
  hectares: 31900,
  leaders: [
    ["shizuoka", 11100],
    ["kagoshima", 8000],
    ["mie", 2570],
    ["kyoto", 1510],
    ["fukuoka", 1420],
    ["miyazaki", 987],
    ["kumamoto", 892],
    ["saitama", 642],
    ["nagasaki", 611],
    ["saga", 552]
  ]
};
var teaAreaCsvPath = "/data/tea-cultivation-area.csv";
var areaChanges = teaAreaPrefectures.map(([name, japanese, prior, current]) => ({
  name,
  japanese,
  prior,
  current,
  change: typeof prior === "number" && prior > 0 && typeof current === "number" && current > 0 ? current - prior : null
}));
function buildTeaAreaCsv() {
  const { previous, current } = getTeaAreaComparison();
  return [
    "area,area_ja,hectares_2020,preliminary_hectares_2026,change_hectares,source_2020_url,source_2026_url",
    ...[
      { name: "Japan", japanese: "全国", prior: previous, current, change: current - previous },
      ...areaChanges
    ].map(({ name, japanese, prior, current, change }) => [name, japanese, prior, current, change, teaAreaSurvey.previousSource, teaAreaSurvey.source].join(",")),
    ""
  ].join(`\r
`);
}
function getTeaAreaComparison() {
  const previous = requireNumber(getNationalCultivatedArea(2020), "2020 area");
  const current = teaAreaSurvey.hectares;
  const rows = teaAreaSurvey.leaders.map(([prefecture, hectares]) => {
    const prior = requireNumber(getCultivatedArea(2020, prefecture), prefecture);
    return { prefecture, prior, hectares, change: hectares - prior };
  });
  return {
    previous,
    current,
    rows,
    comparable: areaChanges.filter((row) => row.change !== null).length,
    decreased: areaChanges.filter((row) => row.change !== null && row.change < 0).length,
    decline: previous - current,
    declinePercent: ((previous - current) * 100 / previous).toFixed(1)
  };
}
var longRunProductionTable = eStatFile("000040379872");
var longRunAreaTable = eStatFile("000040379871");
var firstFlush2026Release = "https://www.maff.go.jp/j/tokei/kouhyou/sakumotu/sakkyou_kome/pdf/syukaku_1tya_26.pdf";
var firstPicking2026Table = "https://www.e-stat.go.jp/stat-search/files/data?sinfid=000040475796&ext=xls";
var teaProductionSources = [
  {
    label: "2026 first picking by prefecture (preliminary, e-Stat Excel)",
    url: firstPicking2026Table,
    note: "農林水産省「令和８年産一番茶の摘採面積、10ａ当たり生葉収量、生葉収穫量及び荒茶生産量（主産県）」"
  },
  {
    label: "MAFF crop statistics (作物統計) — industrial crops / tea release index",
    url: MAFF_CROP_STATS_URL,
    note: "Ministry of Agriculture, Forestry and Fisheries landing page listing every tea release and its e-Stat tables."
  },
  ...Object.entries(productionTableByYear).map(([year, url]) => ({
    label: `${year} crop: plucked area, fresh-leaf harvest and aracha production by prefecture (e-Stat Excel)`,
    url,
    note: Number(year) === 2020 ? "All-prefecture survey year (全国調査)." : "Main-prefecture survey (主産県調査) with an estimated national total."
  })),
  ...Object.entries(areaTableByYear).map(([year, url]) => ({
    label: `${year}: cultivated tea area by prefecture (e-Stat Excel)`,
    url,
    note: "栽培面積（全国農業地域別・都道府県別）"
  })),
  {
    label: "National long-run table: aracha production since 1926 (e-Stat Excel)",
    url: longRunProductionTable,
    note: "全国累年統計表 茶 荒茶生産量 (1926–2024 crops)."
  },
  {
    label: "National long-run table: cultivated tea area since 1926 (e-Stat Excel)",
    url: longRunAreaTable,
    note: "全国累年統計表 茶 栽培面積 (1926–2024)."
  },
  {
    label: "2026 first-flush aracha, main prefectures — preliminary (MAFF PDF, 18 Aug 2026)",
    url: firstFlush2026Release,
    note: "令和8年産一番茶の摘採面積、生葉収穫量及び荒茶生産量（主産県）. Preliminary figures."
  }
];
var handPickedUjiTencha = { prior: 47096, current: 52086 };
var kyotoMarket = [
  { tea: "Tencha", prior: 14144, current: 17797 },
  { tea: "Sencha", prior: 4482, current: 6657 }
].map((row) => ({
  ...row,
  increaseYen: row.current - row.prior,
  change: ((row.current / row.prior - 1) * 100).toFixed(1)
}));
var kyotoTradePath = "/data/kyoto-first-harvest-trade.csv";
var kyotoVolumes = [
  {
    column: "hand_picked_uji_tencha_kg",
    tea: "Hand-picked Uji tencha",
    prior: 8029,
    current: 9130,
    tencha: true
  },
  {
    column: "shear_picked_tencha_kg",
    tea: "Shear-picked tencha",
    prior: 486512,
    current: 541771,
    tencha: true
  },
  { column: "hand_picked_gyokuro_kg", tea: "Hand-picked gyokuro", prior: 1361, current: 1171, tencha: false },
  {
    column: "shear_picked_gyokuro_kg",
    tea: "Shear-picked gyokuro",
    prior: 29767,
    current: 23897,
    tencha: false
  },
  { column: "kabusecha_kg", tea: "Kabusecha", prior: 28401, current: 23216, tencha: false },
  { column: "sencha_kg", tea: "Sencha", prior: 77093, current: 66344, tencha: false },
  { column: "trimmings_kg", tea: "Trimmings (karinaoshi)", prior: 84993, current: 51654, tencha: false }
];
function marketVolume(year) {
  const total = kyotoVolumes.reduce((sum, row) => sum + row[year], 0);
  const tencha = kyotoVolumes.reduce((sum, row) => row.tencha ? sum + row[year] : sum, 0);
  return { total, tencha, share: (100 * tencha / total).toFixed(1) };
}
var priorTrade = marketVolume("prior");
var currentTrade = marketVolume("current");
var kyotoTrade = {
  prior: priorTrade,
  current: currentTrade,
  tenchaGain: currentTrade.tencha - priorTrade.tencha,
  otherDecline: priorTrade.total - priorTrade.tencha - (currentTrade.total - currentTrade.tencha),
  totalGrowth: (100 * (currentTrade.total / priorTrade.total - 1)).toFixed(1)
};
var kyotoFirstHarvestPrices = [
  { year: 2021, tencha: 5729, sencha: 2956 },
  { year: 2022, tencha: 5783, sencha: 2961 },
  { year: 2023, tencha: 5966, sencha: 3484 },
  { year: 2024, tencha: 7356, sencha: 3624 },
  { year: 2025, tencha: 17124, sencha: 3294 }
];
var kyotoPriceSource = "https://www.pref.kyoto.jp/nosan/documents/r7chachosa2.pdf#page=4";
var kyotoRatioPath = "/data/kyoto-tencha-sencha-price-ratio.csv";
var earlierKyotoRatios = [
  2.7257,
  2.7478,
  2.5836,
  2.8915,
  2.7779,
  2.6855,
  3.0011,
  2.9403,
  3.1592,
  2.985,
  3.5574,
  3.7793,
  4.3722,
  3.7931,
  3.8632,
  3.4456,
  3.726,
  4.3683,
  3.7255,
  3.3613,
  2.8858,
  2.6548,
  2.5326,
  2.3239,
  2.8851,
  2.4201,
  2.1222,
  1.9786,
  2.1136,
  1.8393,
  1.7559,
  1.7815,
  1.8189,
  1.7495,
  1.8141,
  1.8509,
  1.7162,
  1.6349,
  1.9317,
  1.4924,
  1.5822,
  1.3695,
  1.3832,
  1.5709
];
var kyotoPriceRatios = [
  ...earlierKyotoRatios.map((ratio, index) => ({ year: 1977 + index, ratio })),
  ...kyotoFirstHarvestPrices.map(({ year, tencha, sencha }) => ({
    year,
    ratio: Number((tencha / sencha).toFixed(4))
  }))
];
var tencha2024 = {
  total: 5336,
  leaders: [
    ["kagoshima", 2150],
    ["kyoto", 1068],
    ["shizuoka", 611],
    ["aichi", 428],
    ["mie", 332],
    ["nara", 220],
    ["fukuoka", 192],
    ["miyazaki", 182],
    ["shiga", 97],
    ["nagasaki", 34]
  ]
};
var tencha2025 = {
  total: 6278,
  selected: [
    ["kagoshima", 2670],
    ["kyoto", 989],
    ["shizuoka", 875],
    ["aichi", 463],
    ["mie", 398],
    ["miyazaki", 304],
    ["fukuoka", 280]
  ]
};
function tenchaShare(tencha, total) {
  return { tencha, total, percent: (tencha / total * 100).toFixed(1) };
}
var surveyedTencha = Object.fromEntries(tencha2025.selected);
var tenchaShares = {
  survey: tenchaShare(tencha2025.total, 73372),
  aichi: tenchaShare(surveyedTencha.aichi, 561),
  kagoshima: tenchaShare(surveyedTencha.kagoshima, 30000)
};
var sencha2025 = { total: 35332, kagoshima: 14800, shizuoka: 14310 };
var sencha2024 = { total: 36511, kagoshima: 14700, shizuoka: 15209 };
var senchaChange = {
  shizuokaLead2024: sencha2024.shizuoka - sencha2024.kagoshima,
  kagoshimaLead2025: sencha2025.kagoshima - sencha2025.shizuoka,
  kagoshimaGain: sencha2025.kagoshima - sencha2024.kagoshima,
  shizuokaLoss: sencha2024.shizuoka - sencha2025.shizuoka,
  surveyLoss: sencha2024.total - sencha2025.total,
  surveyDecline: (100 * (sencha2024.total - sencha2025.total) / sencha2024.total).toFixed(1)
};
var senchaComparison = {
  senchaTonnes: sencha2025.total,
  senchaShare: (100 * sencha2025.total / tenchaShares.survey.total).toFixed(1),
  ratio: (sencha2025.total / tencha2025.total).toFixed(1),
  senchaPairShare: (100 * (sencha2025.kagoshima + sencha2025.shizuoka) / sencha2025.total).toFixed(1),
  tenchaPairShare: (100 * (surveyedTencha.kagoshima + surveyedTencha.shizuoka) / tencha2025.total).toFixed(1)
};
function tenchaComparison() {
  const selected = tencha2025.selected.map(([key, current]) => {
    const prior = tencha2024.leaders.find(([region]) => region === key);
    if (!prior)
      throw new Error(`Missing 2024 tencha figure for ${key}`);
    return { name: getPrefectureName(key), previous: prior[1], current };
  });
  const remainder = {
    name: "Other surveyed prefectures",
    previous: tencha2024.total - selected.reduce((sum, row) => sum + row.previous, 0),
    current: tencha2025.total - selected.reduce((sum, row) => sum + row.current, 0)
  };
  return [...selected, remainder].map((row) => ({ ...row, change: row.current - row.previous }));
}
var tenchaBenchmarks = [
  [2008, 1452],
  [2010, 1472],
  [2011, 1161],
  [2012, 1430],
  [2013, 770 + 1473],
  [2014, 1969],
  [2015, 2141],
  [2016, 2571],
  [2017, 2666],
  [2018, 1181 + 2206],
  [2019, 3464],
  [2020, 2736],
  [2021, 3211],
  [2022, 3809],
  [2023, 970 + 3206],
  [2024, tencha2024.total],
  [2025, tencha2025.total]
];
var tenchaSources = {
  aichiTrend: "https://www.pref.aichi.jp/uploaded/attachment/610635.pdf#page=4",
  annualReport: "https://www.maff.go.jp/j/wpaper/w_maff/r3/pdf/1-2-07.pdf#page=14",
  aichi: "https://www.pref.aichi.jp/uploaded/attachment/622005.pdf",
  history: "https://www.maff.go.jp/j/seisan/tokusan/cha/attach/pdf/230929-9.pdf#page=4",
  kyoto: "https://www.pref.kyoto.jp/nosan/documents/shiryouisshiki.pdf#page=9",
  mie: "https://www.pref.mie.lg.jp/NOUSAN/HP/77019045892.htm",
  latest: "https://www.maff.go.jp/j/seisan/tokusan/cha/attach/pdf/ocha-201.pdf#page=5"
};
var senchaCsvPath = "/data/sencha-production.csv";
function buildSenchaProductionCsv() {
  const rows = [
    [2024, sencha2024, tenchaSources.mie],
    [2025, sencha2025, tenchaSources.aichi]
  ];
  return [
    "crop_year,surveyed_sencha_tonnes,kagoshima_sencha_tonnes,shizuoka_sencha_tonnes,survey,source_url",
    ...rows.map(([year, { total, kagoshima, shizuoka }, source]) => [year, total, kagoshima, shizuoka, "全国茶生産団体連合会", source].map(csvCell).join(",")),
    ""
  ].join(`\r
`);
}
var tenchaDownloads = [
  {
    name: `Tencha survey totals for ${tenchaBenchmarks.length} crop years, 2008–2025`,
    path: "/data/tencha-production.csv"
  },
  {
    name: "Top ten tencha prefectures and remaining output, 2024",
    path: "/data/tencha-prefectures-2024.csv"
  },
  {
    name: "Tencha production changes for seven prefectures and the remainder, 2024–2025",
    path: "/data/tencha-change.csv"
  }
];
function buildTenchaChangeCsv() {
  const rows = tenchaComparison().map(({ name, previous, current, change }) => [name, previous, current, change, "全国茶生産団体連合会", tenchaSources.mie, tenchaSources.aichi].map(csvCell).join(","));
  return [
    "prefecture,tencha_2024_tonnes,tencha_2025_tonnes,change_tonnes,survey,source_2024_url,source_2025_url",
    ...rows,
    ""
  ].join(`
`);
}
var tenchaSourceByYear = {
  2008: tenchaSources.history,
  2010: tenchaSources.aichiTrend,
  2011: tenchaSources.aichiTrend,
  2012: tenchaSources.annualReport,
  2013: tenchaSources.kyoto,
  2014: tenchaSources.annualReport,
  2015: tenchaSources.annualReport,
  2016: tenchaSources.annualReport,
  2017: tenchaSources.annualReport,
  2018: tenchaSources.kyoto,
  2019: tenchaSources.annualReport,
  2020: tenchaSources.annualReport,
  2021: tenchaSources.aichiTrend,
  2022: tenchaSources.aichiTrend,
  2023: tenchaSources.kyoto,
  2024: tenchaSources.mie,
  2025: tenchaSources.latest
};
function buildTenchaCsv() {
  const rows = tenchaBenchmarks.map(([year, tonnes]) => [year, tonnes, "全国茶生産団体連合会", tenchaSourceByYear[year]].map(csvCell).join(","));
  return ["crop_year,surveyed_tencha_tonnes,survey,source_url", ...rows, ""].join(`
`);
}
function buildTenchaRegionsCsv() {
  const { leaders, total } = tencha2024;
  const remainder = total - leaders.reduce((sum, [, tonnes]) => sum + tonnes, 0);
  const regions = leaders.map(([key, tonnes], index) => ({
    rank: index + 1,
    name: getPrefectureName(key),
    tonnes
  }));
  const rows = [...regions, { rank: null, name: "Other surveyed prefectures", tonnes: remainder }].map(({ rank, name, tonnes }) => [
    2024,
    rank,
    name,
    tonnes,
    (100 * tonnes / total).toFixed(1),
    "全国茶生産団体連合会",
    tenchaSources.mie
  ].map(csvCell).join(","));
  return ["crop_year,rank,prefecture,tencha_tonnes,share_of_survey_pct,survey,source_url", ...rows, ""].join(`
`);
}
function getPrefectureName(key) {
  return teaProductionPrefectures[key].name;
}
function getPrefectureGuidePath(key) {
  const slug = teaProductionPrefectures[key].guideSlug;
  return slug ? `/japanese-tea/${slug}` : null;
}
function getNationalAracha(year) {
  return nationalLongRun.find((row) => row.year === year)?.aracha ?? null;
}
function getPrefectureRecord(year, prefecture) {
  return prefectureProduction.find((row) => row.year === year && row.prefecture === prefecture) ?? null;
}
function getCultivatedArea(year, prefecture) {
  return cultivatedAreaByPrefecture.find((row) => row.year === year && row.prefecture === prefecture)?.hectares ?? null;
}
function getNationalCultivatedArea(year) {
  return nationalLongRun.find((row) => row.year === year)?.cultivatedHa ?? null;
}
function shareOfNational(tonnes, year) {
  const national = getNationalAracha(year);
  if (!national)
    return null;
  return Math.round(tonnes / national * 1000) / 10;
}
function percentChange(from, to) {
  return Math.round((to - from) / from * 100);
}
function getRanking(year) {
  return prefectureProduction.filter((row) => row.year === year).toSorted((a, b) => b.aracha - a.aracha).map((row, _, sorted) => ({
    ...row,
    rank: sorted.findIndex((item) => item.aracha === row.aracha) + 1,
    name: getPrefectureName(row.prefecture),
    share: shareOfNational(row.aracha, year),
    guidePath: getPrefectureGuidePath(row.prefecture)
  }));
}
function getRankingShares(year) {
  const ranked = getRanking(year);
  const national = getNationalAracha(year);
  if (!national || ranked.length < 3)
    return null;
  const leaders = ranked.slice(0, 3);
  const tonnes = leaders.reduce((sum, row) => sum + row.aracha, 0);
  const reported = ranked.reduce((sum, row) => sum + row.aracha, 0);
  if (!reported)
    return null;
  return {
    leaders: leaders.map((row) => row.name),
    tonnes,
    reported,
    national,
    nationalShare: shareOfNational(tonnes, year),
    reportedShare: Math.round(1000 * tonnes / reported) / 10
  };
}
var prefectureYears = Array.from(new Set(prefectureProduction.map((row) => row.year))).toSorted((a, b) => a - b);
var continuouslySurveyedPrefectures = Object.keys(teaProductionPrefectures).filter((key) => prefectureYears.every((year) => getPrefectureRecord(year, key) !== null));
function getNationalPeak() {
  return nationalLongRun.reduce((peak, row) => {
    if (row.aracha === null)
      return peak;
    return !peak || row.aracha > peak.aracha ? { year: row.year, aracha: row.aracha } : peak;
  }, null);
}
function getAreaPeak() {
  const areas = nationalLongRun.flatMap((row) => row.cultivatedHa === null ? [] : [row.cultivatedHa]);
  if (areas.length === 0)
    return null;
  const hectares = Math.max(...areas);
  const years = nationalLongRun.filter((row) => row.cultivatedHa === hectares).map((row) => row.year);
  return { years, hectares };
}
function yearsWhere(predicate) {
  return prefectureYears.filter(predicate);
}
function getKagoshimaLeadYears() {
  return yearsWhere((year) => {
    const kagoshima = getPrefectureRecord(year, "kagoshima");
    const shizuoka = getPrefectureRecord(year, "shizuoka");
    return Boolean(kagoshima && shizuoka && kagoshima.aracha > shizuoka.aracha);
  });
}
function getKagoshimaFirstFlushLeadYears() {
  return yearsWhere((year) => {
    const kagoshima = getPrefectureRecord(year, "kagoshima")?.firstFlushAracha ?? null;
    const shizuoka = getPrefectureRecord(year, "shizuoka")?.firstFlushAracha ?? null;
    return kagoshima !== null && shizuoka !== null && kagoshima > shizuoka;
  });
}
function formatTonnes(value) {
  return `${value.toLocaleString("en-US")} t`;
}
function formatHectares(value) {
  return `${value.toLocaleString("en-US")} ha`;
}
function requireRecord(year, prefecture) {
  const record = getPrefectureRecord(year, prefecture);
  if (!record)
    throw new Error(`Missing tea production record for ${prefecture} ${year}`);
  return record;
}
function requireNumber(value, label) {
  if (value === null)
    throw new Error(`Missing tea production value: ${label}`);
  return value;
}
var FIRST_FLUSH_CSV_PATH = "/data/ichibancha-2026.csv";
var firstFlush2025Table = productionTableByYear[2025];
function harvestSplit() {
  return [2024, 2025].flatMap((year) => ["kagoshima", "shizuoka"].map((prefecture) => {
    const row = requireRecord(year, prefecture);
    const spring = requireNumber(row.firstFlushAracha, prefecture);
    return {
      year,
      name: prefecture === "kagoshima" ? "Kagoshima" : "Shizuoka",
      spring,
      remaining: row.aracha - spring,
      annual: row.aracha
    };
  }));
}
function getSpringComparison() {
  return firstFlush2026Preliminary.byPrefecture.map(({ prefecture, aracha }) => {
    const prior = requireNumber(requireRecord(2025, prefecture).firstFlushAracha, prefecture);
    return { prefecture, prior, preliminary: aracha, change: aracha - prior };
  });
}
var regionalSpringCsvPath = "/data/ichibancha-regions.csv";
function regionalSpringRows() {
  return firstFlush2026Preliminary.byPrefecture.flatMap(({ prefecture, aracha, ...values }) => {
    const prior = requireNumber(requireRecord(2025, prefecture).firstFlushAracha, prefecture);
    return [
      {
        prefecture,
        year: 2025,
        status: "historical",
        ...firstPicking2025[prefecture],
        arachaTonnes: prior,
        source: firstFlush2025Table
      },
      {
        prefecture,
        year: 2026,
        status: "preliminary",
        ...values,
        arachaTonnes: aracha,
        source: firstPicking2026Table
      }
    ];
  });
}
function buildRegionalSpringCsv() {
  return [
    "year,status,prefecture,prefecture_ja,first_flush_plucked_ha,fresh_leaf_kg_per_10_are,fresh_leaf_tonnes,aracha_tonnes,source_url",
    ...regionalSpringRows().map((row) => [
      row.year,
      row.status,
      getPrefectureName(row.prefecture),
      teaProductionPrefectures[row.prefecture].nameJa,
      row.pluckedHa,
      row.freshKgPer10a,
      row.freshTonnes,
      row.arachaTonnes,
      row.source
    ].map(csvCell).join(",")),
    ""
  ].join(`
`);
}
function buildSpringCsv() {
  const rows = getSpringComparison().map(({ prefecture, prior, preliminary, change }) => [
    getPrefectureName(prefecture),
    teaProductionPrefectures[prefecture].nameJa,
    prior,
    preliminary,
    change,
    firstFlush2025Table,
    firstFlush2026Release
  ].map(csvCell).join(","));
  return [
    "prefecture,prefecture_ja,first_flush_aracha_2025_tonnes,preliminary_first_flush_aracha_2026_tonnes,change_tonnes,source_2025_url,source_2026_url",
    ...rows,
    ""
  ].join(`
`);
}
function getKeyFindings() {
  const latest = TEA_PRODUCTION_LATEST_YEAR;
  const first = TEA_PRODUCTION_FIRST_PREFECTURE_YEAR;
  const national = requireNumber(getNationalAracha(latest), "national latest");
  const kagoshima = requireRecord(latest, "kagoshima");
  const shizuoka = requireRecord(latest, "shizuoka");
  const kagoshimaFirst = requireRecord(first, "kagoshima");
  const shizuokaFirst = requireRecord(first, "shizuoka");
  const leadYears = getKagoshimaLeadYears();
  const firstFlushLeadYears = getKagoshimaFirstFlushLeadYears();
  const peak = getNationalPeak();
  const areaPeak = getAreaPeak();
  const areaLatest = requireNumber(getNationalCultivatedArea(latest), "national area latest");
  const shizuokaArea = requireNumber(getCultivatedArea(latest, "shizuoka"), "shizuoka area");
  const kagoshimaArea = requireNumber(getCultivatedArea(latest, "kagoshima"), "kagoshima area");
  const shizuokaAreaFirst = requireNumber(getCultivatedArea(first, "shizuoka"), "shizuoka area first");
  const kagoshimaAreaFirst = requireNumber(getCultivatedArea(first, "kagoshima"), "kagoshima area first");
  const kagoshimaShare = shareOfNational(kagoshima.aracha, latest);
  const shizuokaShare = shareOfNational(shizuoka.aracha, latest);
  const combinedShare = shareOfNational(kagoshima.aracha + shizuoka.aracha, latest);
  const ff2026 = firstFlush2026Preliminary.byPrefecture;
  const ff2026Shizuoka = ff2026.find((row) => row.prefecture === "shizuoka")?.aracha ?? 0;
  const ff2026Kagoshima = ff2026.find((row) => row.prefecture === "kagoshima")?.aracha ?? 0;
  const kagoshimaPluckedHa = requireNumber(kagoshima.pluckedHa, "kagoshima plucked");
  const shizuokaPluckedHa = requireNumber(shizuoka.pluckedHa, "shizuoka plucked");
  const perHa = (tonnes, ha) => (tonnes / ha).toFixed(1);
  return [
    {
      title: `Kagoshima has out-produced Shizuoka since ${leadYears[0]}`,
      body: `Kagoshima's annual aracha output was larger than Shizuoka's in ${leadYears.join(" and ")} — the only years in the ${first}–${latest} series where that happened. In ${latest} Kagoshima made ${formatTonnes(kagoshima.aracha)} against Shizuoka's ${formatTonnes(shizuoka.aracha)}.`
    },
    {
      title: `Two prefectures make about ${Math.round(combinedShare ?? 0)}% of Japan's tea`,
      body: `In ${latest} Kagoshima accounted for ${kagoshimaShare}% and Shizuoka for ${shizuokaShare}% of the ${formatTonnes(national)} national aracha estimate (our calculation from MAFF figures).`
    },
    {
      title: "The two leaders are moving in opposite directions",
      body: `From ${first} to ${latest}, Shizuoka's aracha fell from ${formatTonnes(shizuokaFirst.aracha)} to ${formatTonnes(shizuoka.aracha)} (${percentChange(shizuokaFirst.aracha, shizuoka.aracha)}%), while Kagoshima's rose from ${formatTonnes(kagoshimaFirst.aracha)} to ${formatTonnes(kagoshima.aracha)} (+${percentChange(kagoshimaFirst.aracha, kagoshima.aracha)}%).`
    },
    {
      title: "Shizuoka is losing tea fields much faster",
      body: `Shizuoka's cultivated tea area shrank from ${formatHectares(shizuokaAreaFirst)} in ${first} to ${formatHectares(shizuokaArea)} in ${latest} (${percentChange(shizuokaAreaFirst, shizuokaArea)}%). Kagoshima's went from ${formatHectares(kagoshimaAreaFirst)} to ${formatHectares(kagoshimaArea)} (${percentChange(kagoshimaAreaFirst, kagoshimaArea)}%).`
    },
    {
      title: "Kagoshima gets more tea from each plucked hectare",
      body: `In ${latest} Kagoshima produced about ${perHa(kagoshima.aracha, kagoshimaPluckedHa)} t of aracha per hectare of plucked area, compared with about ${perHa(shizuoka.aracha, shizuokaPluckedHa)} t in Shizuoka (our calculation from MAFF plucked-area and aracha figures).`
    },
    {
      title: "First flush is still close",
      body: firstFlushLeadYears.length > 0 ? `Kagoshima's first-flush (ichibancha) aracha passed Shizuoka's only in ${firstFlushLeadYears.join(", ")} within the ${first}–${latest} series. MAFF's preliminary 2026 first-flush figures put Shizuoka back ahead, at ${formatTonnes(ff2026Shizuoka)} against Kagoshima's ${formatTonnes(ff2026Kagoshima)}.` : `Shizuoka's first-flush (ichibancha) aracha stayed ahead of Kagoshima's in every year of the ${first}–${latest} series.`
    },
    {
      title: "National output is well below its peak",
      body: peak ? `Japan's aracha production peaked at ${formatTonnes(Math.round(peak.aracha))} in ${peak.year}. The ${latest} estimate of ${formatTonnes(national)} is ${Math.abs(percentChange(peak.aracha, national))}% lower.` : ""
    },
    {
      title: "Japan has lost almost half its tea fields since the early 1980s",
      body: areaPeak ? `National cultivated tea area peaked at ${formatHectares(areaPeak.hectares)} (${areaPeak.years[0]}–${areaPeak.years.at(-1)}). By ${latest} it was ${formatHectares(areaLatest)}, ${Math.abs(percentChange(areaPeak.hectares, areaLatest))}% less.` : ""
    }
  ].filter((finding) => finding.body.length > 0);
}
function buildCitation() {
  return `Prefectures (${TEA_PRODUCTION_UPDATED.slice(0, 4)}). "${TEA_PRODUCTION_TITLE}" dataset, compiled from MAFF crop statistics (作物統計). ${SITE_URL}${TEA_PRODUCTION_PATH}`;
}
function buildBibtexCitation() {
  const year = TEA_PRODUCTION_UPDATED.slice(0, 4);
  return `@misc{prefectures${year}tea,
  author = {{Prefectures}},
  title = {{${TEA_PRODUCTION_TITLE}}},
  year = {${year}},
  howpublished = {Dataset},
  url = {${SITE_URL}${TEA_PRODUCTION_PATH}},
  note = {Compiled from Japan Ministry of Agriculture, Forestry and Fisheries (MAFF) crop statistics. Updated ${TEA_PRODUCTION_UPDATED}}
}
`;
}
function buildCitationHtml() {
  return `<a href="${SITE_URL}${TEA_PRODUCTION_PATH}">Japan green tea production by prefecture</a> (Prefectures, compiled from MAFF crop statistics)`;
}
var MAFF_ATTRIBUTION = "Source: 「作物統計」(農林水産省 / Ministry of Agriculture, Forestry and Fisheries of Japan), processed and compiled by Prefectures. Licensed under the Public Data License 1.0 (PDL1.0).";
function cultivatedAreaSource(year, scope, value) {
  if (value === null)
    return null;
  if (scope === "national" && year <= 2024)
    return longRunAreaTable;
  const url = areaTableByYear[year];
  if (!url)
    throw new Error(`Missing cultivated area table for ${year}`);
  return url;
}
function buildRows() {
  const nationalRows = nationalLongRun.map((row) => {
    const detail = nationalProduction.find((item) => item.year === row.year);
    return {
      year: row.year,
      scope: "national",
      prefecture: "Japan",
      prefectureJa: "全国",
      aracha: row.aracha,
      firstFlushAracha: detail?.firstFlushAracha ?? null,
      pluckedHa: null,
      cultivatedHa: row.cultivatedHa,
      share: row.aracha === null ? null : 100,
      source: productionTableByYear[row.year] ?? longRunProductionTable
    };
  });
  const areaOnlyKeys = cultivatedAreaByPrefecture.filter((row) => !getPrefectureRecord(row.year, row.prefecture)).map((row) => ({ year: row.year, prefecture: row.prefecture }));
  const prefectureKeys = [
    ...prefectureProduction.map((row) => ({ year: row.year, prefecture: row.prefecture })),
    ...areaOnlyKeys
  ].toSorted((a, b) => a.year - b.year || a.prefecture.localeCompare(b.prefecture));
  const prefectureRows = prefectureKeys.map(({ year, prefecture }) => {
    const record = getPrefectureRecord(year, prefecture);
    return {
      year,
      scope: "prefecture",
      prefecture: getPrefectureName(prefecture),
      prefectureJa: teaProductionPrefectures[prefecture].nameJa,
      aracha: record?.aracha ?? null,
      firstFlushAracha: record?.firstFlushAracha ?? null,
      pluckedHa: record?.pluckedHa ?? null,
      cultivatedHa: getCultivatedArea(year, prefecture),
      share: record ? shareOfNational(record.aracha, year) : null,
      source: record ? productionTableByYear[year] ?? "" : areaTableByYear[year] ?? ""
    };
  });
  return [...nationalRows, ...prefectureRows];
}
function buildTeaProductionCsv() {
  const header = [
    "year",
    "scope",
    "prefecture",
    "prefecture_ja",
    "aracha_tonnes",
    "first_flush_aracha_tonnes",
    "plucked_area_ha",
    "cultivated_area_ha",
    "share_of_national_aracha_pct",
    "source_url",
    "cultivated_area_source_url"
  ];
  const lines = buildRows().map((row) => [
    row.year,
    row.scope,
    row.prefecture,
    row.prefectureJa,
    row.aracha,
    row.firstFlushAracha,
    row.pluckedHa,
    row.cultivatedHa,
    row.share,
    row.source,
    cultivatedAreaSource(row.year, row.scope, row.cultivatedHa)
  ].map(csvCell).join(","));
  return `${[header.join(","), ...lines].join(`
`)}
`;
}
function buildTeaProductionJson() {
  return {
    name: TEA_PRODUCTION_TITLE,
    url: `${SITE_URL}${TEA_PRODUCTION_PATH}`,
    dateModified: TEA_PRODUCTION_UPDATED,
    attribution: MAFF_ATTRIBUTION,
    license: PDL_LICENSE_URL,
    units: {
      freshKgPer10a: "kilograms of fresh leaves per 1,000 square metres",
      freshTonnes: "tonnes of fresh leaves",
      arachaTonnes: "tonnes of crude tea",
      aracha: "tonnes of aracha (crude, unrefined tea)",
      firstFlushAracha: "tonnes of first-flush (ichibancha) aracha",
      pluckedHa: "hectares actually plucked (摘採実面積)",
      cultivatedHa: "hectares of tea fields (栽培面積)"
    },
    notes: [
      "National aracha totals in main-prefecture survey years are MAFF estimates; 2020 was an all-prefecture survey year.",
      "Survey coverage varies. In 2020 MAFF surveyed 47 prefectures and published numeric aracha output for 37. Eight entries show x and two show a dash. Missing output must not be counted as zero.",
      "Long-run national figures exclude Okinawa from 1944 to 1973 and include Amami Oshima from 1955, per MAFF table notes.",
      "For crop years affected by nuclear-disaster shipping restrictions, including 2011, the national figure is the sum of main prefectures rather than a national estimate, per MAFF long-run table note 7."
    ],
    national: nationalLongRun.map((row) => ({
      ...row,
      cultivatedAreaSource: cultivatedAreaSource(row.year, "national", row.cultivatedHa),
      firstFlushAracha: nationalProduction.find((item) => item.year === row.year)?.firstFlushAracha ?? null,
      mainPrefectureTotal: nationalProduction.find((item) => item.year === row.year)?.mainPrefectureTotal ?? null
    })),
    prefectures: prefectureProduction.map((row) => ({
      ...row,
      name: getPrefectureName(row.prefecture),
      nameJa: teaProductionPrefectures[row.prefecture].nameJa,
      shareOfNationalPct: shareOfNational(row.aracha, row.year)
    })),
    cultivatedArea: cultivatedAreaByPrefecture.map((row) => ({
      ...row,
      source: cultivatedAreaSource(row.year, "prefecture", row.hectares),
      name: getPrefectureName(row.prefecture)
    })),
    firstPickingByPrefecture: regionalSpringRows(),
    springHarvest: { prefectures: trendPrefectures, source: trendSource, rows: springHarvest },
    firstFlush2026Preliminary,
    sources: teaProductionSources
  };
}
export {
  FIRST_FLUSH_CSV_PATH,
  MAFF_TERMS_URL,
  PDL_LICENSE_URL,
  TEA_PRODUCTION_CSV_PATH,
  TEA_PRODUCTION_FIRST_PREFECTURE_YEAR,
  TEA_PRODUCTION_JSON_PATH,
  TEA_PRODUCTION_LATEST_YEAR,
  TEA_PRODUCTION_PATH,
  TEA_PRODUCTION_TITLE,
  TEA_PRODUCTION_UPDATED,
  buildBibtexCitation,
  buildCitation,
  buildCitationHtml,
  buildRegionalSpringCsv,
  buildSenchaProductionCsv,
  buildSpringCsv,
  buildTeaAreaCsv,
  buildTeaProductionCsv,
  buildTeaProductionJson,
  buildTenchaChangeCsv,
  buildTenchaCsv,
  buildTenchaRegionsCsv,
  continuouslySurveyedPrefectures,
  cultivatedAreaByPrefecture,
  cultivatedAreaSource,
  firstFlush2025Table,
  firstFlush2026Preliminary,
  firstFlush2026Release,
  firstPicking2025,
  firstPicking2026Table,
  getAreaPeak,
  getCultivatedArea,
  getKagoshimaFirstFlushLeadYears,
  getKagoshimaLeadYears,
  getKeyFindings,
  getNationalAracha,
  getNationalCultivatedArea,
  getNationalPeak,
  getPrefectureGuidePath,
  getPrefectureName,
  getPrefectureRecord,
  getRanking,
  getRankingShares,
  getSpringComparison,
  getTeaAreaComparison,
  handPickedUjiTencha,
  harvestSplit,
  kyotoFirstHarvestPrices,
  kyotoMarket,
  kyotoMarketReport,
  kyotoMarketTables,
  kyotoPriceRatios,
  kyotoPriceSource,
  kyotoRatioPath,
  kyotoTrade,
  kyotoTradePath,
  kyotoVolumes,
  longRunProductionTable,
  nationalLongRun,
  nationalProduction,
  percentChange,
  prefectureProduction,
  prefectureYears,
  productionRepository,
  productionResources,
  productionTableByYear,
  regionalSpringCsvPath,
  regionalSpringRows,
  senchaChange,
  senchaComparison,
  senchaCsvPath,
  shareOfNational,
  teaAreaCsvPath,
  teaAreaSurvey,
  teaProductionPrefectures,
  teaProductionSources,
  tencha2024,
  tenchaBenchmarks,
  tenchaComparison,
  tenchaDownloads,
  tenchaShares,
  tenchaSources
};
