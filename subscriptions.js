// ==============================================================================
// Migo AI Solution - subscriptions.js
// قاعدة بيانات الاشتراكات والبرامج الشاملة (جميع الخدمات القديمة والجديدة)
// ==============================================================================

const subscriptionsData = [
  // --- 2. برامج التصميم والإنتاجية (Design & Productivity) ---
  {
    id: "adobe_cc",
    name: "Adobe Creative Cloud",
    provider: "Adobe الرسمي",
    category: "design",
    badge: "الحزمة الشاملة 🎨",
    banner: "images/subs/adobe_cc.webp", bannerAnim: "images/subs/adobe_cc-anim.webp",
    description: "غير متاح حاليًا — المخزون خلص للأسف. المتاح من أدوبي هو Adobe Express في بطاقته المنفصلة.",
    packages: [
      { id: "adobe_1m", name: "شهر واحد (خاص) — 699 ج.م", duration: "شهر واحد", price: 699, oos: true },
      { id: "adobe_3m", name: "3 شهور (خاص) — 1099 ج.م", duration: "3 شهور", price: 1099, oos: true },
      { id: "adobe_4m", name: "4 شهور (خاص) — 1399 ج.م", duration: "4 شهور", price: 1399, oos: true },
      { id: "adobe_5m", name: "5 شهور (خاص) — 1799 ج.م", duration: "5 شهور", price: 1799, oos: true },
      { id: "adobe_6m", name: "6 شهور (خاص) — 2199 ج.م", duration: "6 شهور", price: 2199, oos: true },
      { id: "adobe_shared_4m", name: "اشتراك Shared (جهاز واحد - 4 شهور) — 899 ج.م", duration: "4 شهور Shared", price: 899, oos: true }
    ]
  },
  {
    id: "adobe_express",
    name: "Adobe Express",
    provider: "Adobe الرسمي",
    category: "design",
    badge: "تفعيل رسمي مباشر ✒️",
    banner: "images/subs/adobe_express.webp", bannerAnim: "images/subs/adobe_express-anim.webp",
    description: "اشتراك Adobe Express لمدة 12 شهر برابط تفعيل رسمي: تصاميم سوشيال ميديا وفيديوهات قصيرة وقوالب جاهزة. التسليم رابط التفعيل بعد تأكيد الدفع.",
    packages: [
      { id: "adobe_exp_12m", name: "12 شهر (Adobe Express 12M) — 107 ج.م", duration: "12 شهر", price: 107 }
    ]
  },
  {
    id: "figma_pro",
    name: "Figma Pro Edu",
    provider: "Figma الرسمي",
    category: "design",
    badge: "تصميم واجهات UI/UX 📐",
    banner: "images/subs/figma_pro.webp", bannerAnim: "images/subs/figma_pro-anim.webp",
    description: "خطة Figma Pro Edu لمدة سنتين لتصميم واجهات المواقع والتطبيقات والعمل الجماعي على الملفات. التسليم تفعيل على حسابك بعد تأكيد الدفع.",
    packages: [
      { id: "figma_2y", name: "Figma Pro Edu 2yrs — 330 ج.م", duration: "سنتان", price: 330 }
    ]
  },
  {
    id: "canva_pro",
    name: "Canva Pro",
    provider: "Canva الرسمي",
    category: "design",
    badge: "الأكثر مبيعاً 🖌️",
    banner: "images/subs/canva_pro.webp", bannerAnim: "images/subs/canva_pro-anim.webp",
    description: "اشتراك Canva Pro لفتح القوالب والعناصر المدفوعة وأدوات التصميم الاحترافية. اختر المدة وطريقة التفعيل المناسبة من الباقات، والتسليم بعد تأكيد الدفع.",
    packages: [
      { id: "canva_2yrs", name: "سنتان (انضمام فريق Edu) — 56 ج.م", duration: "سنتان", price: 56 },
      { id: "canva_2y_fw", name: "سنتان (تفعيل بضمان كامل FW) — 119 ج.م", duration: "سنتان (FW)", price: 119 },
      { id: "canva_1m_pers", name: "شهر واحد (حساب شخصي خاص) — 119 ج.م", duration: "شهر شخصي", price: 119 },
      { id: "canva_admin", name: "حساب Canva Admin — 313 ج.م", duration: "حساب Admin", price: 313 },
      { id: "canva_pro_inv_1y", name: "سنة كاملة (دعوة رسمية Invitation) — 439 ج.م", duration: "سنة (Invitation Full)", price: 439 },
      { id: "canva_edu_admin_500", name: "حساب Edu Admin (500 دعوة) — 313 ج.م", duration: "Edu Admin (500 دعوة)", price: 313 }
    ]
  },
  {
    id: "notion_plus",
    name: "Notion Plus",
    provider: "Notion Labs",
    category: "productivity",
    badge: "إدارة المشاريع 📖",
    banner: "images/subs/notion_plus.webp", bannerAnim: "images/subs/notion_plus-anim.webp",
    description: "اشتراك Notion لإدارة المهام والملاحظات وقواعد البيانات والمشاريع. اختر Plus لمدة سنة أو Business Coupon لمدة 3 شهور، والتسليم تفعيل على حسابك بعد تأكيد الدفع.",
    packages: [
      { id: "notion_1y", name: "Notion Plus 12M — 231 ج.م", duration: "سنة واحدة", price: 231 },
      { id: "notion_biz_coupon_3m", name: "Notion Business Coupon — 3 شهور — 68 ج.م", duration: "3 شهور", price: 68 }
    ]
  },
  {
    id: "ms_office_365",
    name: "Microsoft Office 365",
    provider: "Microsoft الرسمي",
    category: "productivity",
    badge: "حزمة أوفيس كاملة 📊",
    banner: "images/subs/ms_office_365.webp", bannerAnim: "images/subs/ms_office_365-anim.webp",
    description: "اشتراك Microsoft Office 365 لمدة سنة واحدة: Word وExcel وPowerPoint وباقي برامج أوفيس مع تخزين سحابي حسب الخطة. التسليم تفعيل على حسابك بعد تأكيد الدفع.",
    packages: [
      { id: "office_1y", name: "Office 365 Plus 1year — 147 ج.م", duration: "سنة واحدة", price: 147 }
    ]
  },
  {
    id: "ilovepdf",
    name: "iLovePDF Premium",
    provider: "iLovePDF الرسمي",
    category: "productivity",
    badge: "أدوات PDF شاملة 📄",
    banner: "images/subs/ilovepdf.webp", bannerAnim: "images/subs/ilovepdf-anim.webp",
    description: "اشتراك iLovePDF Premium لمدة سنة واحدة: تعديل وتحويل ودمج وضغط وتوقيع ملفات PDF بحدود الخطة المدفوعة. التسليم تفعيل على حسابك بعد تأكيد الدفع.",
    packages: [
      { id: "ilovepdf_1y", name: "iLovePdf Premium 1Y — 94 ج.م", duration: "سنة واحدة", price: 94 }
    ]
  },
  {
    id: "linkedin_career",
    name: "LinkedIn Career",
    provider: "LinkedIn الرسمي",
    category: "productivity",
    badge: "تطوير مهني وتوظيف 💼",
    banner: "images/subs/linkedin_career.webp", bannerAnim: "images/subs/linkedin_career-anim.webp",
    description: "ترقية LinkedIn Career لمدة 3 أشهر: مزايا توظيف وبحث متقدم ودورات تعلم حسب الخطة. التسليم تفعيل على حسابك بعد تأكيد الدفع.",
    packages: [
      { id: "linkedin_3m", name: "3 أشهر — 168 ج.م", duration: "3 أشهر", price: 168 }
    ]
  },
  {
    id: "duolingo_super",
    name: "Duolingo Super",
    provider: "Duolingo الرسمي",
    category: "productivity",
    badge: "تعلم لغات 🗣️",
    banner: "images/subs/duolingo_super.webp", bannerAnim: "images/subs/duolingo_super-anim.webp",
    description: "اشتراك Duolingo Super لمدة 12 شهر: تعلم لغات بدون إعلانات وبقلوب غير محدودة ومراجعة أخطاء. التسليم تفعيل على حسابك بعد تأكيد الدفع.",
    packages: [
      { id: "duolingo_12m", name: "12 شهر — 123 ج.م", duration: "12 شهر", price: 123 }
    ]
  },
  {
    id: "miro_panel",
    name: "Miro Lifetime Panel",
    provider: "Miro الرسمي",
    category: "productivity",
    badge: "لوحة عمل مدى الحياة 📋",
    banner: "images/subs/miro_panel.webp", bannerAnim: "images/subs/miro_panel-anim.webp",
    description: "لوحة Miro للعمل المرئي والعصف الذهني الجماعي بخطة مدى الحياة حسب شروط الباقة. التسليم بعد تأكيد الدفع.",
    packages: [
      { id: "miro_life", name: "Miro Lifetime Panel — 628 ج.م", duration: "مدى الحياة", price: 628 }
    ]
  },
  {
    id: "gmail_accounts",
    name: "حسابات Gmail جاهزة",
    provider: "Google الموثق",
    category: "productivity",
    badge: "حساب موثق ✉️",
    banner: "images/subs/gmail_accounts.webp", bannerAnim: "images/subs/gmail_accounts-anim.webp",
    description: "حساب Gmail جاهز للاستخدام المباشر، يُسلَّم ببيانات الدخول بعد تأكيد الدفع. غيّر كلمة السر وبيانات الاسترداد فور الاستلام عشان الحساب يبقى بتاعك بالكامل.",
    packages: [
      { id: "gmail_1acc", name: "Gmails Accounts — 62 ج.م", duration: "حساب دائم", price: 62 }
    ]
  },
  {
    id: "outlook_accounts",
    name: "حسابات Outlook / Hotmail",
    provider: "Microsoft الموثق",
    category: "productivity",
    badge: "تفعيل فوري 📭",
    banner: "images/subs/outlook_accounts.webp", bannerAnim: "images/subs/outlook_accounts-anim.webp",
    description: "حساب Outlook / Hotmail جاهز للاستخدام المباشر، يُسلَّم ببيانات الدخول بعد تأكيد الدفع. غيّر كلمة السر وبيانات الاسترداد فور الاستلام.",
    packages: [
      { id: "outlook_1acc", name: "Emails Outlook/hotmail — 6 ج.م", duration: "حساب دائم", price: 6 }
    ]
  },

  // --- 3. خدمات البث والترفيه (Entertainment & Streaming) ---
  {
    id: "shahid_vip",
    name: "شاهد VIP",
    provider: "MBC / Shahid الرسمي",
    category: "entertainment",
    badge: "بث ترفيهي عربي 📺",
    banner: "images/subs/shahid_vip.webp", bannerAnim: "images/subs/shahid_vip-anim.webp",
    description: "اشتراك شاهد VIP لمدة 7 أشهر: مسلسلات وأعمال عربية حصرية من MBC بدون إعلانات حسب الخطة. التسليم تفعيل على حسابك بعد تأكيد الدفع، والمدة تبدأ من يوم التفعيل.",
    packages: [
      { id: "shahid_7m", name: "7 أشهر — 248 ج.م", duration: "7 أشهر", price: 248 },
      { id: "shahid_1m", name: "شهر واحد — غير متاح حاليًا", duration: "شهر واحد", price: 205, oos: true }
    ]
  },
  {
    id: "youtube_premium",
    name: "YouTube Premium",
    provider: "Google / YouTube",
    category: "entertainment",
    badge: "بدون إعلانات ▶️",
    banner: "images/subs/youtube_premium.webp", bannerAnim: "images/subs/youtube_premium-anim.webp",
    description: "غير متاح حاليًا — المخزون خلص للأسف، ومش بنستقبل طلبات جديدة على YouTube Premium.",
    packages: [
      { id: "yt_1m", name: "شهر واحد — غير متاح حاليًا", duration: "شهر واحد", price: 82, oos: true },
      { id: "yt_3m", name: "3 أشهر — غير متاح حاليًا", duration: "3 أشهر", price: 250, oos: true }
    ]
  },
  {
    id: "prime_video",
    name: "Amazon Prime Video",
    provider: "Amazon الرسمي",
    category: "entertainment",
    badge: "أفلام ومسلسلات 🍿",
    banner: "images/subs/prime_video.webp", bannerAnim: "images/subs/prime_video-anim.webp",
    description: "اشتراك Amazon Prime Video: أفلام ومسلسلات بجودة عالية حسب المحتوى المتاح في منطقتك. اختر شهر واحد أو 6 أشهر، والتسليم تفعيل على حسابك بعد تأكيد الدفع، والمدة تبدأ من يوم التفعيل.",
    packages: [
      { id: "prime_1m", name: "شهر واحد — 66 ج.م", duration: "شهر واحد", price: 66 },
      { id: "prime_6m", name: "6 أشهر — 251 ج.م", duration: "6 أشهر", price: 251 }
    ]
  },
  {
    id: "apple_music",
    name: "Apple Music",
    provider: "Apple الرسمي",
    category: "entertainment",
    badge: "صوت مكاني فائق 🎧",
    banner: "images/subs/apple_music.webp", bannerAnim: "images/subs/apple_music-anim.webp",
    description: "اشتراك Apple Music لمدة 5 أشهر: ملايين الأغاني بدون إعلانات وبجودة صوت عالية وSpatial Audio للأجهزة الداعمة. التسليم رابط تفعيل بعد تأكيد الدفع، والمدة 5 أشهر تبدأ من يوم التفعيل.",
    packages: [
      { id: "apple_music_5m", name: "5 أشهر — 161 ج.م", duration: "5 أشهر", price: 161 }
    ]
  },
  {
    id: "spotify_premium",
    name: "Spotify Premium",
    provider: "Spotify الرسمي",
    category: "entertainment",
    badge: "موسيقى بدون قيود 🎵",
    banner: "images/subs/spotify_premium.webp", bannerAnim: "images/subs/spotify_premium-anim.webp",
    description: "اشتراك Spotify Premium لمدة 3 أشهر برابط تفعيل: استماع بدون إعلانات وتحميل للاستماع بدون إنترنت وتخطي غير محدود. التسليم رابط التفعيل بعد تأكيد الدفع، والمدة 3 أشهر تبدأ من يوم التفعيل.",
    packages: [
      { id: "spotify_1m", name: "شهر واحد — غير متاح حاليًا", duration: "شهر واحد", price: 94, oos: true },
      { id: "spotify_3m_link", name: "3 أشهر (رابط تفعيل) — 83 ج.م", duration: "3 أشهر (رابط تفعيل)", price: 83 },
      { id: "spotify_1m_acc", name: "شهر واحد (حساب) — غير متاح حاليًا", duration: "شهر واحد (حساب)", price: 125, oos: true }
    ]
  },
  {
    id: "netflix_premium",
    name: "Netflix Premium",
    provider: "Netflix الرسمي",
    category: "entertainment",
    badge: "أفلام ومسلسلات 4K 🎬",
    banner: "images/subs/netflix_premium.webp", bannerAnim: "images/subs/netflix_premium-anim.webp",
    description: "اشتراك Netflix Premium بدقة Ultra HD 4K حسب دعم جهازك وسرعة اتصالك. باقة الرابط: رابط تفعيل لمدة شهر واحد. باقة الحساب الكامل: بيانات حساب جاهز تُسلَّم بعد تأكيد الدفع. اختر الباقة المناسبة قبل الطلب.",
    packages: [
      { id: "netflix_1m_link", name: "شهر واحد (رابط تفعيل) — 125 ج.م", duration: "شهر واحد (رابط تفعيل)", price: 125 },
      { id: "netflix_full", name: "حساب كامل — 310 ج.م", duration: "حساب كامل", price: 310 }
    ]
  },

  {
    id: "crunchyroll_premium",
    name: "Crunchyroll Premium",
    provider: "Crunchyroll الرسمي",
    category: "entertainment",
    badge: "أنمي بدون إعلانات 🍥",
    banner: "images/subs/crunchyroll_premium.svg", bannerAnim: "images/subs/crunchyroll_premium-anim.svg",
    description: "اشتراك Crunchyroll Premium لمدة شهر واحد برابط تفعيل: مكتبة أنمي ضخمة بدون إعلانات وحلقات جديدة بعد عرضها في اليابان حسب الخطة. التسليم رابط التفعيل بعد تأكيد الدفع، والمدة شهر واحد تبدأ من يوم التفعيل.",
    packages: [
      { id: "crunchyroll_1m_link", name: "شهر واحد (رابط تفعيل) — 55 ج.م", duration: "شهر واحد (رابط تفعيل)", price: 55 }
    ]
  },

  // --- 4. خدمات الحماية والـ VPN ---
  {
    id: "express_vpn",
    name: "ExpressVPN",
    provider: "ExpressVPN الرسمي",
    category: "productivity",
    badge: "حماية فائقة 🔒",
    banner: "images/subs/express_vpn.webp", bannerAnim: "images/subs/express_vpn-anim.webp",
    description: "اشتراك ExpressVPN لمدة شهر واحد: تصفح آمن ومشفر وخوادم في دول كتير حول العالم. التسليم تفعيل على حسابك بعد تأكيد الدفع.",
    packages: [
      { id: "express_1m", name: "ExpressVPN 1M — 100 ج.م", duration: "شهر واحد", price: 100 }
    ]
  },
  {
    id: "nordvpn",
    name: "NordVPN",
    provider: "NordVPN الرسمي",
    category: "productivity",
    badge: "حماية وVPN 🔒",
    banner: "images/subs/nordvpn.webp", bannerAnim: "images/subs/nordvpn-anim.webp",
    description: "اشتراك NordVPN لمدة 3 أشهر بكود تفعيل أو باقة Basic: تصفح آمن ومشفر وحماية على شبكات الواي فاي العامة. التسليم بعد تأكيد الدفع.",
    packages: [
      { id: "nordvpn_coupon_3m", name: "NordVPN Coupon — 3 شهور — 289 ج.م", duration: "3 شهور (Coupon)", price: 289 },
      { id: "nordvpn_basic_3m", name: "NordVPN Basic — 3 شهور — 289 ج.م", duration: "3 شهور (Basic)", price: 289 }
    ]
  },
  {
    id: "coursera_premium",
    name: "Coursera Premium",
    provider: "Coursera",
    category: "productivity",
    badge: "تعلم وكورسات 📚",
    banner: "images/subs/coursera_premium.webp", bannerAnim: "images/subs/coursera_premium-anim.webp",
    description: "غير متاح حاليًا — المخزون خلص للأسف، ومش بنستقبل طلبات جديدة على كورسيرا.",
    packages: [
      { id: "coursera_12m", name: "Coursera Premium — غير متاح حاليًا", duration: "12 شهر", price: 302, oos: true }
    ]
  }
];

// إتاحة البيانات للواجهة
if (typeof module !== "undefined" && module.exports) {
  module.exports = { subscriptionsData };
} else {
  window.subscriptionsData = subscriptionsData;
}
