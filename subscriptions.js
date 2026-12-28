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
    description: "اشتراك Adobe Express برابط تفعيل رسمي: تصاميم سوشيال ميديا وفيديوهات قصيرة وقوالب جاهزة. اختر 6 أشهر أو 12 شهر، والتسليم رابط التفعيل بعد تأكيد الدفع، والمدة تبدأ من يوم التفعيل.",
    packages: [
      { id: "adobe_exp_6m", name: "6 أشهر — 66 ج.م", duration: "6 أشهر", price: 66 },
      { id: "adobe_exp_12m", name: "12 شهر — 132 ج.م", duration: "12 شهر", price: 132 }
    ]
  },
  {
    id: "figma_pro",
    name: "Figma Pro Edu",
    provider: "Figma الرسمي",
    category: "design",
    badge: "تصميم واجهات UI/UX 📐",
    banner: "images/subs/figma_pro.webp", bannerAnim: "images/subs/figma_pro-anim.webp",
    description: "غير متاح حاليًا — المخزون خلص للأسف. خطة Figma Pro Edu التعليمية لمدة سنتين لتصميم واجهات المواقع والتطبيقات، ودي خطة طلاب بتحتاج أهلية تعليمية عند التفعيل.",
    packages: [
      { id: "figma_2y", name: "سنتان — غير متاح حاليًا", duration: "سنتان", price: 330, oos: true }
    ]
  },
  {
    id: "canva_pro",
    name: "Canva Pro",
    provider: "Canva الرسمي",
    category: "design",
    badge: "الأكثر مبيعاً 🖌️",
    banner: "images/subs/canva_pro.webp", bannerAnim: "images/subs/canva_pro-anim.webp",
    description: "اشتراك Canva Pro لفتح القوالب والعناصر المدفوعة وأدوات التصميم الاحترافية. الباقة المتاحة حاليًا هي سنتان FW: تفعيل على حسابك الشخصي بضمان كامل لمدة سنتين. باقات فريق Edu والـ Admin والدعوة السنوية غير متاحة حاليًا، وEdu دي خطط تعليمية بصلاحيات فريق، وAdmin حساب بصلاحية إدارة فريق ودعوات.",
    packages: [
      { id: "canva_2yrs", name: "سنتان (انضمام فريق Edu) — غير متاح حاليًا", duration: "سنتان", price: 56, oos: true },
      { id: "canva_2y_fw", name: "سنتان (تفعيل بضمان كامل FW) — 119 ج.م", duration: "سنتان (FW)", price: 119 },
      { id: "canva_1m_pers", name: "شهر واحد (حساب شخصي خاص) — غير متاح حاليًا", duration: "شهر شخصي", price: 119, oos: true },
      { id: "canva_admin", name: "حساب Canva Admin — غير متاح حاليًا", duration: "حساب Admin", price: 313, oos: true },
      { id: "canva_pro_inv_1y", name: "سنة كاملة (دعوة رسمية Invitation) — غير متاح حاليًا", duration: "سنة (Invitation Full)", price: 439, oos: true },
      { id: "canva_edu_admin_500", name: "حساب Edu Admin (500 دعوة) — غير متاح حاليًا", duration: "Edu Admin (500 دعوة)", price: 313, oos: true }
    ]
  },
  {
    id: "notion_plus",
    name: "Notion Plus",
    provider: "Notion Labs",
    category: "productivity",
    badge: "إدارة المشاريع 📖",
    banner: "images/subs/notion_plus.webp", bannerAnim: "images/subs/notion_plus-anim.webp",
    description: "اشتراك Notion لإدارة المهام والملاحظات وقواعد البيانات والمشاريع. اختر Plus لمدة سنة أو Business لمدة 3 أو 6 شهور، والتسليم تفعيل على حسابك بعد تأكيد الدفع، والمدة تبدأ من يوم التفعيل.",
    packages: [
      { id: "notion_1y", name: "Notion Plus 12M — 231 ج.م", duration: "سنة واحدة", price: 231 },
      { id: "notion_biz_coupon_3m", name: "Notion Business — 3 شهور — 132 ج.م", duration: "3 شهور", price: 132 },
      { id: "notion_biz_6m", name: "Notion Business — 6 شهور — 132 ج.م", duration: "6 شهور", price: 132 }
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
    description: "غير متاح حاليًا — المخزون خلص للأسف، ومش بنستقبل طلبات جديدة على Duolingo Super.",
    packages: [
      { id: "duolingo_12m", name: "12 شهر — غير متاح حاليًا", duration: "12 شهر", price: 123, oos: true }
    ]
  },
  {
    id: "miro_panel",
    name: "Miro Lifetime Panel",
    provider: "Miro الرسمي",
    category: "productivity",
    badge: "لوحة عمل مدى الحياة 📋",
    banner: "images/subs/miro_panel.webp", bannerAnim: "images/subs/miro_panel-anim.webp",
    description: "غير متاح حاليًا — المخزون خلص للأسف، ومش بنستقبل طلبات جديدة على Miro.",
    packages: [
      { id: "miro_life", name: "Miro Lifetime Panel — غير متاح حاليًا", duration: "مدى الحياة", price: 628, oos: true }
    ]
  },
  {
    id: "gmail_accounts",
    name: "حسابات Gmail جاهزة",
    provider: "Google الموثق",
    category: "productivity",
    badge: "حساب موثق ✉️",
    banner: "images/subs/gmail_accounts.webp", bannerAnim: "images/subs/gmail_accounts-anim.webp",
    description: "حساب Gmail جاهز للاستخدام المباشر، يُسلَّم ببيانات الدخول بعد تأكيد الدفع. بلد الحساب وعمره بيختلفوا حسب المتوفر وقت الطلب، فاسألنا قبل الشراء لو محتاج بلد معين. غيّر كلمة السر وبيانات الاسترداد فور الاستلام عشان الحساب يبقى بتاعك بالكامل.",
    packages: [
      { id: "gmail_1acc", name: "حساب Gmail جاهز — 99 ج.م", duration: "حساب دائم", price: 99 }
    ]
  },
  {
    id: "outlook_accounts",
    name: "حسابات Outlook / Hotmail",
    provider: "Microsoft الموثق",
    category: "productivity",
    badge: "تفعيل فوري 📭",
    banner: "images/subs/outlook_accounts.webp", bannerAnim: "images/subs/outlook_accounts-anim.webp",
    description: "حساب Outlook / Hotmail جاهز للاستخدام المباشر، يُسلَّم ببيانات الدخول بعد تأكيد الدفع. بلد الحساب وعمره بيختلفوا حسب المتوفر وقت الطلب. غيّر كلمة السر وبيانات الاسترداد فور الاستلام.",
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
      { id: "express_1m", name: "شهر واحد — 165 ج.م", duration: "شهر واحد", price: 165 }
    ]
  },
  {
    id: "nordvpn",
    name: "NordVPN",
    provider: "NordVPN الرسمي",
    category: "productivity",
    badge: "حماية وVPN 🔒",
    banner: "images/subs/nordvpn.webp", bannerAnim: "images/subs/nordvpn-anim.webp",
    description: "غير متاح حاليًا — المخزون خلص للأسف. للتوضيح: باقة الكوبون كانت كود تفعيل بتفعّله على حسابك، وباقة Basic كانت اشتراك بخطة Basic الأساسية لمدة 3 أشهر.",
    packages: [
      { id: "nordvpn_coupon_3m", name: "NordVPN Coupon — 3 شهور — غير متاح حاليًا", duration: "3 شهور (Coupon)", price: 289, oos: true },
      { id: "nordvpn_basic_3m", name: "NordVPN Basic — 3 شهور — غير متاح حاليًا", duration: "3 شهور (Basic)", price: 289, oos: true }
    ]
  },
  {
    id: "udemy_personal", name: "Udemy Personal", provider: "Udemy الرسمي", category: "productivity", badge: "كورسات عالمية 🎓",
    banner: "images/subs/udemy_personal.svg", bannerAnim: "images/subs/udemy_personal-anim.svg",
    description: "اشتراك Udemy Personal لمدة شهر واحد: مكتبة كورسات ضخمة في البرمجة والتسويق والتصميم وغيرها حسب خطة Personal. التسليم تفعيل على حسابك بعد تأكيد الدفع، والمدة شهر واحد تبدأ من يوم التفعيل.",
    packages: [ { id: "udemy_1m", name: "شهر واحد — 116 ج.م", duration: "شهر واحد", price: 116 } ]
  },
  {
    id: "edx_premium", name: "edX Premium", provider: "edX الرسمي", category: "productivity", badge: "تعلم جامعي 📚",
    banner: "images/subs/edx_premium.svg", bannerAnim: "images/subs/edx_premium-anim.svg",
    description: "اشتراك edX Premium لمدة 12 شهر: كورسات من جامعات عالمية مع مزايا الخطة المدفوعة حسب المتاح على المنصة. التسليم تفعيل على حسابك بعد تأكيد الدفع، والمدة 12 شهر تبدأ من يوم التفعيل.",
    packages: [ { id: "edx_12m", name: "12 شهر — 132 ج.م", duration: "12 شهر", price: 132 } ]
  },
  {
    id: "scribd_premium", name: "Scribd Premium", provider: "Scribd الرسمي", category: "productivity", badge: "كتب ومستندات 📖",
    banner: "images/subs/scribd_premium.svg", bannerAnim: "images/subs/scribd_premium-anim.svg",
    description: "اشتراك Scribd Premium لمدة شهر واحد: قراءة كتب وكتب صوتية ومستندات بدون حدود الخطة المجانية حسب المحتوى المتاح. التسليم تفعيل على حسابك بعد تأكيد الدفع، والمدة شهر واحد تبدأ من يوم التفعيل.",
    packages: [ { id: "scribd_1m", name: "شهر واحد — 124 ج.م", duration: "شهر واحد", price: 124 } ]
  },
  {
    id: "grammarly_pro", name: "Grammarly AI Pro", provider: "Grammarly الرسمي", category: "productivity", badge: "كتابة احترافية ✍️",
    banner: "images/subs/grammarly_pro.svg", bannerAnim: "images/subs/grammarly_pro-anim.svg",
    description: "اشتراك Grammarly AI Pro لمدة شهر واحد: تصحيح قواعد وإملاء واقتراحات أسلوب وذكاء اصطناعي للكتابة بالإنجليزية. التسليم تفعيل على حسابك بعد تأكيد الدفع، والمدة شهر واحد تبدأ من يوم التفعيل.",
    packages: [ { id: "grammarly_1m", name: "شهر واحد — 165 ج.م", duration: "شهر واحد", price: 165 } ]
  },
  {
    id: "windows_pro_key", name: "Windows 10/11 Pro", provider: "Microsoft الرسمي", category: "productivity", badge: "مفتاح تفعيل 🪟",
    banner: "images/subs/windows_pro_key.svg", bannerAnim: "images/subs/windows_pro_key-anim.svg",
    description: "مفتاح تفعيل Windows 10/11 Pro لجهاز واحد: تفعيل نسخة Pro بكل مزاياها. التسليم مفتاح التفعيل بعد تأكيد الدفع، وتفعّله بنفسك من إعدادات الويندوز.",
    packages: [ { id: "windows_pro_1key", name: "مفتاح تفعيل Pro — 164 ج.م", duration: "مفتاح تفعيل", price: 164 } ]
  },
  {
    id: "surfshark_vpn", name: "Surfshark VPN", provider: "Surfshark الرسمي", category: "productivity", badge: "حماية وVPN 🦈",
    banner: "images/subs/surfshark_vpn.svg", bannerAnim: "images/subs/surfshark_vpn-anim.svg",
    description: "اشتراك Surfshark VPN لمدة شهرين: تصفح آمن ومشفر وخوادم في دول كتير. التسليم تفعيل على حسابك بعد تأكيد الدفع، والمدة شهرين تبدأ من يوم التفعيل.",
    packages: [ { id: "surfshark_2m", name: "شهرين — 111 ج.م", duration: "شهرين", price: 111 } ]
  },
  {
    id: "picsart_pro", name: "Picsart Pro", provider: "Picsart الرسمي", category: "design", badge: "تعديل صور 🎨",
    banner: "images/subs/picsart_pro.svg", bannerAnim: "images/subs/picsart_pro-anim.svg",
    description: "اشتراك Picsart Pro لمدة 6 أشهر: أدوات تعديل صور وفيديو وقوالب وعناصر مدفوعة وذكاء اصطناعي. التسليم تفعيل على حسابك بعد تأكيد الدفع، والمدة 6 أشهر تبدأ من يوم التفعيل.",
    packages: [ { id: "picsart_6m", name: "6 أشهر — 351 ج.م", duration: "6 أشهر", price: 351 } ]
  },
  {
    id: "jetbrains_edu", name: "JetBrains Edu", provider: "JetBrains الرسمي", category: "productivity", badge: "أدوات مطورين 💻",
    banner: "images/subs/jetbrains_edu.svg", bannerAnim: "images/subs/jetbrains_edu-anim.svg",
    description: "اشتراك JetBrains التعليمي لمدة 12 شهر: بيئات تطوير احترافية زي IntelliJ وPyCharm وWebStorm حسب الخطة التعليمية، ودي خطة طلاب بتحتاج أهلية تعليمية عند التفعيل. التسليم تفعيل على حسابك بعد تأكيد الدفع.",
    packages: [ { id: "jetbrains_12m", name: "12 شهر (تعليمي) — 247 ج.م", duration: "12 شهر", price: 247 } ]
  },
  {
    id: "autodesk_apps", name: "Autodesk All Apps", provider: "Autodesk الرسمي", category: "design", badge: "هندسة وتصميم 🏗️",
    banner: "images/subs/autodesk_apps.svg", bannerAnim: "images/subs/autodesk_apps-anim.svg",
    description: "اشتراك Autodesk لكل التطبيقات لمدة سنة واحدة: AutoCAD وRevit وMaya وغيرها حسب الخطة. التسليم تفعيل على حسابك بعد تأكيد الدفع، والمدة سنة تبدأ من يوم التفعيل.",
    packages: [ { id: "autodesk_1y", name: "سنة واحدة — 124 ج.م", duration: "سنة واحدة", price: 124 } ]
  },
  {
    id: "proton_vpn", name: "Proton VPN Unlimited", provider: "Proton الرسمي", category: "productivity", badge: "خصوصية سويسرية 🔒",
    banner: "images/subs/proton_vpn.svg", bannerAnim: "images/subs/proton_vpn-anim.svg",
    description: "اشتراك Proton VPN Unlimited لمدة شهر واحد: تصفح آمن ومشفر وخوادم سريعة حول العالم. التسليم تفعيل على حسابك بعد تأكيد الدفع، والمدة شهر واحد تبدأ من يوم التفعيل.",
    packages: [ { id: "proton_1m", name: "شهر واحد — 206 ج.م", duration: "شهر واحد", price: 206 } ]
  },
  {
    id: "zoom_pro", name: "Zoom Pro", provider: "Zoom الرسمي", category: "productivity", badge: "اجتماعات أونلاين 🎥",
    banner: "images/subs/zoom_pro.svg", bannerAnim: "images/subs/zoom_pro-anim.svg",
    description: "اشتراك Zoom Pro لمدة 28 يوم: اجتماعات أطول من الخطة المجانية ومزايا المضيف المدفوعة. التسليم تفعيل على حسابك بعد تأكيد الدفع، والمدة 28 يوم تبدأ من يوم التفعيل.",
    packages: [ { id: "zoom_28d", name: "28 يوم — 237 ج.م", duration: "28 يوم", price: 237 } ]
  },
  {
    id: "alight_motion", name: "Alight Motion Premium", provider: "Alight Motion الرسمي", category: "design", badge: "مونتاج موبايل 🎞️",
    banner: "images/subs/alight_motion.svg", bannerAnim: "images/subs/alight_motion-anim.svg",
    description: "اشتراك Alight Motion Premium لمدة سنة واحدة: مونتاج وموشن جرافيك على الموبايل بدون علامة مائية وبكل الأدوات المدفوعة. التسليم تفعيل على حسابك بعد تأكيد الدفع، والمدة سنة تبدأ من يوم التفعيل.",
    packages: [ { id: "alight_1y", name: "سنة واحدة — 79 ج.م", duration: "سنة واحدة", price: 79 } ]
  },
  {
    id: "eleven_reader", name: "Eleven Reader Ultra", provider: "ElevenLabs الرسمي", category: "productivity", badge: "قراءة صوتية 🔊",
    banner: "images/subs/eleven_reader.svg", bannerAnim: "images/subs/eleven_reader-anim.svg",
    description: "اشتراك Eleven Reader Ultra لمدة 12 شهر: تحويل المقالات والملفات لصوت طبيعي بأصوات ذكاء اصطناعي. التسليم تفعيل على حسابك بعد تأكيد الدفع، والمدة 12 شهر تبدأ من يوم التفعيل.",
    packages: [ { id: "eleven_reader_12m", name: "12 شهر — 103 ج.م", duration: "12 شهر", price: 103 } ]
  },
  {
    id: "coreldraw_2026", name: "CorelDRAW 2026", provider: "Corel الرسمي", category: "design", badge: "تصميم جرافيك 🖌️",
    banner: "images/subs/coreldraw_2026.svg", bannerAnim: "images/subs/coreldraw_2026-anim.svg",
    description: "مفتاح تفعيل CorelDRAW 2026: تصميم شعارات ومطبوعات ورسومات فيكتور بأدوات احترافية. التسليم مفتاح التفعيل بعد تأكيد الدفع، وتفعّله بنفسك داخل البرنامج.",
    packages: [ { id: "coreldraw_key", name: "مفتاح تفعيل 2026 — 157 ج.م", duration: "مفتاح تفعيل", price: 157 } ]
  },
  {
    id: "camtasia_lifetime", name: "Camtasia Lifetime", provider: "TechSmith الرسمي", category: "design", badge: "تسجيل شاشة 🎥",
    banner: "images/subs/camtasia_lifetime.svg", bannerAnim: "images/subs/camtasia_lifetime-anim.svg",
    description: "ترخيص Camtasia مدى الحياة: تسجيل شاشة ومونتاج فيديوهات شرح ودروس بأدوات احترافية. التسليم مفتاح التفعيل بعد تأكيد الدفع، وتفعّله بنفسك داخل البرنامج.",
    packages: [ { id: "camtasia_life", name: "ترخيص مدى الحياة — 157 ج.م", duration: "مدى الحياة", price: 157 } ]
  },
  {
    id: "pdf2go_premium", name: "PDF2Go Premium", provider: "PDF2Go الرسمي", category: "productivity", badge: "أدوات PDF 📄",
    banner: "images/subs/pdf2go_premium.svg", bannerAnim: "images/subs/pdf2go_premium-anim.svg",
    description: "اشتراك PDF2Go Premium لمدة سنة واحدة: تحويل وتعديل ودمج وضغط ملفات PDF أونلاين بحدود الخطة المدفوعة. التسليم تفعيل على حسابك بعد تأكيد الدفع، والمدة سنة تبدأ من يوم التفعيل.",
    packages: [ { id: "pdf2go_1y", name: "سنة واحدة — 124 ج.م", duration: "سنة واحدة", price: 124 } ]
  },
  {
    id: "avira_prime", name: "Avira Prime", provider: "Avira الرسمي", category: "productivity", badge: "حماية شاملة 🛡️",
    banner: "images/subs/avira_prime.svg", bannerAnim: "images/subs/avira_prime-anim.svg",
    description: "اشتراك Avira Prime لمدة 3 أشهر: حماية من الفيروسات وVPN وأدوات خصوصية حسب الخطة. التسليم تفعيل على حسابك بعد تأكيد الدفع، والمدة 3 أشهر تبدأ من يوم التفعيل.",
    packages: [ { id: "avira_3m", name: "3 أشهر — 124 ج.م", duration: "3 أشهر", price: 124 } ]
  },
  {
    id: "v2ray_150gb", name: "V2Ray 150GB", provider: "خدمة V2Ray", category: "productivity", badge: "اتصال سريع 🌐",
    banner: "images/subs/v2ray_150gb.svg", bannerAnim: "images/subs/v2ray_150gb-anim.svg",
    description: "اشتراك V2Ray بباقة 150 جيجا لمدة شهر واحد: اتصال مشفر وسريع للتصفح والتطبيقات. التسليم بيانات الاشتراك بعد تأكيد الدفع، والمدة شهر واحد أو لحد استهلاك الباقة أيهما أول.",
    packages: [ { id: "v2ray_1m", name: "شهر واحد 150 جيجا — 157 ج.م", duration: "شهر واحد", price: 157 } ]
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
