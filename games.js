// ==============================================================================
// Migo AI Solution - games.js
// (نسخة معدّلة: تصحيح مراجع الصور + تحديث أسعار الموردين ×1.12 — 2026-10-30)
// ==============================================================================

const gamesData = [
  {
    id: "pubg",
    name: "بابجي موبايل (PUBG)",
    description: "شحن بابجي موبايل (PUBG) بالمعرّف مباشرة على حسابك من غير ما نحتاج كلمة السر. اختر الباقة وادخل المعرّف صح، والشحن بيتم بعد تأكيد الدفع.",
    provider: "Midasbuy الرسمي",
    banner: 'images/games/pubg-poster.webp', bannerAnim: 'images/games/pubg.webp',
    badge: "تسليم فوري بالـ ID ⚡",
    hasZoneId: false,
    apiServiceId: "pubg_mobile",
    idPlaceholder: "أدخل معرّف اللاعب (Player ID)",
    packages: [
      { id: "pubg_10", name: "10 UC", price: 10 },
      { id: "pubg_60", name: "60 UC", price: 58 },
      { id: "pubg_325", name: "325 UC", price: 292 },
      { id: "pubg_660", name: "660 UC", price: 583 },
      { id: "pubg_1800", name: "1800 UC", price: 1458 },
      { id: "pubg_3850", name: "3850 UC", price: 2916 },
      { id: "pubg_8100", name: "8100 UC", price: 5832 },
      { id: "pubg_16200", name: "16200 UC", price: 11664 },
      { id: "pubg_24300", name: "24300 UC", price: 17496 },
      { id: "pubg_32400", name: "32400 UC", price: 23328 },
      { id: "pubg_40500", name: "40500 UC", price: 29160 }
    ]
  },
  {
    id: "roblox",
    name: "روبلوكس (Roblox)",
    description: "شحن روبلوكس (Roblox) بالمعرّف مباشرة على حسابك من غير ما نحتاج كلمة السر. اختر الباقة وادخل المعرّف صح، والشحن بيتم بعد تأكيد الدفع.",
    provider: "Codashop / Razer",
    banner: 'images/games/roblox-poster.webp', bannerAnim: 'images/games/roblox.webp',
    badge: "شحن فوري بالـ ID ⚡",
    hasZoneId: false,
    apiServiceId: "roblox",
    idPlaceholder: "أدخل معرّف أو اسم المستخدم",
    packages: [
      { id: "rbx_80", name: "80 Robux", price: 62 },
      { id: "rbx_400", name: "400 Robux", price: 310 },
      { id: "rbx_800", name: "800 Robux", price: 620 },
      { id: "rbx_1700", name: "1700 Robux", price: 1240 }
    ]
  },
  {
    id: "freefire",
    name: "فري فاير (Free Fire)",
    description: "شحن فري فاير (Free Fire) بالمعرّف مباشرة على حسابك من غير ما نحتاج كلمة السر. اختر الباقة وادخل المعرّف صح، والشحن بيتم بعد تأكيد الدفع.",
    provider: "تسليم فوري بالـ ID",
    banner: 'images/games/freefire-poster.webp', bannerAnim: 'images/games/freefire.webp',
    badge: "تسليم فوري بالـ ID ⚡",
    hasZoneId: false,
    apiServiceId: "free_fire",
    idPlaceholder: "أدخل معرّف اللاعب (Player ID)",
    packages: [
      { id: "ff_50", name: "50 Diamonds", price: 30 },
      { id: "ff_100", name: "100 Diamonds", price: 55 },
      { id: "ff_210", name: "210 Diamonds", price: 110 },
      { id: "ff_310", name: "310 Diamonds", price: 165 },
      { id: "ff_520", name: "520 Diamonds", price: 275 },
      { id: "ff_1060", name: "1060 Diamonds", price: 550 },
      { id: "ff_2200", name: "2200 Diamonds", price: 1100 },
      { id: "ff_weekly", name: "العضوية الأسبوعية — 450 جوهرة (100 فورًا + 50 يوميًا لمدة 7 أيام)", price: 105 },
      { id: "ff_monthly", name: "العضوية الشهرية — 2600 جوهرة (500 فورًا + 70 يوميًا لمدة 30 يومًا)", price: 520 }
    ]
  },
  {
    id: "clashofclans",
    name: "كلاش أوف كلانس (Clash of Clans)",
    description: "شحن كلاش أوف كلانس (Clash of Clans) بالمعرّف مباشرة على حسابك من غير ما نحتاج كلمة السر. اختر الباقة وادخل المعرّف صح، والشحن بيتم بعد تأكيد الدفع.",
    provider: "Supercell الرسمي",
    banner: 'images/games/clashofclans-poster.webp', bannerAnim: 'images/games/clashofclans.webp',
    badge: "شحن آمن بالـ Tag ⚡",
    hasZoneId: false,
    apiServiceId: "clash_of_clans",
    idPlaceholder: "أدخل علامة اللاعب (Player Tag مثل #XXXXXX)",
    packages: [
      { id: "coc_80", name: "80 جواهر", price: 60 },
      { id: "coc_500", name: "500 جواهر", price: 285 },
      { id: "coc_1200", name: "1200 جواهر", price: 570 },
      { id: "coc_pass", name: "تذكرة ذهبية Gold Pass", price: 430 }
    ]
  },
  {
    id: "fcmobile",
    name: "فيفا موبايل (FC Mobile)",
    description: "شحن فيفا موبايل (FC Mobile) بالمعرّف مباشرة على حسابك من غير ما نحتاج كلمة السر. اختر الباقة وادخل المعرّف صح، والشحن بيتم بعد تأكيد الدفع.",
    provider: "EA Sports",
    banner: 'images/games/fcmobile-poster.webp', bannerAnim: 'images/games/fcmobile.webp',
    badge: "تسليم فوري بالـ ID ⚡",
    hasZoneId: false,
    apiServiceId: "fc_mobile",
    idPlaceholder: "أدخل معرّف اللاعب (UID)",
    packages: [
      { id: "fc_40", name: "40 FC Points", price: 22 },
      { id: "fc_100", name: "100 FC Points", price: 56 },
      { id: "fc_520", name: "520 FC Points", price: 280 },
      { id: "fc_1070", name: "1070 FC Points", price: 560 },
      { id: "fc_2200", name: "2200 FC Points", price: 1120 }
    ]
  },
  {
    id: "brawlstars",
    name: "براول ستارز (Brawl Stars)",
    description: "شحن براول ستارز (Brawl Stars) بالمعرّف مباشرة على حسابك من غير ما نحتاج كلمة السر. اختر الباقة وادخل المعرّف صح، والشحن بيتم بعد تأكيد الدفع.",
    provider: "Supercell ID",
    banner: 'images/games/brawlstars-poster.webp', bannerAnim: 'images/games/brawlstars.webp',
    badge: "شحن فوري بالـ Tag ⚡",
    hasZoneId: false,
    apiServiceId: "brawl_stars",
    idPlaceholder: "أدخل Player Tag",
    packages: [
      { id: "bs_30", name: "30 جواهر", price: 115 },
      { id: "bs_80", name: "80 جواهر", price: 285 },
      { id: "bs_170", name: "170 جواهر", price: 570 },
      { id: "bs_pass", name: "Brawl Pass الفوري", price: 530 }
    ]
  },
  {
    id: "genshin",
    name: "جينشين إمباكت (Genshin Impact)",
    description: "شحن جينشين إمباكت (Genshin Impact) بالمعرّف مباشرة على حسابك من غير ما نحتاج كلمة السر. اختر الباقة وادخل المعرّف صح، والشحن بيتم بعد تأكيد الدفع.",
    provider: "Codashop المعتمد",
    banner: 'images/games/genshin-poster.webp', bannerAnim: 'images/games/genshin.webp',
    badge: "يتطلب اختيار السيرفر 🌐",
    hasZoneId: true,
    zoneLabel: "اختر السيرفر (Server)",
    zoneOptions: ["Asia", "America", "Europe", "TW/HK/MO"],
    apiServiceId: "genshin_impact",
    idPlaceholder: "أدخل معرّف اللعبة (UID)",
    packages: [
      { id: "gi_60", name: "60 كريستال", price: 62 },
      { id: "gi_330", name: "300+30 كريستال", price: 313 },
      { id: "gi_moon", name: "بركة القمر (Welkin Moon)", price: 313 },
      { id: "gi_1090", name: "980+110 كريستال", price: 941 }
    ]
  },
  {
    id: "mlbb",
    name: "موبايل ليجندز (MLBB)",
    description: "شحن موبايل ليجندز (MLBB) بالمعرّف مباشرة على حسابك من غير ما نحتاج كلمة السر. اختر الباقة وادخل المعرّف صح، والشحن بيتم بعد تأكيد الدفع.",
    provider: "تسليم فوري",
    banner: 'images/games/mlbb-poster.webp', bannerAnim: 'images/games/mlbb.webp',
    badge: "يتطلب Zone ID 🎯",
    hasZoneId: true,
    zoneLabel: "معرّف السيرفر (Zone ID)",
    zonePlaceholder: "مثال: 1234",
    apiServiceId: "mobile_legends",
    idPlaceholder: "أدخل معرّف اللاعب (User ID)",
    packages: [
      { id: "ml_155", name: "155 Diamonds", price: 155 },
      { id: "ml_311", name: "311 Diamonds", price: 310 },
      { id: "ml_949", name: "949 Diamonds", price: 929 },
      { id: "ml_1617", name: "1617 Diamonds", price: 1550 },
      { id: "ml_3331", name: "3331 Diamonds", price: 3099 },
      { id: "ml_4997", name: "4997 Diamonds", price: 4648 }
    ]
  },
  {
    id: "codm",
    name: "كول أوف ديوتي (CODM)",
    description: "شحن كول أوف ديوتي (CODM) بالمعرّف مباشرة على حسابك من غير ما نحتاج كلمة السر. اختر الباقة وادخل المعرّف صح، والشحن بيتم بعد تأكيد الدفع.",
    provider: "Activision",
    banner: 'images/games/codm-poster.webp', bannerAnim: 'images/games/codm.webp',
    badge: "شحن CP فوري ⚡",
    hasZoneId: false,
    apiServiceId: "cod_mobile",
    idPlaceholder: "أدخل معرّف اللاعب (Player ID)",
    packages: [
      { id: "cod_80", name: "80 CP", price: 50 },
      { id: "cod_420", name: "420 CP", price: 252 },
      { id: "cod_880", name: "880 CP", price: 504 },
      { id: "cod_2400", name: "2400 CP", price: 1260 }
    ]
  },
  {
    id: "valorant",
    name: "فالورانت (VALORANT)",
    description: "شحن فالورانت (VALORANT) بالمعرّف مباشرة على حسابك من غير ما نحتاج كلمة السر. اختر الباقة وادخل المعرّف صح، والشحن بيتم بعد تأكيد الدفع.",
    provider: "Riot Games",
    banner: 'images/games/valorant-poster.webp', bannerAnim: 'images/games/valorant.webp',
    badge: "نقاط فالورانت VP ⚡",
    hasZoneId: false,
    apiServiceId: "valorant",
    idPlaceholder: "أدخل Riot ID مع التاج (Name#TAG)",
    packages: [
      { id: "val_475", name: "475 VP", price: 269 },
      { id: "val_1000", name: "1000 VP", price: 538 },
      { id: "val_2050", name: "2050 VP", price: 1075 },
      { id: "val_3650", name: "3650 VP", price: 1904 }
    ]
  },
  {
    id: "fortnite",
    name: "فورتنايت (Fortnite)",
    description: "شحن فورتنايت (Fortnite) بالمعرّف مباشرة على حسابك من غير ما نحتاج كلمة السر. اختر الباقة وادخل المعرّف صح، والشحن بيتم بعد تأكيد الدفع.",
    provider: "Epic Games",
    banner: 'images/games/fortnite-poster.webp', bannerAnim: 'images/games/fortnite.webp',
    badge: "شحن فيبوكس V-Bucks ⚡",
    hasZoneId: false,
    apiServiceId: "fortnite",
    idPlaceholder: "أدخل Epic Account ID",
    packages: [
      { id: "fn_1000", name: "1000 V-Bucks", price: 315 },
      { id: "fn_2800", name: "2800 V-Bucks", price: 790 },
      { id: "fn_5000", name: "5000 V-Bucks", price: 1250 }
    ]
  },
  {
    id: "wildrift",
    name: "وايلد ريفت (LoL Wild Rift)",
    description: "شحن وايلد ريفت (LoL Wild Rift) بالمعرّف مباشرة على حسابك من غير ما نحتاج كلمة السر. اختر الباقة وادخل المعرّف صح، والشحن بيتم بعد تأكيد الدفع.",
    provider: "Riot ID",
    banner: 'images/games/wildrift-poster.webp', bannerAnim: 'images/games/wildrift.webp',
    badge: "شحن Wild Cores فوري ⚡",
    hasZoneId: false,
    apiServiceId: "wild_rift",
    idPlaceholder: "أدخل Riot ID (Username#TAG)",
    packages: [
      { id: "wr_425", name: "425 Wild Cores", price: 170 },
      { id: "wr_1000", name: "1000 Wild Cores", price: 365 },
      { id: "wr_2050", name: "2050 Wild Cores", price: 720 }
    ]
  },
  {
    id: "arenabreakout",
    name: "أرينا بريك آوت (Arena)",
    description: "شحن أرينا بريك آوت (Arena) بالمعرّف مباشرة على حسابك من غير ما نحتاج كلمة السر. اختر الباقة وادخل المعرّف صح، والشحن بيتم بعد تأكيد الدفع.",
    provider: "Level Infinite",
    banner: 'images/games/arenabreakout-poster.webp', bannerAnim: 'images/games/arenabreakout.webp',
    badge: "تسليم فوري بالمعرّف ⚡",
    hasZoneId: false,
    apiServiceId: "arena_breakout",
    idPlaceholder: "أدخل معرّف اللاعب (Character ID)",
    packages: [
      { id: "ab_60", name: "60 Bonds", price: 63 },
      { id: "ab_310", name: "310 Bonds", price: 316 },
      { id: "ab_630", name: "630 Bonds", price: 632 },
      { id: "ab_1580", name: "1580 Bonds", price: 1579 },
      { id: "ab_3200", name: "3200 Bonds", price: 3158 },
      { id: "ab_6500", name: "6500 Bonds", price: 6318 }
    ]
  },
  {
    id: "honorofkings",
    name: "هونر أوف كينجز (Honor of Kings)",
    description: "شحن هونر أوف كينجز (Honor of Kings) بالمعرّف مباشرة على حسابك من غير ما نحتاج كلمة السر. اختر الباقة وادخل المعرّف صح، والشحن بيتم بعد تأكيد الدفع.",
    provider: "Tencent Games",
    banner: 'images/games/honorofkings-poster.webp', bannerAnim: 'images/games/honorofkings.webp',
    badge: "شحن توكنز رسمي ⚡",
    hasZoneId: false,
    apiServiceId: "honor_of_kings",
    idPlaceholder: "أدخل UID الحساب",
    packages: [
      { id: "hok_80", name: "80 Tokens", price: 72 },
      { id: "hok_240", name: "240 Tokens", price: 197 },
      { id: "hok_400", name: "400 Tokens", price: 326 },
      { id: "hok_560", name: "560 Tokens", price: 451 },
      { id: "hok_830", name: "830 Tokens", price: 645 },
      { id: "hok_1245", name: "1245 Tokens", price: 948 }
    ]
  },
  {
    id: "diablo",
    name: "ديابلو إيمورتال (Diablo)",
    description: "شحن ديابلو إيمورتال (Diablo) بالمعرّف مباشرة على حسابك من غير ما نحتاج كلمة السر. اختر الباقة وادخل المعرّف صح، والشحن بيتم بعد تأكيد الدفع.",
    provider: "Blizzard",
    banner: 'images/games/diablo-poster.webp', bannerAnim: 'images/games/diablo.webp',
    badge: "شحن أوربس وسيرفرات ⚡",
    hasZoneId: true,
    zoneLabel: "اسم السيرفر (Server Name)",
    apiServiceId: "diablo_immortal",
    idPlaceholder: "أدخل BattleTag أو UID",
    packages: [
      { id: "db_60", name: "60 Eternal Orbs", price: 54 },
      { id: "db_320", name: "320 Eternal Orbs", price: 269 },
      { id: "db_650", name: "650 Eternal Orbs", price: 538 },
      { id: "db_1650", name: "1650 Eternal Orbs", price: 1344 },
      { id: "db_3450", name: "3450 Eternal Orbs", price: 2688 },
      { id: "db_7200", name: "7200 Eternal Orbs", price: 5432 }
    ]
  },
  {
    id: "topeleven",
    name: "توب إلفن (Top Eleven)",
    description: "شحن توب إلفن (Top Eleven) بالمعرّف مباشرة على حسابك من غير ما نحتاج كلمة السر. اختر الباقة وادخل المعرّف صح، والشحن بيتم بعد تأكيد الدفع.",
    provider: "Nordeus",
    banner: 'images/games/topeleven-poster.webp', bannerAnim: 'images/games/topeleven.webp',
    badge: "رموز وتوكنز فورية ⚡",
    hasZoneId: false,
    apiServiceId: "top_eleven",
    idPlaceholder: "أدخل معرّف المدرب (Manager ID)",
    packages: [
      { id: "te_14", name: "14 Tokens", price: 112 },
      { id: "te_37", name: "37 Tokens", price: 280 },
      { id: "te_80", name: "80 Tokens", price: 560 },
      { id: "te_176", name: "176 Tokens", price: 1120 },
      { id: "te_500", name: "500 Tokens", price: 2800 },
      { id: "te_1031", name: "1031 Tokens", price: 5600 }
    ]
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { gamesData };
} else {
  window.gamesData = gamesData;
}
