// ==============================================================================
// Migo AI Solution - Core Application Engine (Full Complete File)
// المحرك التشغيلي الرئيسي المتكامل - بدون أي اختصار أو حذف لسطر واحد
// ==============================================================================

const SESSION_STORAGE_KEY = 'migo_active_member_v2';
const CART_STORAGE_KEY = 'migo_cart_v2';
const DENO_API_URL = "https://bot.migoai.shop/store-api";
const WHATSAPP_NUMBER = "201020323432";

// تهيئة المتغيرات التشغيلية
let currentSMMPlatform = null;
let currentSlide = 0;
let cart = [];
let appliedCoupon = null;
let currentModalItem = null;
let isExpressModal = false;
let selectedVccItem = null;
let selectedPayment = null;

// أكواد الخصم تُتحقّق على السيرفر (Supabase RPC: validate_coupon) — الأكواد غير مكشوفة في الواجهة

// خريطة أيقونات المنصات الـ 20 لإظهار الشعارات الرسمية الملونة بدقة
const SMM_ICONS = {
    tiktok: "fab fa-tiktok text-pink-400",
    facebook: "fab fa-facebook text-blue-500",
    instagram: "fab fa-instagram text-violet-400",
    youtube: "fab fa-youtube text-red-500",
    telegram: "fab fa-telegram text-sky-400",
    twitter: "fab fa-x-twitter text-gray-200",
    snapchat: "fab fa-snapchat text-cyan-400",
    twitch: "fab fa-twitch text-purple-400",
    kwai: "fas fa-video text-cyan-400",
    linkedin: "fab fa-linkedin text-sky-600",
    discord: "fab fa-discord text-indigo-400",
    spotify_smm: "fab fa-spotify text-emerald-400",
    soundcloud: "fab fa-soundcloud text-violet-500",
    pinterest: "fab fa-pinterest text-red-600",
    threads: "fas fa-at text-gray-200",
    reddit: "fab fa-reddit text-cyan-500",
    kick: "fas fa-play-circle text-emerald-400",
    trovo: "fas fa-gamepad text-green-500"
};

// بيانات وسائل الدفع المعتمدة الـ 13
const PAYMENT_METHODS_DATA = {
    vodafone: {
        title: "فودافون كاش",
        type: "copy",
        value: "01020323432",
        instruction: "قم بالتحويل إلى رقم محفظة فودافون كاش المعتمد:"
    },
    etisalat: {
        title: "اتصالات كاش",
        type: "copy",
        value: "01146691073",
        instruction: "قم بالتحويل إلى رقم محفظة اتصالات كاش المعتمد:"
    },
    instapay: {
        title: "إنستاباي (InstaPay)",
        type: "copy",
        value: "01146691073",
        instruction: "قم بالتحويل عبر تطبيق إنستاباي إلى الرقم التالي:"
    },
    telda: {
        title: "تيلدا Telda",
        type: "copy",
        value: "@saherbeh",
        instruction: "قم بالتحويل عبر تطبيق تلدا إلى المعرّف الشخصي التالي:"
    },
    binance: {
        title: "باينانس باي (Binance Pay)",
        type: "copy",
        value: "855602846",
        instruction: "قم بالتحويل الداخلي عبر Binance Pay إلى الـ Pay ID التالي:"
    },
    bybit: {
        title: "باي بيت (Bybit)",
        type: "copy",
        value: "593230356",
        instruction: "قم بالتحويل الداخلي عبر Bybit إلى الـ UID التالي:"
    },
    redotpay: {
        title: "RedotPay",
        type: "copy",
        value: "1217212555",
        instruction: "قم بالتحويل الداخلي عبر حساب RedotPay إلى معرف المستخدم (User ID):"
    },
    cards: {
        title: "بطاقة بنكية",
        type: "html",
        html: `
            <div class="p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-center">
                <p class="text-xs text-gray-200 font-bold mb-1">الدفع متاح عبر البطاقات البنكية المباشرة والائتمانية:</p>
                <p class="text-xs text-sky-400 font-mono font-bold">Visa • Mastercard • Google Pay • Apple Pay</p>
                <p class="text-[10px] text-gray-400 mt-2">اضغط على زر إرسال الفاتورة عبر واتساب لتزويدك برابط بوابة الدفع الإلكتروني فوراً.</p>
            </div>
        `
    },
    tamara: { title: "تمارة Tamara", type: "bnpl", text: "خدمة الشراء الآن والدفع لاحقاً عبر تمارة Tamara متاحة بالتقسيط المريح.", notice: "(تواصل معنا عبر واتساب للحصول على رابط إتمام الدفع)" },
    valu: { title: "فاليو valU", type: "bnpl", text: "خدمة تقسيط المشتريات عبر فاليو valu بدون دفعة أولى أو فوائد حسب خطتك.", notice: "(تواصل معنا عبر واتساب للحصول على رابط إتمام الدفع)" },
    souhoola: { title: "سهولة", type: "bnpl", text: "خدمة التقسيط عبر شركة سهولة Souhoola لجميع الباقات والخدمات.", notice: "(تواصل معنا عبر واتساب للحصول على رابط إتمام الدفع)" },
    tabby: { title: "تابي Tabby", type: "bnpl", text: "قسم مشترياتك على 4 دفعات بدون فوائد عبر تابي Tabby.", notice: "(تواصل معنا عبر واتساب للحصول على رابط إتمام الدفع)" },
    aman: { title: "أمان Aman", type: "bnpl", text: "خطط تقسيط مرنة عبر خدمات تقسيط أمان Aman.", notice: "(تواصل معنا عبر واتساب للحصول على رابط إتمام الدفع)" },
    forsa: { title: "فرصة Forsa", type: "bnpl", text: "شراء وتقسيط فوري لكافة الاشتراكات والألعاب عبر فرصة Forsa.", notice: "(تواصل معنا عبر واتساب للحصول على رابط إتمام الدفع)" }
};

// آراء العملاء
// Verified reviews come ONLY from the reviews registry (public.get_reviews):
// a review exists there only when it was submitted against a real order
// (order_ref + sender match) and approved by the owner. No static list —
// when the registry is empty the panel says so honestly.

function calculateAutoPrice(basePrice) {
    if (!basePrice || isNaN(basePrice)) return 0;
    return Math.round(Number(basePrice));
}

// عناوين قوائم نظيفة: اسم عربي قصير — السعر بالجنيه (تفاصيل الباقة على الصفحة)
function cleanPkgLabel(pkg) {
    let s = String((pkg && pkg.name) || '').trim();
    s = s.split(' — ').filter(seg => !/ج\.م|جنيه/.test(seg)).join(' — ');
    s = s.replace(/\s*\([^)]*(?:\/|جوهرة|Welkin)[^)]*\)/g, '');
    const units = [
        [/\bDiamonds?\b/gi, 'جوهرة'], [/\bCoins?\b/gi, 'عملة'],
        [/\bRobux\b/gi, 'روبوكس'], [/\bFC Points\b/gi, 'نقطة FC'],
        [/\bWild Cores\b/gi, 'وايلد كور'], [/\bEternal Orbs\b/gi, 'أورب'],
        [/\bV-Bucks\b/gi, 'فيبوكس'], [/\bBonds\b/gi, 'بوند'],
        [/\bTokens\b/gi, 'توكن'], [/جواهر/g, 'جوهرة'],
        [/CapCut PRO (\d+) CREDITS/i, 'كاب كات برو $1 كريدت'],
        [/تذكرة ذهبية Gold Pass/, 'التذكرة الذهبية'],
        [/Brawl Pass الفوري/, 'براول باس الفوري'],
        [/\bUC\b/g, 'شدّة'], [/\bCP\b/g, 'نقطة CP'], [/\bVP\b/g, 'نقطة VP']
    ];
    units.forEach(([re, ar]) => { s = s.replace(re, ar); });
    s = s.replace(/\s+/g, ' ').trim();
    if (s.length > 44) s = s.slice(0, 44).replace(/\s+\S*$/, '') + '…';
    return s;
}
function pkgOptionLabel(pkg) {
    if (pkg && pkg.oos) return cleanPkgLabel(pkg) + ' — غير متاح';
    return cleanPkgLabel(pkg) + ' — ' + calculateAutoPrice(pkg.price).toLocaleString('en-US') + ' جنيه';
}

// سعر الوحدة لخدمات SMM: نحفظ الكسور بدل التقريب لعدد صحيح،
// عشان الخدمات الرخيصة (أقل من 1 جنيه لكل 1000) ما تتحولش لصفر.
// مثال: 0.14 تفضل 0.14، و63.72 تفضل 63.72.
function smmUnitPrice(basePrice) {
    const n = Number(basePrice);
    if (!n || isNaN(n)) return 0;
    return Math.round(n * 100) / 100;
}

// ==============================================================================
// أسعار قاعدة البيانات فوق أسعار الملفات (م٣): أسعار الملفات الثابتة
// ممكن تفضل قديمة بعد أي تعديل سعر في القاعدة، والقاعدة هي اللي
// الخادم بيحسب بيها إجمالي أي طلب فعلًا — فالواجهة بتجيب خريطة
// أسعار القاعدة وقت التحميل وبتكتبها فوق أسعار الملفات في كائنات
// البيانات نفسها قبل أول رسم، فكل قراءة بعد كده (البطاقات والسلة
// والبحث ونموذج التأكيد) بتشوف سعر القاعدة. فشل الجلب أو بطؤه
// (حد أقصى ~2.5 ثانية) = الأسعار بتفضل أسعار الملفات زي ما هي،
// والرسم ما بيقفش عليها أبدًا.
// ==============================================================================

// ==== M3-PRICE-OVERLAY-BEGIN ====
// دوال صافية قابلة للاختبار: بتاخد خريطة الأسعار وكائنات البيانات
// وبتعدّل حقول السعر في مكانها. مفاتيح الخريطة هي أسماء عناصر
// السلة نفسها اللي دوال الشراء تحت بتبنيها بالحرف:
//   ذكاء/اشتراكات: «اسم المنتج (المدة أو اسم الباقة)»
//   ألعاب/بث/بطاقات/سوشيال: «الاسم - اسم الباقة/الخدمة»
//   عملات تيك توك: «تيك توك كوينز - <العدد> عملة»
//   نجوم تليجرام: «نجوم تليجرام - <العدد> نجمة»
// خدمات السوشيال أسعارها في خريطة منفصلة (smmPrices) ما بتتقراش
// غير على خدمات السوشيال، وباقي الخريطة ما بتلمسش السوشيال.
function buildParenSku(prodName, pkg) {
    return `${prodName} (${pkg.duration || pkg.name})`;
}
function buildDashSku(prodName, pkgLabel) {
    return `${prodName} - ${pkgLabel}`;
}
function buildTiktokSku(coins) {
    return `تيك توك كوينز - ${coins} عملة`;
}
function buildTelegramSku(stars) {
    return `نجوم تليجرام - ${stars} نجمة`;
}
function applyCatalogPriceOverrides(prices, data, smmPrices) {
    if (!prices || typeof prices !== 'object' || !data) return 0;
    let changed = 0;
    const smmMap = (smmPrices && typeof smmPrices === 'object') ? smmPrices : {};
    function applyTo(obj, field, sku) {
        if (!obj) return;
        if (!Object.prototype.hasOwnProperty.call(prices, sku)) return;
        const p = Number(prices[sku]);
        if (!isFinite(p)) return;
        if (obj[field] !== p) { obj[field] = p; changed++; }
    }
    function applyToSmm(obj, field, sku) {
        if (!obj) return;
        if (!Object.prototype.hasOwnProperty.call(smmMap, sku)) return;
        const p = Number(smmMap[sku]);
        if (!isFinite(p)) return;
        if (obj[field] !== p) { obj[field] = p; changed++; }
    }
    function parenList(list) {
        if (!Array.isArray(list)) return;
        list.forEach(function (prod) {
            if (!prod) return;
            if (Array.isArray(prod.packages) && prod.packages.length) {
                prod.packages.forEach(function (pkg) {
                    if (pkg) applyTo(pkg, 'price', buildParenSku(prod.name, pkg));
                });
            } else if (prod.price != null) {
                // منتج من غير باقات: سعره المباشر هو سعر الباقة الضمنية
                // اللي دالة الشراء بتبنيها من الـ tag (نفس الاحتياطي).
                const tag = prod.tag || prod.name;
                applyTo(prod, 'price', buildParenSku(prod.name, { name: tag, duration: tag }));
            } else if (prod.priceEgp != null) {
                // نفس المنتج المباشر بس سعره مكتوب في priceEgp بس
                // (نفس احتياطي محلّل اللوحة للمنتجات المباشرة).
                const tag = prod.tag || prod.name;
                applyTo(prod, 'priceEgp', buildParenSku(prod.name, { name: tag, duration: tag }));
            }
        });
    }
    function dashList(list) {
        if (!Array.isArray(list)) return;
        list.forEach(function (prod) {
            if (!prod) return;
            if (Array.isArray(prod.packages) && prod.packages.length) {
                prod.packages.forEach(function (pkg) {
                    if (pkg) applyTo(pkg, 'price', buildDashSku(prod.name, pkg.name));
                });
            } else if (!Array.isArray(prod.packages)) {
                // منتج من غير باقات أصلًا: سعره المباشر بصيغة
                // «الاسم - الاسم» (نفس احتياطي محلّل اللوحة:
                // priceEgp مقدّم على price).
                if (prod.priceEgp != null) {
                    applyTo(prod, 'priceEgp', buildDashSku(prod.name, prod.name));
                } else if (prod.price != null) {
                    applyTo(prod, 'price', buildDashSku(prod.name, prod.name));
                }
            }
        });
    }
    parenList(data.aiProducts);
    parenList(data.subscriptionsData);
    dashList(data.gamesData);
    dashList(data.liveCoinsData);
    // قوائم العملات والنجوم المفردة: باقاتها من غير أسماء، واسم
    // السلة بيتبني من الاسم الثابت وعدد العملات/النجوم.
    if (data.tiktokCoinsList && Array.isArray(data.tiktokCoinsList.packages)) {
        data.tiktokCoinsList.packages.forEach(function (pkg) {
            if (pkg) applyTo(pkg, 'price', buildTiktokSku(pkg.coins));
        });
    }
    if (data.telegramStarsList && Array.isArray(data.telegramStarsList.packages)) {
        data.telegramStarsList.packages.forEach(function (pkg) {
            if (pkg) applyTo(pkg, 'price', buildTelegramSku(pkg.stars));
        });
    }
    // البطاقات الافتراضية: priceEgp هو سعر أول باقة وبيتقرأ لوحده
    // في البحث — لو أول باقة اتعدّلت من القاعدة بنزامنه معاها.
    if (Array.isArray(data.vccData)) {
        data.vccData.forEach(function (v) {
            if (!v) return;
            if (Array.isArray(v.packages) && v.packages.length) {
                const before = v.packages[0].price;
                v.packages.forEach(function (pkg) {
                    if (pkg) applyTo(pkg, 'price', buildDashSku(v.name, pkg.name));
                });
                if (v.packages[0].price !== before) v.priceEgp = v.packages[0].price;
            } else if (v.priceEgp != null) {
                applyTo(v, 'priceEgp', buildDashSku(v.name, v.name));
            }
        });
    }
    // خدمات السوشيال: السعر المخزون هو سعر الألف (pricePer1k)،
    // وأسعارها بتتاخد من خريطة السوشيال المنفصلة بس — اسم خدمة
    // شبه اسم منتج عادي ما يلخبطش الاتنين.
    if (Array.isArray(data.smmPlatforms)) {
        data.smmPlatforms.forEach(function (p) {
            if (!p || !Array.isArray(p.services)) return;
            p.services.forEach(function (srv) {
                if (srv) applyToSmm(srv, 'pricePer1k', buildDashSku(p.name, srv.name));
            });
        });
    }
    return changed;
}
// ==== M3-PRICE-OVERLAY-END ====

function storefrontDataCollections() {
    return {
        aiProducts: (typeof aiProducts !== 'undefined') ? aiProducts : [],
        subscriptionsData: (typeof subscriptionsData !== 'undefined') ? subscriptionsData : [],
        gamesData: (typeof gamesData !== 'undefined') ? gamesData : [],
        liveCoinsData: (typeof liveCoinsData !== 'undefined') ? liveCoinsData : [],
        tiktokCoinsList: (typeof tiktokCoinsList !== 'undefined') ? tiktokCoinsList : null,
        telegramStarsList: (typeof telegramStarsList !== 'undefined') ? telegramStarsList : null,
        vccData: (typeof vccData !== 'undefined') ? vccData : [],
        smmPlatforms: (typeof smmPlatforms !== 'undefined') ? smmPlatforms : []
    };
}

const CATALOG_PRICES_TIMEOUT_MS = 2500;
function fetchCatalogPricesFromDb() {
    return new Promise(function (resolve) {
        let done = false;
        function finish(v) { if (!done) { done = true; resolve(v); } }
        try {
            const ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
            const timer = setTimeout(function () {
                if (ctrl) { try { ctrl.abort(); } catch (e) {} }
                finish(null);
            }, CATALOG_PRICES_TIMEOUT_MS);
            fetch(`${DENO_API_URL}/catalog/prices`, ctrl ? { signal: ctrl.signal } : {})
                .then(function (res) { return res.ok ? res.json() : null; })
                .then(function (data) {
                    clearTimeout(timer);
                    if (data && data.ok && data.prices && typeof data.prices === 'object') {
                        finish({
                            prices: data.prices,
                            smmPrices: (data.smm_prices && typeof data.smm_prices === 'object')
                                ? data.smm_prices : {}
                        });
                    } else {
                        finish(null);
                    }
                })
                .catch(function () { clearTimeout(timer); finish(null); });
        } catch (e) { finish(null); }
    });
}

// وعد جاهزية أسعار القاعدة: بيتحلّ لما الأسعار تتطبق أو المهلة
// تخلص، أيهما أسبق — وأول رسم بيستناه (بحد المهلة بس). ولو الأسعار
// وصلت بعد ما الرسم حصل، التطبيق بيعيد الرسم مرة واحدة بالقيم
// الجديدة (إعادة الرسم آمنة: innerHTML بيتبدل بالكامل).
const __catalogPricesReady = (function () {
    const load = fetchCatalogPricesFromDb().then(function (maps) {
        if (!maps) return;
        try {
            const changed = applyCatalogPriceOverrides(maps.prices, storefrontDataCollections(), maps.smmPrices);
            if (changed > 0 && typeof __migoStoreRendered !== 'undefined' && __migoStoreRendered) {
                renderStoreSections(true);
            }
        } catch (e) {}
    }).catch(function () {});
    const cap = new Promise(function (resolve) { setTimeout(resolve, CATALOG_PRICES_TIMEOUT_MS); });
    return Promise.race([load, cap]);
})();

// ==============================================================================
// محتوى الموقع من اللوحة (م٥-هـ): شريط الإعلان والأسئلة الشائعة
// وإظهار/إخفاء الأقسام ووضع الصيانة بييجوا من GET /site/content
// (جدول site_content في قاعدة الموقع، بتحرّره لوحة التحكم).
// الجلب ما بيوقّفش الرسم أبدًا: أي فشل أو بطء أو قيمة تالفة =
// الصفحة بتفضل بثوابتها المكتوبة فيها زي ما هي بالظبط.
// ==============================================================================

/*PURE-SITE-CONSUME-BEGIN*/
function siteDefaultContent() {
    return {
        announcement: { enabled: false, text: '', url: '' },
        terms: { text: '' },
        faq: { items: [
            { q: 'كيف يصلني الشحن؟', a: 'إلى معرّف اللاعب (ID) خلال 2 إلى 5 دقائق دون كلمة مرور.' },
            { q: 'هل الاشتراكات والأدوات رسمية؟', a: 'نعم، تفعيل رسمي على بريدك مع ضمان سلامة التفعيل والتسليم من طرفنا.' },
            { q: 'ما طرق الدفع المتاحة؟', a: 'فودافون كاش، إنستاباي، باينانس، والبطاقات البنكية.' },
            { q: 'هل أحتاج مشاركة كلمة مروري؟', a: 'لا، يكفي معرّف اللاعب أو تاج الحساب فقط.' },
            { q: 'هل الأسعار بالجنيه المصري؟', a: 'نعم، كل الأسعار بالجنيه المصري (EGP).' },
            { q: 'هل يوجد دعم فني؟', a: 'نعم، دعم مباشر عبر واتساب يومياً.' }
        ] },
        sections: { 'sec-ai': true, 'sec-games': true, 'sec-coins': true, 'sec-live': true, 'sec-social': true, 'sec-entertainment': true, 'sec-productivity': true, 'sec-vcc': true, 'reviews': true, 'sec-faq': true },
        maintenance: { enabled: false, message: 'الموقع متوقف مؤقتًا للصيانة والتحديث — راجعين لكم قريبًا. لو عندك طلب شغال، تواصل معنا واتساب وهنكمله معاك.' }
    };
}
function siteObj(v) {
    return (v && typeof v === 'object' && !Array.isArray(v)) ? v : null;
}
function normalizePublicSiteContent(raw) {
    var out = siteDefaultContent();
    var c = siteObj(raw);
    if (!c) return out;
    var ann = siteObj(c.announcement);
    if (ann) {
        out.announcement = {
            enabled: ann.enabled === true,
            text: typeof ann.text === 'string' ? ann.text.slice(0, 300) : '',
            url: typeof ann.url === 'string' ? ann.url.slice(0, 500) : ''
        };
        if (!out.announcement.text) out.announcement.enabled = false;
    }
    var terms = siteObj(c.terms);
    if (terms) out.terms = { text: typeof terms.text === 'string' ? terms.text.slice(0, 20000) : '' };
    var faq = siteObj(c.faq);
    if (faq && Array.isArray(faq.items)) {
        var items = [];
        faq.items.forEach(function (raw2) {
            var it = siteObj(raw2);
            if (!it) return;
            var q = typeof it.q === 'string' ? it.q.trim() : '';
            var a = typeof it.a === 'string' ? it.a.trim() : '';
            if (q && a) items.push({ q: q.slice(0, 200), a: a.slice(0, 1000) });
        });
        if (items.length) out.faq = { items: items.slice(0, 50) };
    }
    var sec = siteObj(c.sections);
    if (sec) {
        Object.keys(out.sections).forEach(function (id) {
            if (typeof sec[id] === 'boolean') out.sections[id] = sec[id];
        });
    }
    var maint = siteObj(c.maintenance);
    if (maint) {
        var msg = typeof maint.message === 'string' ? maint.message.trim() : '';
        out.maintenance = {
            enabled: maint.enabled === true,
            message: msg || out.maintenance.message
        };
    }
    return out;
}
function announcementOf(content) {
    var c = siteObj(content);
    var ann = c ? siteObj(c.announcement) : null;
    if (!ann || ann.enabled !== true || !ann.text) return null;
    return { text: String(ann.text), url: typeof ann.url === 'string' ? ann.url : '' };
}
function maintenanceOf(content) {
    var c = siteObj(content);
    var m = c ? siteObj(c.maintenance) : null;
    if (!m || m.enabled !== true) return null;
    return typeof m.message === 'string' && m.message ? m.message : 'الموقع متوقف مؤقتًا للصيانة.';
}
function hiddenSectionIds(content) {
    var c = siteObj(content);
    var sec = c ? siteObj(c.sections) : null;
    if (!sec) return [];
    return Object.keys(sec).filter(function (id) { return sec[id] === false; });
}
function faqItemsOf(content) {
    var c = siteObj(content);
    var faq = c ? siteObj(c.faq) : null;
    if (!faq || !Array.isArray(faq.items)) return [];
    return faq.items;
}
/*PURE-SITE-CONSUME-END*/

function __siteEsc(s) {
    return String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function applySiteContent(content) {
    // وضع الصيانة الأول: غطاء كامل فوق المتجر برسالة اللوحة.
    var maintMsg = maintenanceOf(content);
    if (maintMsg) {
        var overlay = document.createElement('div');
        overlay.id = 'siteMaintenanceOverlay';
        overlay.setAttribute('style', 'position:fixed;inset:0;z-index:300;background:#050a1f;color:#E2E8F0;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;');
        overlay.innerHTML = '<div style="max-width:32rem;">' +
            '<div style="font-size:2rem;margin-bottom:12px;">🛠️</div>' +
            '<div style="font-weight:bold;font-size:1.25rem;margin-bottom:8px;">متجر ميجو</div>' +
            '<p style="color:#94A3B8;line-height:1.9;">' + __siteEsc(maintMsg) + '</p></div>';
        document.body.appendChild(overlay);
        document.body.style.overflow = 'hidden';
        return;
    }
    // شريط الإعلان: شريط ذهبي أعلى الصفحة، ولو له رابط بيبقى كله رابط.
    var ann = announcementOf(content);
    if (ann) {
        var bar = document.createElement(ann.url ? 'a' : 'div');
        bar.id = 'siteAnnouncementBar';
        if (ann.url) bar.href = ann.url;
        bar.setAttribute('style', 'display:block;background:#7c3aed;color:#0a1230;text-align:center;font-weight:bold;font-size:13px;padding:8px 12px;line-height:1.7;');
        bar.textContent = ann.text;
        document.body.insertBefore(bar, document.body.firstChild);
    }
    // إخفاء الأقسام المطلوب إخفاؤها (المحتوى نفسه ما بيتمسحش).
    hiddenSectionIds(content).forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });
    // الأسئلة الشائعة: إعادة بناء القائمة من محتوى اللوحة بنفس
    // شكل البطاقات الحالي. أي اختلاف بنية = تخطي بصمت.
    var items = faqItemsOf(content);
    if (items.length) {
        var faqSection = document.getElementById('sec-faq');
        var list = faqSection ? faqSection.querySelector('.space-y-2') : null;
        if (list) {
            list.innerHTML = items.map(function (it) {
                return '<details class="sky-card p-3"><summary class="font-bold text-sm text-white">' +
                    __siteEsc(it.q) + '</summary><p class="text-xs text-slate-400 mt-2">' +
                    __siteEsc(it.a) + '</p></details>';
            }).join('');
        }
    }
}

const SITE_CONTENT_TIMEOUT_MS = 2500;
(function loadSiteContent() {
    try {
        const ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
        const timer = setTimeout(function () {
            if (ctrl) { try { ctrl.abort(); } catch (e) {} }
        }, SITE_CONTENT_TIMEOUT_MS);
        fetch(`${DENO_API_URL}/site/content`, ctrl ? { signal: ctrl.signal } : {})
            .then(function (res) { return res.ok ? res.json() : null; })
            .then(function (data) {
                clearTimeout(timer);
                if (!data || !data.ok || !data.content) return;
                try { applySiteContent(normalizePublicSiteContent(data.content)); } catch (e) {}
            })
            .catch(function () { clearTimeout(timer); });
    } catch (e) {}
})();

function showToast(msg, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `p-3 rounded-xl shadow-2xl text-xs font-bold text-white transition-all transform duration-300 -translate-x-full flex items-center gap-2 ${type === 'success' ? 'bg-emerald-600 border border-emerald-400' : 'bg-red-600 border border-red-400'}`;
    toast.innerHTML = `<span>${type === 'success' ? '✅' : '❌'}</span><span>${msg}</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.classList.remove('-translate-x-full'), 10);
    setTimeout(() => { 
        toast.classList.add('-translate-x-full'); 
        setTimeout(() => toast.remove(), 300); 
    }, 3200);
}

function updateSlider() {
    const track = document.getElementById('sliderTrack');
    if (track) track.style.transform = `translateX(${currentSlide * 100}%)`;
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, idx) => dot.classList.toggle('active', idx === currentSlide));
}

function goToSlide(index) { 
    currentSlide = index; 
    updateSlider(); 
}


function loadCartFromStorage() {
    try { cart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || []; } catch (e) { cart = []; }
    updateCartUI();
}

function saveCartToStorage() {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    updateCartUI();
}

function addToCart(item) {
    cart.push({ ...item, cartId: Date.now() + Math.random() });
    saveCartToStorage();
    try { (window.dataLayer = window.dataLayer || []).push({ event: 'add_to_cart', item_id: (item.id || item.name || null), value: (typeof item.price === 'number' ? item.price : null), currency: 'EGP' }); } catch (e) {}
    try { if (window.migoTrack) window.migoTrack('add_to_cart', { item_id: (item.id || item.name || null), item_name: (item.name || null), value: (typeof item.price === 'number' ? item.price : null), currency: 'EGP' }); } catch (e) {}
    showToast(`تمت إضافة "${item.name}" إلى السلة 🛒`);
}

function removeFromCart(cartId) {
    cart = cart.filter(i => i.cartId !== cartId);
    saveCartToStorage();
    showToast('تم حذف العنصر من السلة');
    try { revalidateAppliedCoupon(); } catch (e) {}
}

// [gemini-fix-4] Quantity controls for the cart drawer.
// Display model ONLY — the cart array keeps its existing shape: a
// regular item's quantity is stored as repeated entries, exactly as a
// second addToCart() of the same product has always stored it. That
// keeps the checkout mapping correct with zero changes: buildItems
// (index.html) counts 1 per regular entry and aggregates duplicates by
// planId (= the entry's display name), and calculateCartTotal() sums
// entry prices, so clones price correctly end to end.
// Identical regular entries (same name + unit price + details) render
// as ONE line with −/+ controls; SMM entries are never merged and get
// no +/− (their quantity is the service amount in smmQty, chosen at add
// time and shown inside details).
var cartLineGroups = [];

function isSMMCartItem(item) {
    return !!item && (item.type === 'smm' ||
        (typeof item.id === 'string' && item.id.indexOf('smm_') === 0) ||
        Object.prototype.hasOwnProperty.call(item, 'smmQty'));
}

function buildCartLineGroups() {
    const groups = [];
    const byKey = {};
    cart.forEach((item, idx) => {
        if (isSMMCartItem(item)) {
            groups.push({ smm: true, indexes: [idx], item: item });
            return;
        }
        const key = String(item && item.name || '') + '' + String(Number(item && item.price)) + '' + String(item && item.details || '');
        if (byKey[key]) {
            byKey[key].indexes.push(idx);
        } else {
            const g = { smm: false, indexes: [idx], item: item };
            byKey[key] = g;
            groups.push(g);
        }
    });
    return groups;
}

function changeCartQty(groupIdx, delta) {
    const g = cartLineGroups[groupIdx];
    if (!g || g.smm) return;
    if (delta > 0) {
        const src = cart[g.indexes[0]];
        if (!src) return;
        cart.push({ ...src, cartId: Date.now() + Math.random() });
    } else {
        if (!g.indexes.length) return;
        cart.splice(g.indexes[g.indexes.length - 1], 1);
    }
    saveCartToStorage();
    try { revalidateAppliedCoupon(); } catch (e) {}
}

function removeCartLine(groupIdx) {
    const g = cartLineGroups[groupIdx];
    if (!g) return;
    const drop = {};
    g.indexes.forEach(i => { drop[i] = true; });
    cart = cart.filter((_, i) => !drop[i]);
    saveCartToStorage();
    showToast('تم حذف العنصر من السلة');
    try { revalidateAppliedCoupon(); } catch (e) {}
}

function openCartModal() {
    const m = document.getElementById('cartModal');
    if (!m) return;
    m.classList.remove('hidden');
    m.classList.add('flex');
    updateCartUI();
}

function closeCartModal() {
    const m = document.getElementById('cartModal');
    if (!m) return;
    m.classList.add('hidden');
    m.classList.remove('flex');
}

function escapeHtml(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
}

function restoreLastOrder() {
    try {
        var snap = JSON.parse(localStorage.getItem('migo_last_order_v1') || 'null');
        if (!snap || !Array.isArray(snap.cart) || snap.cart.length === 0) return;
        cart = snap.cart;
        appliedCoupon = snap.coupon || null;
        saveCartToStorage();
        updateCartUI();
        // كوبون الطلب المستعاد ما اتحققش منه وقت الحفظ — بيتراجع دلوقتي
        // بالإجمالي الحالي قبل ما يفضل مطبّق (W1 #5).
        try { revalidateAppliedCoupon(); } catch (e) {}
        showToast('تمت استعادة آخر طلب', 'success');
    } catch (e) {}
}

function updateCartUI() {
    const badge = document.getElementById('cartBadge');
    if (badge) badge.innerText = cart.length;
    const container = document.getElementById('cartItemsContainer');
    if (container) {
        if (cart.length === 0) {
            var hasSnap = false;
            try { var snap0 = JSON.parse(localStorage.getItem('migo_last_order_v1') || 'null'); hasSnap = !!(snap0 && Array.isArray(snap0.cart) && snap0.cart.length); } catch (e) {}
            container.innerHTML = '<div class="text-center text-gray-400 py-6 text-xs">سلة المشتريات فارغة</div>' + (hasSnap ? '<button onclick="restoreLastOrder()" class="block mx-auto mb-4 text-[11px] font-bold text-violet-400 border border-violet-500/40 rounded-lg px-3 py-1.5 cursor-pointer">استعادة آخر طلب</button>' : '');
        } else {
            cartLineGroups = buildCartLineGroups();
            container.innerHTML = cartLineGroups.map((g, gi) => {
                const item = g.item;
                if (g.smm) {
                    return `
                <div class="bg-slate-950 border border-slate-700 rounded-xl p-2.5 flex justify-between items-center gap-2">
                    <div class="flex-1 min-w-0">
                        <h3 class="text-xs font-bold text-white truncate">${escapeHtml(item.name)}</h3>
                        <div class="text-[10px] text-sky-400 truncate">${escapeHtml(item.details || '')}</div>
                    </div>
                    <div class="text-left shrink-0">
                        <div class="text-xs font-black text-violet-400 font-mono">${Number(item.price).toLocaleString()} جنيه</div>
                        <button onclick="removeFromCart(${item.cartId})" class="text-[10px] text-red-400 hover:text-red-300 cursor-pointer">حذف</button>
                    </div>
                </div>`;
                }
                const qty = g.indexes.length;
                const lineTotal = Number(item.price) * qty;
                return `
                <div class="bg-slate-950 border border-slate-700 rounded-xl p-2.5 flex justify-between items-center gap-2">
                    <div class="flex-1 min-w-0">
                        <h3 class="text-xs font-bold text-white truncate">${escapeHtml(item.name)}</h3>
                        <div class="text-[10px] text-sky-400 truncate">${escapeHtml(item.details || '')}</div>
                        <div class="flex items-center gap-1.5 mt-1.5" dir="ltr">
                            <button type="button" onclick="changeCartQty(${gi}, -1)" aria-label="إنقاص الكمية" class="w-6 h-6 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white text-sm font-bold leading-none cursor-pointer">−</button>
                            <span class="text-xs font-bold text-white min-w-6 text-center">${qty}</span>
                            <button type="button" onclick="changeCartQty(${gi}, 1)" aria-label="زيادة الكمية" class="w-6 h-6 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white text-sm font-bold leading-none cursor-pointer">+</button>
                        </div>
                    </div>
                    <div class="text-left shrink-0">
                        <div class="text-xs font-black text-violet-400 font-mono">${lineTotal.toLocaleString()} جنيه</div>
                        <button onclick="removeCartLine(${gi})" class="text-[10px] text-red-400 hover:text-red-300 cursor-pointer">حذف</button>
                    </div>
                </div>`;
            }).join('');
        }
    }
    calculateCartTotal();
}

async function applyCartCoupon() {
    const inp = document.getElementById('cartCouponInput');
    if (!inp) return;
    const code = inp.value.trim().toUpperCase();
    if (!code) return showToast('أدخل كود الخصم أولاً', 'error');
    let discount = null;
    try {
        const c = await __sbClient();
        // إجمالي السلة بيتبعت مع النداء: كوبون له حد أدنى للطلب
        // بيترفض من الدالة لو الإجمالي ما وصلش أو أقل من الحد.
        const subtotal = cart.reduce((sum, item) => sum + Number(item.price), 0);
        const res = await c.rpc('validate_coupon', { p_code: code, p_subtotal: subtotal });
        if (!res.error && res.data != null) discount = Number(res.data);
    } catch (e) { discount = null; }
    if (discount == null || isNaN(discount) || discount <= 0) return showToast('كود غير صالح', 'error');
    appliedCoupon = { code: code, discount: discount };
    const statusEl = document.getElementById('cartCouponStatus');
    if (statusEl) {
        statusEl.classList.remove('hidden');
        statusEl.className = 'text-[10px] font-bold text-emerald-400';
        statusEl.innerText = `✅ تم تطبيق خصم ${(discount * 100)}% بنجاح`;
    }
    calculateCartTotal();
}

// إعادة التحقق من الكوبون المطبّق بعد أي تعديل على السلة (إصلاح
// مراجعة W1 #5): الكوبون اتحقق منه وقت التطبيق بإجمالي السلة وقتها،
// وتعديل السلة بعد كده (حذف عنصر/سطر، تغيير كمية، استعادة طلب قديم)
// كان بيخلّي النسبة تتطبق على أي إجمالي جديد من غير ما الحد الأدنى
// أو الصلاحية يتراجعوا. أي فشل في إعادة التحقق — بما فيه فشل النداء
// نفسه — بيلغي الكوبون (فشل مغلق، زي وقت التطبيق وزي دالة التحقق
// في القاعدة)، والسيرفر كمان بيراجع الحد الأدنى وقت إنشاء الطلب.
var __couponRevalidating = false;
async function revalidateAppliedCoupon() {
    if (!appliedCoupon || __couponRevalidating) return;
    __couponRevalidating = true;
    try {
        var code = appliedCoupon.code;
        var subtotal = cart.reduce((sum, item) => sum + Number(item.price), 0);
        var discount = null;
        if (subtotal > 0) {
            try {
                var c = await __sbClient();
                var res = await c.rpc('validate_coupon', { p_code: code, p_subtotal: subtotal });
                if (!res.error && res.data != null) discount = Number(res.data);
            } catch (e) { discount = null; }
        }
        if (!appliedCoupon || appliedCoupon.code !== code) return;
        if (discount == null || isNaN(discount) || discount <= 0) {
            appliedCoupon = null;
            var statusEl = document.getElementById('cartCouponStatus');
            if (statusEl) statusEl.classList.add('hidden');
            showToast('تم إلغاء كود الخصم — لم يعد صالحًا لإجمالي السلة الحالي', 'error');
        } else {
            appliedCoupon.discount = discount;
        }
        calculateCartTotal();
    } finally {
        __couponRevalidating = false;
    }
}

function calculateCartTotal() {
    let subtotal = cart.reduce((sum, item) => sum + Number(item.price), 0);
    const subEl = document.getElementById('cartSubtotal');
    if (subEl) subEl.innerText = subtotal.toLocaleString() + ' جنيه';
    
    const discRow = document.getElementById('cartDiscountRow');
    const discAmtEl = document.getElementById('cartDiscountAmount');
    const totEl = document.getElementById('cartTotal');

    if (appliedCoupon && subtotal > 0) {
        let discountAmt = subtotal * appliedCoupon.discount;
        if (discRow) discRow.classList.remove('hidden');
        if (discAmtEl) discAmtEl.innerText = '-' + discountAmt.toLocaleString() + ' جنيه';
        if (totEl) totEl.innerText = (subtotal - discountAmt).toLocaleString() + ' جنيه';
    } else {
        if (discRow) discRow.classList.add('hidden');
        if (totEl) totEl.innerText = subtotal.toLocaleString() + ' جنيه';
    }
}

function updateCardPriceDisplay(prefix, itemId) {
    const selectEl = document.getElementById(`${prefix}_pkg_${itemId}`);
    const priceDisplayEl = document.getElementById(`${prefix}_price_${itemId}`);
    if (!selectEl || !priceDisplayEl) return;

    const selectedOption = selectEl.options[selectEl.selectedIndex];
    const basePrice = parseFloat(selectedOption.getAttribute('data-price')) || 0;
    const finalPrice = calculateAutoPrice(basePrice);
    
    priceDisplayEl.innerText = finalPrice.toLocaleString() + ' جنيه';
}

function renderCoinsAndStars() {
    if (typeof tiktokCoinsList !== 'undefined') {
        const ttContainer = document.getElementById('tiktokCoinsGrid');
        if (ttContainer) {
            const ttBanner = tiktokCoinsList.banner || "images (6).jpeg";
            const ttAnim = tiktokCoinsList.bannerAnim || "";
            const ttPkgs = tiktokCoinsList.packages || tiktokCoinsList;
            const defaultFinalPrice = calculateAutoPrice(ttPkgs[0].price);
            ttContainer.innerHTML = `
                <div class="sky-card border rounded-2xl overflow-hidden flex flex-col justify-between shadow-lg">
                    <div class="h-28 sm:h-32 relative overflow-hidden bg-[#0a1230]" onclick="var i=this.querySelector('img[data-anim]'); if(i) playCardAnim(i);">
                        <img src="${ttBanner}"${ttAnim ? ` data-anim="${ttAnim}"` : ''} alt="" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover object-center">${ttAnim ? '<span class="migo-anim-badge" style="position:absolute;inset-inline-end:8px;bottom:8px;z-index:30;width:30px;height:30px;border-radius:9999px;background:rgba(5, 10, 31,.72);border:1px solid #7c3aed;color:#22d3ee;display:flex;align-items:center;justify-content:center;font-size:12px;line-height:1;pointer-events:none;backdrop-filter:blur(4px)">▶</span>' : ''}
                        <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent p-3 flex flex-col justify-between">
                            <div class="flex justify-between items-start">
                                <span class="text-xs font-bold text-pink-400 bg-pink-500/20 px-2.5 py-0.5 rounded-full border border-pink-500/40 backdrop-blur-md">عملات تيك توك</span>
                            </div>
                        </div>
                    </div>
                    <div class="p-3 space-y-3 flex-1 bg-slate-900/60 flex flex-col justify-between">
                        <div>
                            <div class="flex justify-between items-center mb-1.5">
                                <label class="text-[11px] font-bold text-gray-300">اختر الباقة:</label>
                                <span id="tt_price_display" class="text-xs font-extrabold text-violet-400 font-mono">${defaultFinalPrice.toLocaleString()} جنيه</span>
                            </div>
                            <div class="coin-picker" id="tt_package_select" data-selected="0">
                                <button type="button" class="coin-picker-btn" onclick="toggleCoinPicker('tt')" aria-haspopup="listbox"><span id="tt_picker_label">${ttPkgs[0].coins.toLocaleString()} عملة (${defaultFinalPrice.toLocaleString()} جنيه)</span><span class="coin-picker-caret">▾</span></button>
                                <div class="coin-picker-list hidden" role="listbox">
                                    ${ttPkgs.map((c, idx) => `<button type="button" role="option" class="coin-picker-opt${idx === 0 ? ' is-active' : ''}" data-idx="${idx}" data-price="${c.price}" onclick="selectCoinPkg('tt', ${idx})"><span>${c.coins.toLocaleString()} عملة</span><span class="coin-picker-price">${calculateAutoPrice(c.price).toLocaleString()} جنيه</span></button>`).join('')}
                                </div>
                            </div>
                        </div>
                        <div class="flex gap-2 pt-2 border-t border-slate-800/80">
                            <button onclick="handleCoinAction('tiktok', true)" class="flex-1 bg-violet-500 hover:bg-violet-400 text-slate-950 font-bold text-xs py-2 rounded-xl cursor-pointer shadow">اشحن الآن ⚡</button>
                            <button onclick="handleCoinAction('tiktok', false)" class="sky-btn font-bold text-xs px-4 py-2 rounded-xl cursor-pointer shadow">أضف للسلة 🛒</button>
                        </div>
                    </div>
                </div>
            `;
        }
    }
    if (typeof telegramStarsList !== 'undefined') {
        const tgContainer = document.getElementById('telegramStarsGrid');
        if (tgContainer) {
            const tgBanner = telegramStarsList.banner || "telegram.jpeg";
            const tgAnim = telegramStarsList.bannerAnim || "";
            const tgPkgs = telegramStarsList.packages || telegramStarsList;
            const defaultFinalPrice = calculateAutoPrice(tgPkgs[0].price);
            tgContainer.innerHTML = `
                <div class="sky-card border rounded-2xl overflow-hidden flex flex-col justify-between shadow-lg">
                    <div class="h-28 sm:h-32 relative overflow-hidden bg-[#0a1230]" onclick="var i=this.querySelector('img[data-anim]'); if(i) playCardAnim(i);">
                        <img src="${tgBanner}"${tgAnim ? ` data-anim="${tgAnim}"` : ''} alt="" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover object-center">${tgAnim ? '<span class="migo-anim-badge" style="position:absolute;inset-inline-end:8px;bottom:8px;z-index:30;width:30px;height:30px;border-radius:9999px;background:rgba(5, 10, 31,.72);border:1px solid #7c3aed;color:#22d3ee;display:flex;align-items:center;justify-content:center;font-size:12px;line-height:1;pointer-events:none;backdrop-filter:blur(4px)">▶</span>' : ''}
                        <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent p-3 flex flex-col justify-between">
                            <div class="flex justify-between items-start">
                                <span class="text-xs font-bold text-sky-400 bg-sky-500/20 px-2.5 py-0.5 rounded-full border border-sky-500/40 backdrop-blur-md">نجوم تليجرام</span>
                            </div>
                        </div>
                    </div>
                    <div class="p-3 space-y-3 flex-1 bg-slate-900/60 flex flex-col justify-between">
                        <div>
                            <div class="flex justify-between items-center mb-1.5">
                                <label class="text-[11px] font-bold text-gray-300">اختر الباقة:</label>
                                <span id="tg_price_display" class="text-xs font-extrabold text-violet-400 font-mono">${defaultFinalPrice.toLocaleString()} جنيه</span>
                            </div>
                            <div class="coin-picker" id="tg_package_select" data-selected="0">
                                <button type="button" class="coin-picker-btn" onclick="toggleCoinPicker('tg')" aria-haspopup="listbox"><span id="tg_picker_label">${tgPkgs[0].stars.toLocaleString()} نجمة (${defaultFinalPrice.toLocaleString()} جنيه)</span><span class="coin-picker-caret">▾</span></button>
                                <div class="coin-picker-list hidden" role="listbox">
                                    ${tgPkgs.map((s, idx) => `<button type="button" role="option" class="coin-picker-opt${idx === 0 ? ' is-active' : ''}" data-idx="${idx}" data-price="${s.price}" onclick="selectCoinPkg('tg', ${idx})"><span>${s.stars.toLocaleString()} نجمة</span><span class="coin-picker-price">${calculateAutoPrice(s.price).toLocaleString()} جنيه</span></button>`).join('')}
                                </div>
                            </div>
                        </div>
                        <div class="flex gap-2 pt-2 border-t border-slate-800/80">
                            <button onclick="handleCoinAction('telegram', true)" class="flex-1 bg-violet-500 hover:bg-violet-400 text-slate-950 font-bold text-xs py-2 rounded-xl cursor-pointer shadow">اشحن الآن ⚡</button>
                            <button onclick="handleCoinAction('telegram', false)" class="sky-btn font-bold text-xs px-4 py-2 rounded-xl cursor-pointer shadow">أضف للسلة 🛒</button>
                        </div>
                    </div>
                </div>
            `;
        }
    }
}

function updateCoinPrice(type) {
    const root = document.getElementById(type === 'tt' ? 'tt_package_select' : 'tg_package_select');
    const disp = document.getElementById(type === 'tt' ? 'tt_price_display' : 'tg_price_display');
    if (!root || !disp) return;
    const idx = parseInt(root.getAttribute('data-selected') || '0', 10);
    const opt = root.querySelector('.coin-picker-opt[data-idx="' + idx + '"]');
    const basePrice = opt ? parseFloat(opt.getAttribute('data-price')) : 0;
    const finalPrice = calculateAutoPrice(basePrice);
    disp.innerText = finalPrice.toLocaleString() + ' جنيه';
    const label = document.getElementById(type === 'tt' ? 'tt_picker_label' : 'tg_picker_label');
    if (label && opt && opt.querySelector('span')) {
        label.innerText = opt.querySelector('span').textContent + ' (' + finalPrice.toLocaleString() + ' جنيه)';
    }
}

function closeAllCoinPickers() {
    document.querySelectorAll('.coin-picker-list').forEach(function (l) { l.classList.add('hidden'); });
}

function toggleCoinPicker(type) {
    const root = document.getElementById(type === 'tt' ? 'tt_package_select' : 'tg_package_select');
    if (!root) return;
    const list = root.querySelector('.coin-picker-list');
    if (!list) return;
    const wasHidden = list.classList.contains('hidden');
    closeAllCoinPickers();
    if (wasHidden) list.classList.remove('hidden');
}

function selectCoinPkg(type, idx) {
    const root = document.getElementById(type === 'tt' ? 'tt_package_select' : 'tg_package_select');
    if (!root) return;
    root.setAttribute('data-selected', String(idx));
    root.querySelectorAll('.coin-picker-opt').forEach(function (o) { o.classList.remove('is-active'); });
    const opt = root.querySelector('.coin-picker-opt[data-idx="' + idx + '"]');
    if (opt) opt.classList.add('is-active');
    updateCoinPrice(type);
    closeAllCoinPickers();
}

function handleCoinAction(type, isExpress) {
    const selId = type === 'tiktok' ? 'tt_package_select' : 'tg_package_select';
    const sel = document.getElementById(selId);
    if (!sel) return;
    const idx = parseInt(sel.getAttribute('data-selected') || '0', 10);
    const rawList = type === 'tiktok' ? tiktokCoinsList : telegramStarsList;
    const list = rawList.packages || rawList;
    const pkg = list[idx];
    const name = type === 'tiktok' ? 'تيك توك كوينز' : 'نجوم تليجرام';
    const label = type === 'tiktok' ? `${pkg.coins} عملة` : `${pkg.stars} نجمة`;
    const finalPrice = calculateAutoPrice(pkg.price);

    openPlayerIdModal(name, label, finalPrice, isExpress, type);
}

// ===== Animated card banners: a light static poster loads first; the animation file loads only when the visitor taps the banner =====
function playCardAnim(img) {
    if (!img) return;
    var animUrl = img.getAttribute('data-anim');
    if (!animUrl) return;
    img.removeAttribute('data-anim');
    img.src = animUrl;
    var holder = img.parentElement;
    if (holder) {
        var badge = holder.querySelector('.migo-anim-badge');
        if (badge) badge.remove();
    }
}

function renderGames() {
    const gamesList = (typeof gamesData !== 'undefined') ? gamesData : [];
    const container = document.getElementById('gamesCardsContainer');
    if (!container || !gamesList.length) return;

    container.innerHTML = gamesList.map(g => {
        const pkgs = g.packages || [];
        const bannerUrl = g.banner || "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80";
        const animUrl = g.bannerAnim || "";
        const badgeText = g.badge || "شحن فوري ⚡";
        const defaultPrice = pkgs.length ? calculateAutoPrice(pkgs[0].price) : 0;

        return `
            <div class="sky-card border rounded-2xl overflow-hidden flex flex-col justify-between shadow-lg">
                <div class="h-28 sm:h-32 relative overflow-hidden bg-[#0a1230]" onclick="var i=this.querySelector('img[data-anim]'); if(i) playCardAnim(i);"><img src="${bannerUrl}"${animUrl ? ` data-anim="${animUrl}"` : ''} alt="" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover object-center">${animUrl ? '<span class="migo-anim-badge" style="position:absolute;inset-inline-end:8px;bottom:8px;z-index:30;width:30px;height:30px;border-radius:9999px;background:rgba(5, 10, 31,.72);border:1px solid #7c3aed;color:#22d3ee;display:flex;align-items:center;justify-content:center;font-size:12px;line-height:1;pointer-events:none;backdrop-filter:blur(4px)">▶</span>' : ''}
                    <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent p-3 flex flex-col justify-between">
                        <div class="flex justify-between items-start">
                            <span class="text-[9px] font-bold text-emerald-300 bg-emerald-500/20 px-2.5 py-0.5 rounded-full border border-emerald-500/40 backdrop-blur-md">
                                ${badgeText}
                            </span>
                        </div>
                        <h3 class="font-extrabold text-sm sm:text-base text-white drop-shadow-md">${g.name}</h3>
                    </div>
                </div>

                <div class="p-3 space-y-3 flex-1 bg-slate-900/60 flex flex-col justify-between">
                    <div>
                        <div class="flex justify-between items-center mb-1.5">
                            <label class="text-[11px] font-bold text-gray-300" for="game_pkg_${g.id}">اختر الباقة:</label>
                            <span id="game_price_${g.id}" class="text-xs font-extrabold text-violet-400 font-mono">${defaultPrice.toLocaleString()} جنيه</span>
                        </div>
                        <select id="game_pkg_${g.id}" onchange="updateCardPriceDisplay('game', '${g.id}')" class="w-full bg-slate-950 border border-slate-700 rounded-xl p-2 text-xs text-emerald-300 font-bold outline-none">
                            ${pkgs.map((pkg, idx) => `<option value="${idx}" data-price="${pkg.price}">${pkgOptionLabel(pkg)}</option>`).join('')}
                        </select>
                    </div>

                    <div class="flex gap-2 pt-2 border-t border-slate-800">
                        <button onclick="handleGameAction('${g.id}', true)" class="flex-1 bg-violet-500 hover:bg-violet-400 text-slate-950 font-bold text-xs py-2 rounded-xl cursor-pointer shadow">اشحن الآن ⚡</button>
                        <button onclick="handleGameAction('${g.id}', false)" class="sky-btn font-bold text-xs px-3 py-2 rounded-xl cursor-pointer shadow">أضف للسلة 🛒</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function handleGameAction(gameId, isExpress) {
    const game = gamesData.find(g => g.id === gameId);
    if (!game) return;
    const selectEl = document.getElementById(`game_pkg_${gameId}`);
    const idx = selectEl ? parseInt(selectEl.value, 10) : 0;
    const pkg = game.packages[idx] || game.packages[0];
    const finalPrice = calculateAutoPrice(pkg.price);

    openPlayerIdModal(game.name, pkg.name, finalPrice, isExpress, game.id);
}

function renderLiveApps() {
    const liveList = (typeof liveCoinsData !== 'undefined') ? liveCoinsData : [];
    const container = document.getElementById('liveAppsContainer');
    if (!container || !liveList.length) return;

    container.innerHTML = liveList.map(app => {
        const pkgs = app.packages || [];
        const bannerUrl = app.banner || "https://images.unsplash.com/photo-1516251193007-45ef944ab0c6?auto=format&fit=crop&w=1200&q=80";
        const animUrl = app.bannerAnim || "";
        const badgeText = app.badge || "بث مباشر 🔴";
        const defaultPrice = pkgs.length ? calculateAutoPrice(pkgs[0].price) : 0;

        return `
            <div class="sky-card border rounded-2xl overflow-hidden flex flex-col justify-between shadow-lg">
                <div class="h-28 sm:h-32 relative overflow-hidden bg-[#0a1230]" onclick="var i=this.querySelector('img[data-anim]'); if(i) playCardAnim(i);"><img src="${bannerUrl}"${animUrl ? ` data-anim="${animUrl}"` : ''} alt="" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover object-center">${animUrl ? '<span class="migo-anim-badge" style="position:absolute;inset-inline-end:8px;bottom:8px;z-index:30;width:30px;height:30px;border-radius:9999px;background:rgba(5, 10, 31,.72);border:1px solid #7c3aed;color:#22d3ee;display:flex;align-items:center;justify-content:center;font-size:12px;line-height:1;pointer-events:none;backdrop-filter:blur(4px)">▶</span>' : ''}
                    <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent p-3 flex flex-col justify-between">
                        <div>
                            <span class="text-[9px] font-bold text-violet-300 bg-violet-500/20 px-2.5 py-0.5 rounded-full border border-violet-500/40 backdrop-blur-md">
                                ${badgeText}
                            </span>
                        </div>
                        <h3 class="font-extrabold text-sm sm:text-base text-white drop-shadow-md">${app.name}</h3>
                    </div>
                </div>
                <div class="p-3 space-y-3 flex-1 bg-slate-900/60 flex flex-col justify-between">
                    <div>
                        <div class="flex justify-between items-center mb-1.5">
                            <label class="text-[11px] font-bold text-gray-300" for="live_pkg_${app.id}">اختر الباقة:</label>
                            <span id="live_price_${app.id}" class="text-xs font-extrabold text-violet-400 font-mono">${defaultPrice.toLocaleString()} جنيه</span>
                        </div>
                        <select id="live_pkg_${app.id}" onchange="updateCardPriceDisplay('live', '${app.id}')" class="w-full bg-slate-950 border border-slate-700 rounded-xl p-2 text-xs text-violet-300 font-bold outline-none">
                            ${pkgs.map((pkg, idx) => `<option value="${idx}" data-price="${pkg.price}">${pkgOptionLabel(pkg)}</option>`).join('')}
                        </select>
                    </div>
                    <div class="flex gap-2 pt-2 border-t border-slate-800">
                        <button onclick="handleLiveAction('${app.id}', true)" class="flex-1 bg-violet-500 hover:bg-violet-400 text-slate-950 font-bold text-xs py-2 rounded-xl cursor-pointer shadow">اشحن الآن ⚡</button>
                        <button onclick="handleLiveAction('${app.id}', false)" class="sky-btn font-bold text-xs px-3 py-2 rounded-xl cursor-pointer shadow">أضف للسلة 🛒</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function handleLiveAction(appId, isExpress) {
    const app = liveCoinsData.find(a => a.id === appId);
    if (!app) return;
    const selectEl = document.getElementById(`live_pkg_${appId}`);
    const idx = selectEl ? parseInt(selectEl.value, 10) : 0;
    const pkg = app.packages[idx] || app.packages[0];
    const finalPrice = calculateAutoPrice(pkg.price);

    openPlayerIdModal(app.name, pkg.name, finalPrice, isExpress, app.id);
}

function renderVccCards() {
    const list = (typeof vccData !== 'undefined') ? vccData : [];
    const container = document.getElementById('vccCardsContainer');
    if (!container || !list.length) return;

    container.innerHTML = list.map(v => {
        const pkgs = v.packages || [{ name: v.name, price: v.priceEgp }];
        const defaultPrice = calculateAutoPrice(pkgs[0].price);
        const bannerUrl = v.banner || "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80";
        const animUrl = v.bannerAnim || "";

        return `
            <div class="sky-card border rounded-2xl overflow-hidden flex flex-col justify-between shadow-lg">
                <div class="h-28 relative overflow-hidden bg-[#0a1230]" onclick="var i=this.querySelector('img[data-anim]'); if(i) playCardAnim(i);"><img src="${bannerUrl}"${animUrl ? ` data-anim="${animUrl}"` : ''} alt="" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover object-center">${animUrl ? '<span class="migo-anim-badge" style="position:absolute;inset-inline-end:8px;bottom:8px;z-index:30;width:30px;height:30px;border-radius:9999px;background:rgba(5, 10, 31,.72);border:1px solid #7c3aed;color:#22d3ee;display:flex;align-items:center;justify-content:center;font-size:12px;line-height:1;pointer-events:none;backdrop-filter:blur(4px)">▶</span>' : ''}
                    <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent p-3 flex flex-col justify-between">
                        <span class="text-[9px] bg-violet-500/20 text-violet-300 border border-violet-500/40 px-2.5 py-0.5 rounded-full font-bold w-fit">
                            ${v.badge || 'فيزا دولية'}
                        </span>
                        <h3 class="font-bold text-sm text-white">${v.name}</h3>
                    </div>
                </div>
                <div class="p-3 bg-slate-900/60 flex-1 flex flex-col justify-between">
                    <p class="text-[10px] text-gray-400 mb-2">${v.description || 'تقبل الدفع بالمواقع العالمية والإعلانات بدون قيود.'}</p>
                    
                    <div>
                        <div class="flex justify-between items-center mb-1">
                            <label class="text-[10px] font-bold text-gray-300" for="vcc_pkg_${v.id}">اختر باقتك:</label>
                            <span id="vcc_price_${v.id}" class="text-xs font-black text-violet-400 font-mono">${defaultPrice.toLocaleString()} جنيه</span>
                        </div>
                        <select id="vcc_pkg_${v.id}" onchange="updateCardPriceDisplay('vcc', '${v.id}')" class="w-full bg-slate-950 border border-slate-700 rounded-lg p-1.5 text-[10px] text-violet-300 font-bold outline-none mb-2">
                            ${pkgs.map((pkg, idx) => `<option value="${idx}" data-price="${pkg.price}"${pkg.oos ? ' disabled' : ''}>${pkgOptionLabel(pkg)}</option>`).join('')}
                        </select>
                    </div>

                    <div class="pt-2 border-t border-slate-800 flex items-center justify-between">
                        <button onclick="handleVccAction('${v.id}', true)" class="flex-1 bg-violet-500 hover:bg-violet-400 text-slate-950 font-bold text-xs py-2 rounded-xl cursor-pointer shadow mr-1">اطلب البطاقة 💳</button>
                        <button onclick="handleVccAction('${v.id}', false)" class="sky-btn font-bold text-xs px-3 py-2 rounded-xl cursor-pointer shadow">أضف للسلة 🛒</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function handleVccAction(vccId, isExpress) {
    const list = (typeof vccData !== 'undefined') ? vccData : [];
    const vcc = list.find(x => x.id === vccId);
    if (!vcc) return;

    const selectEl = document.getElementById(`vcc_pkg_${vccId}`);
    const pkgs = vcc.packages || [{ name: vcc.name, price: vcc.priceEgp }];
    const idx = selectEl ? parseInt(selectEl.value, 10) : 0;
    const selectedPkg = pkgs[idx] || pkgs[0];
    const finalPrice = calculateAutoPrice(selectedPkg.price);

    selectedVccItem = {
        id: vcc.id + '_' + Date.now(),
        name: `${vcc.name} - ${selectedPkg.name}`,
        type: 'vcc',
        price: finalPrice,
        details: `الباقة المختارة: ${selectedPkg.name}`
    };

    openVccModalCustom(vccId);
}

function openVccModalCustom(vccId) {
    const list = (typeof vccData !== 'undefined') ? vccData : [];
    const vcc = list.find(x => x.id === vccId);
    if (!vcc) return;

    const selectEl = document.getElementById(`vcc_pkg_${vccId}`);
    const pkgs = vcc.packages || [{ name: vcc.name, price: vcc.priceEgp }];
    const idx = selectEl ? parseInt(selectEl.value, 10) : 0;
    const selectedPkg = pkgs[idx] || pkgs[0];
    const finalPrice = calculateAutoPrice(selectedPkg.price);

    const t = document.getElementById('vccModalTitle');
    const p = document.getElementById('vccModalPrice');
    if (t) t.innerText = `${vcc.name} (${selectedPkg.name})`;
    if (p) p.innerText = `السعر الإجمالي: ${finalPrice.toLocaleString()} جنيه`;

    selectedVccItem = {
        id: vcc.id + '_' + Date.now(),
        name: `${vcc.name} - ${selectedPkg.name}`,
        type: 'vcc',
        price: finalPrice
    };

    const em = document.getElementById('vccEmailInput');
    const pu = document.getElementById('vccPurposeInput');
    if (em) em.value = '';
    if (pu) pu.value = '';
    const m = document.getElementById('vccModal');
    if (m) { m.classList.remove('hidden'); m.classList.add('flex'); }
}

function closeVccModal() {
    const m = document.getElementById('vccModal');
    if (m) { m.classList.add('hidden'); m.classList.remove('flex'); }
    selectedVccItem = null;
}

function submitVccModal(isExpress) {
    const em = document.getElementById('vccEmailInput');
    const pu = document.getElementById('vccPurposeInput');
    const email = em ? em.value.trim() : '';
    const purpose = pu ? pu.value.trim() : '';
    if (!email) return showToast('أدخل البريد الإلكتروني لاستلام بيانات البطاقة', 'error');
    if (!selectedVccItem) return showToast('حدث خطأ، اختر البطاقة مرة أخرى', 'error');

    selectedVccItem.details = `البريد: ${email} ${purpose ? '| ملاحظات: ' + purpose : ''}`;
    
    const itemToProcess = { ...selectedVccItem };
    closeVccModal();

    if (isExpress) {
        expressCheckout(itemToProcess);
    } else {
        addToCart(itemToProcess);
    }
}

function renderProductivity() {
    const subList = (typeof subscriptionsData !== 'undefined') 
        ? subscriptionsData.filter(s => (s.category === 'design' || s.category === 'productivity') && !(s.packages && s.packages.length && s.packages.every(p => p.oos)))
        : [];
    const container = document.getElementById('productivityContainer');
    if (!container || !subList.length) return;

    container.innerHTML = subList.map(p => {
        const pkgs = p.packages || [{ name: p.name, price: 0 }];
        const defaultPrice = calculateAutoPrice(pkgs[0].price);
        const bannerUrl = p.banner || "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80";
        const animUrl = p.bannerAnim || "";

        return `
            <div class="sky-card border rounded-2xl overflow-hidden flex flex-col justify-between shadow-lg">
                <div class="h-24 relative overflow-hidden bg-[#0a1230]" onclick="var i=this.querySelector('img[data-anim]'); if(i) playCardAnim(i);"><img src="${bannerUrl}"${animUrl ? ` data-anim="${animUrl}"` : ''} alt="" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover object-center">${animUrl ? '<span class="migo-anim-badge" style="position:absolute;inset-inline-end:8px;bottom:8px;z-index:30;width:30px;height:30px;border-radius:9999px;background:rgba(5, 10, 31,.72);border:1px solid #7c3aed;color:#22d3ee;display:flex;align-items:center;justify-content:center;font-size:12px;line-height:1;pointer-events:none;backdrop-filter:blur(4px)">▶</span>' : ''}
                    <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent p-2.5 flex flex-col justify-between">
                        <span class="text-[9px] bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 px-2 py-0.5 rounded-full font-bold w-fit">
                            ${p.badge || 'إنتاجية'}
                        </span>
                        <h3 class="font-bold text-xs sm:text-sm text-white">${p.name}</h3>
                    </div>
                </div>
                <div class="p-3 bg-slate-900/60 flex-1 flex flex-col justify-between">
                    <p class="text-[10px] text-gray-400 mb-2">${p.description || ''}</p>
                    
                    <div>
                        <div class="flex justify-between items-center mb-1">
                            <label class="text-[10px] font-bold text-gray-300" for="prod_pkg_${p.id}">الباقة:</label>
                            <span id="prod_price_${p.id}" class="text-xs font-black text-violet-400 font-mono">${defaultPrice.toLocaleString()} جنيه</span>
                        </div>
                        <select id="prod_pkg_${p.id}" onchange="updateCardPriceDisplay('prod', '${p.id}')" class="w-full bg-slate-950 border border-slate-700 rounded-lg p-1.5 text-[10px] text-cyan-300 font-bold outline-none mb-2">
                            ${pkgs.map((pkg, idx) => `<option value="${idx}" data-price="${pkg.price}"${pkg.oos ? ' disabled' : ''}>${pkgOptionLabel(pkg)}</option>`).join('')}
                        </select>
                    </div>

                    <div class="pt-2 border-t border-slate-800 flex gap-2">
                        <button onclick="handleSubscriptionAction('${p.id}', true)" class="flex-1 bg-violet-500 hover:bg-violet-400 text-slate-950 font-bold text-[10px] py-1.5 rounded-lg cursor-pointer">اشترِ الآن ⚡</button>
                        <button onclick="handleSubscriptionAction('${p.id}', false)" class="sky-btn font-bold text-[10px] px-3 py-1.5 rounded-lg cursor-pointer">أضف للسلة 🛒</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function renderEntertainment() {
    const subList = (typeof subscriptionsData !== 'undefined') 
        ? subscriptionsData.filter(s => s.category === 'entertainment' && !(s.packages && s.packages.length && s.packages.every(p => p.oos)))
        : [];
    const container = document.getElementById('entertainmentCardsContainer');
    if (!container || !subList.length) return;

    container.innerHTML = subList.map(e => {
        const pkgs = e.packages || [{ name: e.name, price: 0 }];
        const defaultPrice = calculateAutoPrice(pkgs[0].price);
        const bannerUrl = e.banner || "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?auto=format&fit=crop&w=1200&q=80";
        const animUrl = e.bannerAnim || "";

        return `
            <div class="sky-card border rounded-2xl overflow-hidden flex flex-col justify-between shadow-lg">
                <div class="h-24 relative overflow-hidden bg-[#0a1230]" onclick="var i=this.querySelector('img[data-anim]'); if(i) playCardAnim(i);"><img src="${bannerUrl}"${animUrl ? ` data-anim="${animUrl}"` : ''} alt="" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover object-center">${animUrl ? '<span class="migo-anim-badge" style="position:absolute;inset-inline-end:8px;bottom:8px;z-index:30;width:30px;height:30px;border-radius:9999px;background:rgba(5, 10, 31,.72);border:1px solid #7c3aed;color:#22d3ee;display:flex;align-items:center;justify-content:center;font-size:12px;line-height:1;pointer-events:none;backdrop-filter:blur(4px)">▶</span>' : ''}
                    <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent p-2.5 flex flex-col justify-between">
                        <span class="text-[9px] bg-purple-500/20 text-purple-300 border border-purple-500/40 px-2 py-0.5 rounded-full font-bold w-fit">
                            ${e.badge || 'ترفيه وبث'}
                        </span>
                        <h3 class="font-bold text-xs sm:text-sm text-white">${e.name}</h3>
                    </div>
                </div>
                <div class="p-3 bg-slate-900/60 flex-1 flex flex-col justify-between">
                    <p class="text-[10px] text-gray-400 mb-2">${e.description || ''}</p>

                    <div>
                        <div class="flex justify-between items-center mb-1">
                            <label class="text-[10px] font-bold text-gray-300" for="ent_pkg_${e.id}">الباقة:</label>
                            <span id="ent_price_${e.id}" class="text-xs font-black text-violet-400 font-mono">${defaultPrice.toLocaleString()} جنيه</span>
                        </div>
                        <select id="ent_pkg_${e.id}" onchange="updateCardPriceDisplay('ent', '${e.id}')" class="w-full bg-slate-950 border border-slate-700 rounded-lg p-1.5 text-[10px] text-purple-300 font-bold outline-none mb-2">
                            ${pkgs.map((pkg, idx) => `<option value="${idx}" data-price="${pkg.price}"${pkg.oos ? ' disabled' : ''}>${pkgOptionLabel(pkg)}</option>`).join('')}
                        </select>
                    </div>

                    <div class="pt-2 border-t border-slate-800 flex gap-2">
                        <button onclick="handleSubscriptionAction('${e.id}', true)" class="flex-1 bg-violet-500 hover:bg-violet-400 text-slate-950 font-bold text-[10px] py-1.5 rounded-lg cursor-pointer">اشترِ الآن ⚡</button>
                        <button onclick="handleSubscriptionAction('${e.id}', false)" class="sky-btn font-bold text-[10px] px-3 py-1.5 rounded-lg cursor-pointer">أضف للسلة 🛒</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function renderAI() {
    let aiList = [];
    if (typeof aiProducts !== 'undefined' && aiProducts.length > 0) {
        aiList = aiProducts.filter(a => !(a.packages && a.packages.length && a.packages.every(p => p.oos)));
    } else if (typeof subscriptionsData !== 'undefined') {
        aiList = subscriptionsData.filter(s => s.category === 'ai');
    }

    const container = document.getElementById('aiCardsContainer');
    if (!container || !aiList.length) return;

    container.innerHTML = aiList.map(a => {
        const pkgs = a.packages || [{ name: a.tag || a.name, price: a.price, duration: a.tag }];
        const defaultPrice = calculateAutoPrice(pkgs[0].price);
        const bannerUrl = a.banner || "images/ai/ai_api_claude.webp";
        const animUrl = a.bannerAnim || "";

        return `
            <div class="sky-card border rounded-2xl overflow-hidden flex flex-col justify-between shadow-lg">
                <div class="h-28 sm:h-32 relative overflow-hidden bg-[#0a1230]" onclick="var i=this.querySelector('img[data-anim]'); if(i) playCardAnim(i);"><img src="${bannerUrl}"${animUrl ? ` data-anim="${animUrl}"` : ''} alt="" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover object-center">${animUrl ? '<span class="migo-anim-badge" style="position:absolute;inset-inline-end:8px;bottom:8px;z-index:30;width:30px;height:30px;border-radius:9999px;background:rgba(5, 10, 31,.72);border:1px solid #7c3aed;color:#22d3ee;display:flex;align-items:center;justify-content:center;font-size:12px;line-height:1;pointer-events:none;backdrop-filter:blur(4px)">▶</span>' : ''}
                    <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent p-3 flex flex-col justify-between">
                        <span class="text-[9px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 px-2.5 py-0.5 rounded-full font-bold w-fit">
                            ${a.badge || a.tag || 'ذكاء اصطناعي'}
                        </span>
                        <h3 class="font-extrabold text-sm sm:text-base text-white drop-shadow-md">${a.name}</h3>
                    </div>
                </div>
                <div class="p-3 bg-slate-900/60 flex-1 flex flex-col justify-between">
                    <p class="text-[10px] text-gray-400 mb-2">${a.description || a.desc || ''}</p>

                    <div>
                        <div class="flex justify-between items-center mb-1.5">
                            <label class="text-[11px] font-bold text-gray-300" for="ai_pkg_${a.id}">اختر الباقة:</label>
                            <span id="ai_price_${a.id}" class="text-xs font-extrabold text-violet-400 font-mono">${defaultPrice.toLocaleString()} جنيه</span>
                        </div>
                        <select id="ai_pkg_${a.id}" onchange="updateCardPriceDisplay('ai', '${a.id}')" class="w-full bg-slate-950 border border-slate-700 rounded-xl p-2 text-xs text-indigo-300 font-bold outline-none mb-2">
                            ${pkgs.map((pkg, idx) => `<option value="${idx}" data-price="${pkg.price}"${pkg.oos ? ' disabled' : ''}>${pkgOptionLabel(pkg)}</option>`).join('')}
                        </select>
                    </div>

                    <div class="pt-2 border-t border-slate-800 flex gap-2">
                        <button onclick="handleAIAction('${a.id}', true)" class="flex-1 bg-violet-500 hover:bg-violet-400 text-slate-950 font-bold text-xs py-2 rounded-xl cursor-pointer shadow">اشترِ الآن ⚡</button>
                        <button onclick="handleAIAction('${a.id}', false)" class="sky-btn font-bold text-xs px-3 py-2 rounded-xl cursor-pointer shadow">أضف للسلة 🛒</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function handleAIAction(itemId, isExpress = false) {
    const prod = (typeof aiProducts !== 'undefined') ? aiProducts.find(p => p.id === itemId) : null;
    if (!prod) return;

    const selectEl = document.getElementById(`ai_pkg_${itemId}`);
    const pkgs = prod.packages || [{ name: prod.tag, price: prod.price, duration: prod.tag }];
    const idx = selectEl ? parseInt(selectEl.value, 10) : 0;
    const selectedPkg = pkgs[idx] || pkgs[0];
    if (selectedPkg.oos) { alert('المنتج ده غير متاح حاليًا — المخزون خلص للأسف.'); return; }
    const finalPrice = calculateAutoPrice(selectedPkg.price);

    // شحن Muse المباشر: كود الدعوة (6 حروف) إلزامي وبيتفحص قبل السلة
    if (prod.id === 'muse_topup') {
        const code = (prompt('اكتب كود دعوة Muse بتاعك (6 حروف/أرقام) عشان نشحن عليه مباشرة:') || '').trim().toUpperCase();
        if (!/^[A-Z0-9]{6}$/.test(code)) { alert('الكود لازم يكون 6 حروف/أرقام بالظبط.'); return; }
        fetch(`${DENO_API_URL}/muse/code-status?code=${encodeURIComponent(code)}`)
            .then(r => r.json()).then(d => {
                if (d && d.can_boost === false) { alert('الكود ده وصل حد الشحن المسموح، كلّمنا قبل الدفع.'); return; }
                const cartItem = { id: `${prod.id}_${Date.now()}`, name: `${prod.name} (${selectedPkg.duration || selectedPkg.name})`, type: 'ai', price: finalPrice, details: `كود دعوة Muse: ${code}` };
                if (isExpress) expressCheckout(cartItem); else addToCart(cartItem);
            }).catch(() => {
                const cartItem = { id: `${prod.id}_${Date.now()}`, name: `${prod.name} (${selectedPkg.duration || selectedPkg.name})`, type: 'ai', price: finalPrice, details: `كود دعوة Muse: ${code}` };
                if (isExpress) expressCheckout(cartItem); else addToCart(cartItem);
            });
        return;
    }

    const cartItem = {
        id: `${prod.id}_${Date.now()}`,
        name: `${prod.name} (${selectedPkg.duration || selectedPkg.name})`,
        type: 'ai',
        price: finalPrice,
        details: prod.description || prod.desc
    };

    if (isExpress) expressCheckout(cartItem);
    else addToCart(cartItem);
}

function handleSubscriptionAction(itemId, isExpress = false, pkgIndex = null) {
    let item = (typeof subscriptionsData !== 'undefined') ? subscriptionsData.find(s => s.id === itemId) : null;
    if (!item) return;

    let selectedPkg = item.packages[0];
    if (pkgIndex !== null && item.packages[pkgIndex]) {
        // Caller named the package explicitly (e.g. global search shows the
        // first package's price, so checkout must use that same package).
        selectedPkg = item.packages[pkgIndex];
    } else {
        const selectEl = document.getElementById(`prod_pkg_${itemId}`) || 
                         document.getElementById(`ent_pkg_${itemId}`);

        if (selectEl) {
            selectedPkg = item.packages[parseInt(selectEl.value, 10)] || item.packages[0];
        }
    }

    if (selectedPkg.oos) { alert('المنتج ده غير متاح حاليًا — المخزون خلص للأسف.'); return; }
    const finalPrice = calculateAutoPrice(selectedPkg.price);

    const cartItem = {
        id: `${item.id}_${Date.now()}`,
        name: `${item.name} (${selectedPkg.duration || selectedPkg.name})`,
        type: item.category || 'sub',
        price: finalPrice,
        details: item.description
    };

    if (isExpress) expressCheckout(cartItem);
    else addToCart(cartItem);
}

// ==============================================================================
// محرك السوشيال ميديا
// ==============================================================================
function renderSMMPlatforms() {
    if (typeof smmPlatforms === 'undefined' || !smmPlatforms.length) return;
    if (!currentSMMPlatform) currentSMMPlatform = smmPlatforms[0];

    const grid = document.getElementById('smmPlatformsGrid');
    if (grid) {
        grid.innerHTML = smmPlatforms.map(p => {
            const iconClass = SMM_ICONS[p.id] || p.icon || "fas fa-share-alt text-sky-400";
            const isActive = currentSMMPlatform && p.id === currentSMMPlatform.id;
            return `
                <button type="button" onclick="selectSMMPlatform('${p.id}')" class="p-2 rounded-xl ${isActive ? 'sky-active-tab' : 'sky-card border'} text-center transition flex flex-col items-center justify-center gap-1 cursor-pointer hover:border-sky-400">
                    <i class="${iconClass} text-base"></i>
                    <span class="text-[10px] font-bold text-white truncate max-w-full">${p.name.split(' ')[0]}</span>
                </button>
            `;
        }).join('');
    }
}

function selectSMMPlatform(pid) {
    if (typeof smmPlatforms === 'undefined' || !smmPlatforms.length) return;
    currentSMMPlatform = smmPlatforms.find(p => p.id === pid) || smmPlatforms[0];
    renderSMMPlatforms();

    const titleEl = document.getElementById('selectedPlatformTitle');
    const iconContainer = document.getElementById('selectedPlatformIconContainer');
    const bannerImg = document.getElementById('selectedPlatformBannerImg');
    const catSelect = document.getElementById('smmCategorySelect');

    if (titleEl) titleEl.innerText = currentSMMPlatform.name;
    
    const iconClass = SMM_ICONS[currentSMMPlatform.id] || currentSMMPlatform.icon || "fas fa-share-alt text-sky-400";
    if (iconContainer) iconContainer.innerHTML = `<i class="${iconClass} text-xl"></i>`;
    
    if (bannerImg && currentSMMPlatform.banner) {
        bannerImg.src = currentSMMPlatform.banner;
        var smmBadge = document.getElementById('smmAnimBadge');
        if (currentSMMPlatform.bannerAnim) {
            bannerImg.setAttribute('data-anim', currentSMMPlatform.bannerAnim);
            var holder = bannerImg.parentElement;
            if (holder && !holder.dataset.animWired) {
                holder.dataset.animWired = '1';
                holder.style.cursor = 'pointer';
                holder.addEventListener('click', function () { playCardAnim(bannerImg); });
            }
            if (!smmBadge && holder) {
                smmBadge = document.createElement('span');
                smmBadge.id = 'smmAnimBadge';
                smmBadge.className = 'migo-anim-badge';
                smmBadge.setAttribute('style', 'position:absolute;inset-inline-end:8px;bottom:8px;z-index:30;width:30px;height:30px;border-radius:9999px;background:rgba(5, 10, 31,.72);border:1px solid #7c3aed;color:#22d3ee;display:flex;align-items:center;justify-content:center;font-size:12px;line-height:1;pointer-events:none;backdrop-filter:blur(4px)');
                smmBadge.textContent = '▶';
                holder.appendChild(smmBadge);
            }
            if (smmBadge) smmBadge.style.display = 'flex';
        } else {
            bannerImg.removeAttribute('data-anim');
            if (smmBadge) smmBadge.style.display = 'none';
        }
    }

    if (catSelect && currentSMMPlatform.services) {
        const categories = [...new Set(currentSMMPlatform.services.map(s => s.category || "عام"))];
        catSelect.innerHTML = categories.map(cat => `<option value="${cat}">${cat}</option>`).join('');
    }
    onSMMCategoryChange();
}

function onSMMCategoryChange() {
    if (!currentSMMPlatform || !currentSMMPlatform.services) return;
    const catEl = document.getElementById('smmCategorySelect');
    const selectedCat = catEl ? catEl.value : null;
    const srvSelect = document.getElementById('smmServiceSelect');

    let availableServices = currentSMMPlatform.services;
    if (selectedCat) {
        availableServices = currentSMMPlatform.services.filter(s => (s.category || "عام") === selectedCat);
    }

    if (srvSelect) {
        srvSelect.innerHTML = availableServices.map(srv => {
            const adjustedSmmPrice = smmUnitPrice(srv.pricePer1k);
            return `<option value="${srv.id}">${String(srv.name||'').length > 48 ? String(srv.name).slice(0,48).replace(/\s+\S*$/,'') + '…' : srv.name} — ${adjustedSmmPrice} جنيه لكل ألف</option>`;
        }).join('');
    }
    onSMMServiceChange();
}

function getCurrentSMMService() {
    if (!currentSMMPlatform || !currentSMMPlatform.services) return null;
    const srvEl = document.getElementById('smmServiceSelect');
    const selectedId = srvEl ? srvEl.value : null;
    if (!selectedId) return currentSMMPlatform.services[0] || null;
    return currentSMMPlatform.services.find(s => s.id === selectedId) || currentSMMPlatform.services[0];
}

function onSMMServiceChange() {
    const srv = getCurrentSMMService();
    if (!srv) return;

    const badgeId = document.getElementById('selectedServiceBadgeId');
    const limits = document.getElementById('smmLimitsNote');
    const meta = document.getElementById('smmServiceMeta');

    const adjustedSmmPrice = smmUnitPrice(srv.pricePer1k);

    if (badgeId) badgeId.innerText = 'ID: #' + srv.id;
    if (limits) limits.innerText = `الحدود: ${srv.min.toLocaleString()} - ${srv.max.toLocaleString()}`;
    if (meta) {
        meta.innerHTML = `
            <span class="bg-violet-500/15 text-violet-400 border border-violet-500/30 px-2.5 py-0.5 rounded-lg font-mono font-bold">لكل 1,000: ${adjustedSmmPrice} جنيه</span>
            <span class="text-gray-400 text-[10px]">${srv.speed || 'بدء فوري وتلقائي ⚡'}</span>
        `;
    }
    calculateSMMCost();
}

function calculateSMMCost() {
    const srv = getCurrentSMMService();
    if (!srv) return 0;
    const qtyInp = document.getElementById('smmQtyInput');
    const qtyRawC = qtyInp ? String(qtyInp.value).trim() : '';
    const qtyParsedC = /^\d+$/.test(qtyRawC) ? parseInt(qtyRawC, 10) : NaN;
    const qty = Math.max(srv.min, Number.isNaN(qtyParsedC) ? srv.min : qtyParsedC);
    
    const adjustedSmmPrice = smmUnitPrice(srv.pricePer1k);
    const totalEGP = Math.round(((qty / 1000) * adjustedSmmPrice) * 100) / 100;
    
    const priceEl = document.getElementById('smmPriceEGP');
    if (priceEl) priceEl.innerText = totalEGP.toFixed(2) + ' جنيه';
    return totalEGP;
}

function addSMMToCart() {
    const linkInp = document.getElementById('smmLinkInput');
    const qtyInp = document.getElementById('smmQtyInput');
    const link = linkInp ? linkInp.value.trim() : '';
    const qtyRaw = qtyInp ? String(qtyInp.value).trim() : '';
    const qty = /^\d+$/.test(qtyRaw) ? parseInt(qtyRaw, 10) : NaN;
    const srv = getCurrentSMMService();
    if (!srv) return;
    if (!link) return showToast('أدخل الرابط أولاً', 'error');
    if (!Number.isInteger(qty) || qty < srv.min || qty > srv.max) return showToast(`الكمية يجب أن تكون بين ${srv.min} و ${srv.max}`, 'error');
    
    addToCart({ 
        id: 'smm_' + srv.id, smmQty: qty, 
        name: `${currentSMMPlatform.name} - ${srv.name}`, 
        type: 'smm', 
        price: calculateSMMCost(), 
        details: `الكمية: ${qty.toLocaleString()} | الرابط: ${link}` 
    });
    if (linkInp) linkInp.value = '';
}

function expressCheckoutSMM() {
    const linkInp = document.getElementById('smmLinkInput');
    const qtyInp = document.getElementById('smmQtyInput');
    const link = linkInp ? linkInp.value.trim() : '';
    const qtyRaw = qtyInp ? String(qtyInp.value).trim() : '';
    const qty = /^\d+$/.test(qtyRaw) ? parseInt(qtyRaw, 10) : NaN;
    const srv = getCurrentSMMService();
    if (!srv) return;
    if (!link) return showToast('أدخل الرابط أولاً', 'error');
    if (!Number.isInteger(qty) || qty < srv.min || qty > srv.max) return showToast(`الكمية يجب أن تكون بين ${srv.min} و ${srv.max}`, 'error');
    
    const cost = calculateSMMCost();
    const item = { 
        id: 'smm_' + srv.id, smmQty: qty, 
        name: `${currentSMMPlatform.name} - ${srv.name}`, 
        type: 'smm', 
        price: cost, 
        details: `الكمية: ${qty.toLocaleString()} | الرابط: ${link}` 
    };
    if (linkInp) linkInp.value = '';
    expressCheckout(item);
}

function populateModalGamesList() {
    const select = document.getElementById('modalSelectGame');
    if (!select) return;
    
    let optionsHtml = '';
    if (typeof gamesData !== 'undefined') {
        optionsHtml += gamesData.map(g => `<option value="${g.id}">${g.name.replace(/\s*\([^)]*\)/g, '')}</option>`).join('');
    }
    if (typeof liveCoinsData !== 'undefined') {
        optionsHtml += liveCoinsData.map(app => `<option value="${app.id}">${app.name.replace(/\s*\([^)]*\)/g, '')}</option>`).join('');
    }
    optionsHtml += `<option value="tiktok">تيك توك كوينز</option><option value="telegram">نجوم تليجرام</option>`;
    select.innerHTML = optionsHtml;
}

// شريحة البطل (بابجي 3850 UC): الاسم والسعر بييجوا من بيانات الألعاب
// نفسها وقت الرسم/الضغط — بعد تطبيق أسعار القاعدة عليها — بدل رقم
// مكتوب يدويًا في الصفحة كان ممكن يختلف عن سعر الكارت والقاعدة
// (إصلاح مراجعة W1 #6). مفيش سعر احتياطي مكتوب: لو الباقة مش موجودة
// في البيانات الزر ما بيفتحش حاجة بدل ما يخترع سعر.
function heroPubgSelection() {
    if (typeof gamesData === 'undefined') return null;
    var game = null;
    for (var i = 0; i < gamesData.length; i++) {
        if (gamesData[i].id === 'pubg') { game = gamesData[i]; break; }
    }
    if (!game || !game.packages) return null;
    var pkg = null;
    for (var j = 0; j < game.packages.length; j++) {
        if (game.packages[j].id === 'pubg_3850') { pkg = game.packages[j]; break; }
    }
    if (!pkg) return null;
    return { game: game, pkg: pkg };
}
function refreshHeroPubgPrice() {
    var el = document.getElementById('heroPubgPrice');
    var sel = heroPubgSelection();
    if (el && sel) el.innerText = Number(sel.pkg.price).toLocaleString() + ' جنيه';
}
function openHeroPubgModal() {
    var sel = heroPubgSelection();
    if (!sel) return;
    openPlayerIdModal(sel.game.name, sel.pkg.name, sel.pkg.price, true, 'pubg');
}

function openPlayerIdModal(targetName, pkgLabel, price, isExpress = false, iconKey = 'pubg') {
    currentModalItem = { name: `${targetName} - ${pkgLabel}`, price: price, targetName: targetName, pkgLabel: pkgLabel, gameKey: iconKey };
    isExpressModal = isExpress;
    
    populateModalGamesList();
    
    const titleEl = document.getElementById('modalTargetTitle');
    const pkgEl = document.getElementById('modalTargetPkg');
    if (titleEl) titleEl.innerText = targetName;
    if (pkgEl) pkgEl.innerText = `الباقة: ${cleanPkgLabel({ name: pkgLabel })} — ${price.toLocaleString('en-US')} جنيه`;
    
    const select = document.getElementById('modalSelectGame');
    if (select) {
        select.value = iconKey;
        select.disabled = true;
    }
    
    const idInp = document.getElementById('modalInputPlayerId');
    const nameInp = document.getElementById('modalInputPlayerName');
    const zoneInp = document.getElementById('modalInputZoneId');
    const zoneGroup = document.getElementById('modalZoneGroup');
    const idLabel = document.getElementById('modalIdLabel');
    
    if (idInp) idInp.value = '';
    if (nameInp) nameInp.value = '';
    if (zoneInp) zoneInp.value = '';
    
    const requiresZone = ['mlbb', 'mobilelegends', 'genshin', 'diablo'];
    if (zoneGroup) {
        if (requiresZone.includes(iconKey.toLowerCase())) zoneGroup.classList.remove('hidden');
        else zoneGroup.classList.add('hidden');
    }

    if (idLabel) {
        if (iconKey === 'tiktok' || iconKey === 'telegram') idLabel.innerText = "اسم المستخدم (Username بدون @)";
        else if (iconKey === 'freefire') idLabel.innerText = "معرّف لاعب فري فاير (Player ID)";
        else idLabel.innerText = "معرف اللاعب أو التطبيق (Player ID)";
    }
    if (idInp) {
        const numericGame = ['freefire','pubg','mlbb','codm','roblox','genshin'].includes(iconKey);
        idInp.inputMode = numericGame ? 'numeric' : 'text';
        idInp.placeholder = iconKey === 'freefire' ? 'اكتب معرّف اللاعب (أرقام فقط)' : 'اكتب الـ ID أو @username';
    }

    const statusBox = document.getElementById('verifyStatusBox');
    if (statusBox) statusBox.classList.add('hidden');

    const btn = document.getElementById('modalSubmitBtn');
    if (btn) {
        if (isExpress) {
            btn.className = "w-full bg-violet-500 hover:bg-violet-400 text-slate-950 font-extrabold py-3 rounded-xl text-xs sm:text-sm cursor-pointer shadow";
            btn.innerHTML = `متابعة الدفع الفوري ⚡ (${price.toLocaleString()} جنيه)`;
        } else {
            btn.className = "w-full sky-btn font-extrabold py-3 rounded-xl text-xs sm:text-sm cursor-pointer shadow";
            btn.innerHTML = `تأكيد وإضافة للسلة 🛒`;
        }
        btn.onclick = submitPlayerIdModal;
    }
    const modal = document.getElementById('playerIdModal');
    if (modal) { modal.classList.remove('hidden'); modal.classList.add('flex'); }
}

function closePlayerIdModal() {
    const modal = document.getElementById('playerIdModal');
    if (modal) { modal.classList.add('hidden'); modal.classList.remove('flex'); }
    currentModalItem = null;
}

function onModalGameSelectChange() {
    const select = document.getElementById('modalSelectGame');
    if (!select) return;
    const selectedKey = select.value;
    const zoneGroup = document.getElementById('modalZoneGroup');
    const idLabel = document.getElementById('modalIdLabel');
    const requiresZone = ['mlbb', 'mobilelegends', 'genshin', 'diablo'];

    if (idLabel) {
        if (selectedKey === 'tiktok' || selectedKey === 'telegram') idLabel.innerText = "اسم المستخدم (Username بدون @)";
        else idLabel.innerText = "معرف اللاعب أو التطبيق (Player ID)";
    }

    if (zoneGroup) {
        if (requiresZone.includes(selectedKey.toLowerCase())) zoneGroup.classList.remove('hidden');
        else zoneGroup.classList.add('hidden');
    }
}

async function verifyPlayerAccount() {
    const uidEl = document.getElementById('modalInputPlayerId');
    const zoneIdEl = document.getElementById('modalInputZoneId');
    const statusBox = document.getElementById('verifyStatusBox');
    const nameInput = document.getElementById('modalInputPlayerName');
    const verifyBtn = document.getElementById('verifyAccountBtn');

    if (!uidEl || !currentModalItem) return;
    const game = currentModalItem.gameKey;
    const uid = uidEl.value.trim().replace(/^@/, '');
    const zoneId = zoneIdEl ? zoneIdEl.value.trim() : '';
    // Race guard: capture which modal session and inputs this request
    // belongs to. If the modal was closed/reopened for another item, or
    // the customer edited the ID/zone while the lookup is in flight, the
    // late result must be discarded instead of written into the new
    // modal (a stale verified name on a different purchase = misdelivery).
    const reqItem = currentModalItem;
    const stillCurrent = () => currentModalItem === reqItem
        && uidEl.value.trim().replace(/^@/, '') === uid
        && (zoneIdEl ? zoneIdEl.value.trim() : '') === zoneId;

    if (!uid) return showToast('أدخل المعرف أو اسم المستخدم أولاً!', 'error');
    if (game === 'freefire' && !/^\d{5,15}$/.test(uid)) return showToast('معرّف لاعب فري فاير لازم يكون أرقام فقط (5-15 رقم).', 'error');

    if (verifyBtn) { verifyBtn.disabled = true; verifyBtn.innerText = "جاري..."; }
    if (statusBox) {
        statusBox.className = "p-2.5 rounded-xl text-xs font-bold text-center border bg-sky-500/15 border-sky-500/40 text-sky-300";
        statusBox.classList.remove('hidden');
        statusBox.innerText = "⏳ جاري الاستعلام المباشر من السيرفر...";
    }

    let query = `/?game=${encodeURIComponent(game)}&id=${encodeURIComponent(uid)}`;
    if (zoneId) query += `&zoneId=${encodeURIComponent(zoneId)}`;

    try {
        const response = await fetch(`${DENO_API_URL}${query}`);
        const data = await response.json();
        if (!stillCurrent()) return;
        const retrievedName = data.username || data.name || (data.data && (data.data.username || data.data.name));
        const avatarUrl = data.avatar || data.avatar_url;

        if (data.success && (retrievedName || avatarUrl)) {
            if (nameInput) nameInput.value = retrievedName || uid;
            if (statusBox) {
                statusBox.className = "p-2.5 rounded-xl text-xs font-bold text-center border bg-emerald-500/20 border-emerald-500/50 text-emerald-300";
                statusBox.innerHTML = `✅ تم التحقق: <span class="text-white font-mono underline">${escapeHtml(retrievedName || uid)}</span>`;
            }
            if (avatarUrl) {
                const iconBox = document.getElementById('modalTargetIcon');
                if (iconBox) iconBox.innerHTML = `<img src="${avatarUrl}" class="w-full h-full object-cover rounded-xl" alt="avatar" loading="lazy" decoding="async">`;
            }
            showToast(`تم التعرف على الحساب: ${escapeHtml(retrievedName || uid)}`);
        } else {
            if (statusBox) {
                statusBox.className = "p-2.5 rounded-xl text-xs font-bold text-center border bg-red-500/20 border-red-500/50 text-red-300";
                statusBox.innerText = `❌ ${data.message || 'لم يتم العثور على الحساب، يرجى التأكد من صحة المعرف.'}`;
            }
        }
    } catch (err) {
        if (!stillCurrent()) return;
        if (statusBox) {
            statusBox.className = "p-2.5 rounded-xl text-xs font-bold text-center border bg-violet-500/20 border-violet-500/50 text-violet-300";
            statusBox.innerText = "⚠️ تعذر الفحص اللحظي، يمكنك كتابة اسم حسابك يدوياً وإتمام طلبك مباشرة.";
        }
    } finally {
        if (verifyBtn) { verifyBtn.disabled = false; verifyBtn.innerText = "فحص 🔍"; }
    }
}

function submitPlayerIdModal() {
    const idEl = document.getElementById('modalInputPlayerId');
    const nameEl = document.getElementById('modalInputPlayerName');
    const zoneEl = document.getElementById('modalInputZoneId');
    const playerId = idEl ? idEl.value.trim() : '';
    const playerName = nameEl ? nameEl.value.trim() : '';
    const zoneId = zoneEl ? zoneEl.value.trim() : '';
    if (!playerId) return showToast('يرجى إدخال المعرف المطلوب!', 'error');
    if (currentModalItem && currentModalItem.gameKey === 'freefire' && !/^\d{5,15}$/.test(playerId)) {
        return showToast('معرّف لاعب فري فاير لازم يكون أرقام فقط (5-15 رقم). راجعه من ملفك في اللعبة.', 'error');
    }

    let detailStr = `معرّف/حساب: ${playerId}`;
    if (zoneId) detailStr += ` (Zone: ${zoneId})`;
    if (playerName) detailStr += ` | الاسم: ${playerName}`;

    const item = { 
        id: 'item_' + Date.now(), 
        name: currentModalItem.name, 
        type: 'game_coin', 
        price: currentModalItem.price, 
        details: detailStr 
    };
    closePlayerIdModal();
    if (isExpressModal) expressCheckout(item);
    else addToCart(item);
}

function expressCheckout(item) {
    cart.push({ ...item, cartId: Date.now() + Math.random() });
    saveCartToStorage();
    try { (window.dataLayer = window.dataLayer || []).push({ event: 'add_to_cart', item_id: (item.id || item.name || null), value: (typeof item.price === 'number' ? item.price : null), currency: 'EGP' }); } catch (e) {}
    try { if (window.migoTrack) window.migoTrack('add_to_cart', { item_id: (item.id || item.name || null), item_name: (item.name || null), value: (typeof item.price === 'number' ? item.price : null), currency: 'EGP', express: true }); } catch (e) {}
    proceedToCheckout();
}

function proceedToCheckout() {
    if (cart.length === 0) return showToast('السلة فارغة، اختر خدمات أولاً', 'error');
    try { if (window.migoTrack) window.migoTrack('begin_checkout', { value: cart.reduce(function (s, i) { return s + (typeof i.price === 'number' ? i.price : 0); }, 0), currency: 'EGP', items_count: cart.length }); } catch (e) {}
    try { refreshWalletUI(); } catch (e) {}
    const totTxt = document.getElementById('cartTotal');
    const chkTot = document.getElementById('checkoutTotalText');
    if (chkTot && totTxt) chkTot.innerText = totTxt.innerText;
    closeCartModal();
    const modal = document.getElementById('checkoutModal');
    if (modal) { modal.classList.remove('hidden'); modal.classList.add('flex'); }
}

function closeCheckoutModal() {
    const modal = document.getElementById('checkoutModal');
    if (modal) { modal.classList.add('hidden'); modal.classList.remove('flex'); }
    selectedPayment = null;
    // الحزمة 15: قفل النافذة بيصفّر عدّاد/تلميح التأكيد التلقائي.
    if (typeof window.__resetAutoConfirmUi === 'function') window.__resetAutoConfirmUi();
    const box = document.getElementById('checkoutDetailsBox');
    const btn = document.getElementById('confirmPaymentBtn');
    if (box) box.classList.add('hidden');
    if (btn) btn.classList.add('hidden');
    document.querySelectorAll('.pay-method-btn').forEach(btn => btn.classList.remove('border-sky-400', 'bg-slate-800'));
}

function copyTextToClipboard(txt) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => showToast('تم نسخ البيانات بنجاح 📋'));
    }
}

function selectPaymentMethod(methodKey, displayName, btnElement) {
    selectedPayment = displayName;
    // الحزمة 15: مفتاح الوسيلة بيتحفظ عشان مسار «أكّد الدفع» في
    // index.html يفرّق سكك التأكيد التلقائي من غير ما يعتمد على
    // نص التسمية المعروض.
    window.__selectedMethodKey = methodKey;
    // أي عدّاد/تلميح تأكيد من وسيلة سابقة بيتصفّر مع تغيير الوسيلة.
    if (typeof window.__resetAutoConfirmUi === 'function') window.__resetAutoConfirmUi();
    document.querySelectorAll('.pay-method-btn').forEach(btn => btn.classList.remove('border-sky-400', 'bg-slate-800'));
    if (btnElement) btnElement.classList.add('border-sky-400', 'bg-slate-800');
    
    const box = document.getElementById('checkoutDetailsBox');
    const title = document.getElementById('checkoutPayTitle');
    const content = document.getElementById('checkoutPayContent');
    if (box) box.classList.remove('hidden');
    if (title) title.innerText = displayName;

    const methodData = PAYMENT_METHODS_DATA[methodKey];
    const copyBtn = (txt) => `<button type="button" onclick="copyTextToClipboard('${txt}')" class="mt-2 bg-slate-800 hover:bg-slate-700 border border-slate-600 px-3 py-1.5 rounded-lg text-white font-mono text-xs cursor-pointer shadow transition inline-flex items-center gap-1.5"><span>📋 نسخ:</span> <b>${txt}</b></button>`;

    if (content) {
        if (!methodData) {
            content.innerHTML = `الدفع عبر <b>${displayName}</b> متاح. اضغط تأكيد وسنزودك بالتفاصيل عبر واتساب.`;
        } else if (methodData.type === 'copy') {
            content.innerHTML = `${methodData.instruction}<br>${copyBtn(methodData.value)}`;
            // الحزمة 15: سكك المنصات ليها خانة رقم عملية خاصة بها
            // جوّه لوحة الوسيلة نفسها (مش خانة المُرسل العامة) —
            // التأكيد بيطالب بها قبل أي نداء للخادم.
            if (methodKey === 'binance' || methodKey === 'bybit') {
                const appName = methodKey === 'binance' ? 'Binance' : 'Bybit';
                content.innerHTML += `<div class="mt-3 text-right">
                    <label class="block text-xs font-medium text-slate-300 mb-1" for="exchangeTxIdInput">حط رقم العملية هنا: <span class="text-red-400">*</span></label>
                    <input type="text" id="exchangeTxIdInput" placeholder="مثال: رقم العملية من تطبيق ${appName}" class="w-full bg-[#0a1230] border border-white/10 rounded-xl px-3 py-2 text-xs text-white font-mono-code outline-none focus:border-white/30">
                </div>`;
            }
        } else if (methodData.type === 'bnpl') {
            content.innerHTML = `${methodData.text}<br><span class="text-sky-300 block mt-1 font-bold">${methodData.notice || '(تواصل معنا عبر واتساب للحصول على رابط إتمام الدفع)'}</span>`;
        } else {
            content.innerHTML = methodData.html;
        }
    }

    // الحزمة 15: تلميح خانة المُرسل بيتظبط حسب السكة — للمنصات هو
    // إثبات المعرفة (حساب/Pay ID المُرسل)، وللباقي النص الأصلي
    // بالحرف.
    const senderInput = document.getElementById('senderAccountInput');
    if (senderInput) {
        if (methodKey === 'binance' || methodKey === 'bybit') {
            senderInput.placeholder = 'رقم حسابك / Pay ID اللي حوّلت منه';
        } else {
            senderInput.placeholder = 'مثال: 010xxxxxxxx أو يوزر إنستاباي / باينانس';
        }
    }

    const confBtn = document.getElementById('confirmPaymentBtn');
    if (confBtn) {
        confBtn.classList.remove('hidden');
        // سكك التأكيد التلقائي الخمسة زرارها «أكّد الدفع» — باقي
        // الوسائل تسميتها بيديرها ملف index.html زي ما هي.
        if (['vodafone', 'instapay', 'etisalat', 'binance', 'bybit'].indexOf(methodKey) !== -1) {
            confBtn.innerText = 'أكّد الدفع';
        }
    }
}

function finalizeOrderWhatsApp() {
    if (!selectedPayment) return showToast('اختر وسيلة الدفع أولاً', 'error');
    
    const senderInput = document.getElementById('senderAccountInput');
    const senderAcc = senderInput ? senderInput.value.trim() : '';
    if (!senderAcc) return showToast('يرجى إدخال رقم المحفظة أو الحساب الذي قمت بالتحويل منه', 'error');

    const totEl = document.getElementById('cartTotal');
    const orderId = Math.floor(1000 + Math.random() * 9000);
    let msg = `السلام عليكم، أود تأكيد طلبي الجديد من Migo AI Solution\n`;
    msg += `*رقم الفاتورة:* #${orderId}\n`;
    msg += `*طريقة الدفع:* ${selectedPayment}\n`;
    msg += `*الحساب المُحوّل منه:* ${senderAcc}\n\n`;
    msg += `*--- تفاصيل الطلب ---*\n`;
    cart.forEach((item, index) => {
        msg += `${index + 1}. *${item.name}*\n   - السعر: ${Number(item.price).toLocaleString()} جنيه\n   - البيانات: [${item.details || ''}]\n`;
    });
    msg += `\n*الإجمالي المطلوب:* ${totEl ? totEl.innerText : ''}`;
    if (appliedCoupon) msg += `\n*(كود الخصم المطبق: ${appliedCoupon.code})*`;

    try { if (window.migoTrack) window.migoTrack('order_placed', { method: 'whatsapp', payment_label: selectedPayment, value: cart.reduce(function (s, i) { return s + (typeof i.price === 'number' ? i.price : 0); }, 0), currency: 'EGP', items_count: cart.length, order_ref: String(orderId) }); } catch (e) {}
    try { localStorage.setItem('migo_last_order_v1', JSON.stringify({ t: Date.now(), orderId: orderId, cart: cart, coupon: appliedCoupon })); } catch (e) {}
    cart = [];
    appliedCoupon = null;
    saveCartToStorage();
    closeCheckoutModal();

    window.location.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

// Arabic search normalization (BUG-001 fix): unify letter forms so colloquial
// spellings match catalogue names (e.g. «ببجي» finds «بابجي موبايل»).
function normalizeArabicSearch(s) {
    return (s || '').toLowerCase()
        .replace(/[\u064B-\u0652\u0640]/g, '')
        .replace(/[إأآ]/g, 'ا')
        .replace(/ة/g, 'ه')
        .replace(/ى/g, 'ي')
        .replace(/ؤ/g, 'و')
        .replace(/ئ/g, 'ي')
        .trim();
}
function searchMatch(name, query) {
    var n = normalizeArabicSearch(name), q = normalizeArabicSearch(query);
    if (!q) return false;
    if (n.includes(q)) return true;
    // Loose pass: drop long-vowel ا from both sides (ببجي <-> بابجي).
    // لو الاستعلام كله ألفات (زي «ا») النسخة المخففة بتبقى فاضية، و
    // includes('') دايمًا صح — فالبحث كان بيرجّع الكتالوج كله. استعلام
    // مخفف فاضي = مفيش تطابق (إصلاح مراجعة W1 #4).
    var looseQ = q.replace(/ا/g, '');
    if (!looseQ) return false;
    return n.replace(/ا/g, '').includes(looseQ);
}

function handleLiveSearch(query) {
    const dropdown = document.getElementById('searchResultsDropdown');
    if (!dropdown) return;
    query = query.trim().toLowerCase();
    if (!query) { dropdown.classList.add('hidden'); return; }

    let results = [];
    
    if (typeof gamesData !== 'undefined') {
        gamesData.forEach(g => {
            if (searchMatch(g.name, query)) {
                g.packages.forEach(pkg => results.push({ name: `${g.name} (${pkg.name})`, price: calculateAutoPrice(pkg.price), type: 'game', key: g.id, pkg: pkg.name }));
            }
        });
    }

    if (typeof liveCoinsData !== 'undefined') {
        liveCoinsData.forEach(app => {
            if (searchMatch(app.name, query)) {
                app.packages.forEach(pkg => results.push({ name: `${app.name} (${pkg.name})`, price: calculateAutoPrice(pkg.price), type: 'live', key: app.id, pkg: pkg.name }));
            }
        });
    }

    if (typeof tiktokCoinsList !== 'undefined') {
        const ttPkgs = tiktokCoinsList.packages || tiktokCoinsList;
        ttPkgs.forEach(c => {
            if (searchMatch(`تيك توك كوينز tiktok ${c.coins}`, query)) {
                results.push({ name: `تيك توك (${c.coins} عملة)`, price: calculateAutoPrice(c.price), type: 'coin_tiktok', coins: c.coins });
            }
        });
    }

    if (typeof telegramStarsList !== 'undefined') {
        const tgPkgs = telegramStarsList.packages || telegramStarsList;
        tgPkgs.forEach(s => {
            if (searchMatch(`تليجرام نجوم telegram ${s.stars}`, query)) {
                results.push({ name: `تليجرام (${s.stars} نجمة)`, price: calculateAutoPrice(s.price), type: 'coin_tg', stars: s.stars });
            }
        });
    }

    if (typeof smmPlatforms !== 'undefined') {
        smmPlatforms.forEach(p => {
            if (searchMatch(p.name, query)) {
                p.services.forEach(srv => {
                    results.push({ name: `${p.name} - ${srv.name}`, price: smmUnitPrice(srv.pricePer1k), type: 'smm', platformId: p.id });
                });
            }
        });
    }

    if (typeof subscriptionsData !== 'undefined') {
        subscriptionsData.forEach(sub => {
            if (searchMatch(sub.name, query) || (sub.description && searchMatch(sub.description, query))) {
                results.push({ name: sub.name, price: calculateAutoPrice(sub.packages[0].price), type: 'sub', id: sub.id });
            }
        });
    }

    if (typeof vccData !== 'undefined') {
        vccData.forEach(v => {
            if (searchMatch(v.name, query)) {
                results.push({ name: v.name, price: calculateAutoPrice(v.priceEgp), type: 'vcc', id: v.id });
            }
        });
    }

    if (results.length === 0) {
        dropdown.innerHTML = '<div class="text-center py-3 text-xs text-gray-400">لا توجد نتائج مطابقة لبحثك</div>';
    } else {
        dropdown.innerHTML = results.slice(0, 10).map(res => `
            <div class="p-2 hover:bg-slate-800 rounded-xl flex items-center justify-between text-xs transition border-b border-slate-700/50 last:border-0">
                <div class="text-right">
                    <span class="font-bold text-white block">${res.name}</span>
                    <span class="text-violet-400 font-mono font-bold">${Number(res.price).toLocaleString()} جنيه</span>
                </div>
                <button onclick="onGlobalSearchClick('${encodeURIComponent(JSON.stringify(res))}')" class="sky-btn text-[10px] font-bold px-2.5 py-1 rounded-lg cursor-pointer">طلب ⚡</button>
            </div>
        `).join('');
    }
    dropdown.classList.remove('hidden');
}

function onGlobalSearchClick(encodedItem) {
    const item = JSON.parse(decodeURIComponent(encodedItem));
    const dd = document.getElementById('searchResultsDropdown');
    const inp = document.getElementById('liveSearchInput');
    if (dd) dd.classList.add('hidden');
    if (inp) inp.value = '';
    
    if (item.type === 'game' || item.type === 'live') {
        openPlayerIdModal(item.name.split(' (')[0], item.pkg, item.price, true, item.key);
    } else if (item.type === 'smm') {
        selectSMMPlatform(item.platformId);
        window.location.href = '#sec-social';
    } else if (item.type === 'coin_tiktok') {
        openPlayerIdModal('تيك توك كوينز', `${item.coins} عملة`, item.price, true, 'tiktok');
    } else if (item.type === 'coin_tg') {
        openPlayerIdModal('نجوم تليجرام', `${item.stars} نجمة`, item.price, true, 'telegram');
    } else if (item.type === 'vcc') {
        openVccModalCustom(item.id);
    } else if (item.type === 'sub') {
        handleSubscriptionAction(item.id, true, 0);
    }
}

function __escHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
}

function renderReviews() {
    const container = document.getElementById('reviewsContainer');
    if (!container) return;
    container.innerHTML = '<p class="text-gray-400 text-[11px]">جارٍ تحميل الآراء الموثقة…</p>';
    __sbClient().then(function (c) { return c.rpc('get_reviews', { p_limit: 12 }); }).then(function (res) {
        const rows = (res && res.data) || [];
        if (!rows.length) {
            container.innerHTML = '<p class="text-gray-400 text-[11px] leading-relaxed">لسه مفيش آراء موثقة منشورة. الآراء هنا بتتنشر بس لما صاحب طلب حقيقي يقيّمه بنفسه وإحنا نراجعه — كن أول واحد من النموذج اللي تحت.</p>';
            return;
        }
        const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
        container.innerHTML = rows.map(function (r) {
            const d = new Date(r.date);
            const when = isNaN(d) ? '' : (months[d.getMonth()] + ' ' + d.getFullYear());
            const rating = Math.max(1, Math.min(5, Number(r.rating) || 5));
            const stars = '★★★★★'.slice(0, rating) + '☆☆☆☆☆'.slice(0, 5 - rating);
            return `
        <div class="sky-card border p-3 rounded-2xl flex flex-col justify-between">
            <div>
                <div class="flex items-center justify-between mb-1.5">
                    <span class="font-bold text-xs text-white">${__escHtml(r.name)}</span>
                    <span class="text-violet-400 text-[10px]">${stars}</span>
                </div>
                <p class="text-[11px] text-gray-300 mb-2">"${__escHtml(r.text)}"</p>
            </div>
            <div class="pt-1.5 border-t border-slate-700 flex items-center justify-between text-[9px] text-gray-400">
                <span class="text-violet-400">${__escHtml(r.service || '')}</span>
                <span>${when}</span>
            </div>
            <div class="text-[9px] text-emerald-400 mt-1">✓ عملية شراء موثقة برقم الطلب</div>
        </div>`;
        }).join('');
    }).catch(function () {
        container.innerHTML = '<p class="text-gray-400 text-[11px]">تعذّر تحميل الآراء دلوقتي، جرب بعد شوية.</p>';
    });
}

function submitVerifiedReview() {
    const msg = document.getElementById('rvMsg');
    const ref = (document.getElementById('rvRef') || {}).value || '';
    const sender = (document.getElementById('rvSender') || {}).value || '';
    const name = (document.getElementById('rvName') || {}).value || '';
    const rating = Number((document.getElementById('rvRating') || {}).value || 0);
    const body = (document.getElementById('rvBody') || {}).value || '';
    function say(text, ok) {
        if (!msg) return;
        msg.textContent = text;
        msg.style.color = ok ? '#4ade80' : '#f87171';
    }
    if (!ref.trim() || !sender.trim()) { say('اكتب رقم الطلب وحساب المُرسل اللي دفعت منه الأول.'); return; }
    if (name.trim().length < 2) { say('اكتب اسمك اللي هيظهر مع الرأي.'); return; }
    if (!rating) { say('اختار التقييم بالنجوم.'); return; }
    if (body.trim().length < 3) { say('اكتب رأيك في سطر على الأقل.'); return; }
    say('جارٍ إرسال رأيك…', true);
    __sbClient().then(function (c) {
        return c.rpc('submit_review', { p_ref: ref.trim(), p_sender: sender.trim(), p_name: name.trim(), p_rating: rating, p_body: body.trim() });
    }).then(function (res) {
        const r = (res && res.data) || {};
        if (r.ok) {
            say('استلمنا رأيك، شكراً ليك 🙏 هيظهر هنا بعد ما نراجعه ونتأكد من الطلب.', true);
            ['rvRef', 'rvSender', 'rvName', 'rvBody'].forEach(function (id) {
                const el = document.getElementById(id);
                if (el) el.value = '';
            });
            return;
        }
        const errors = {
            not_found: 'ملقيناش طلب بالبيانات دي. اتأكد من رقم الطلب وحساب المُرسل زي وقت الشراء بالظبط.',
            duplicate: 'الطلب ده اتقيّم قبل كده — كل طلب ليه تقييم واحد بس.',
            cancelled: 'الطلب ده ملغي، فمش بيقبل تقييم.',
            rating: 'اختار تقييم من نجمة لخمس نجوم.',
            name: 'الاسم قصير أو طويل زيادة.',
            body: 'نص الرأي قصير أو طويل زيادة.'
        };
        say(errors[r.error] || 'حصلت مشكلة في الإرسال، جرب تاني.');
    }).catch(function () { say('حصلت مشكلة في الاتصال، جرب تاني بعد شوية.'); });
}


function openAuthModal(mode) {
    const modal = document.getElementById('authModal');
    if (modal) { modal.classList.remove('hidden'); modal.classList.add('flex'); }
    switchAuthTab(mode || 'login');
    // الحزمة 9: لو فيه جلسة، بطاقة المحفظة بتاخد مكان النماذج.
    try { refreshWalletUI(); } catch (e) {}
}

function closeAuthModal() {
    const modal = document.getElementById('authModal');
    if (modal) { modal.classList.add('hidden'); modal.classList.remove('flex'); }
}

function switchAuthTab(mode) {
    const lf = document.getElementById('loginForm');
    const rf = document.getElementById('registerForm');
    const tl = document.getElementById('tabLoginBtn');
    const tr = document.getElementById('tabRegisterBtn');
    if (lf) lf.classList.toggle('hidden', mode !== 'login');
    if (rf) rf.classList.toggle('hidden', mode === 'login');
    if (tl) tl.className = (mode === 'login') ? 'py-1.5 text-xs font-bold rounded-lg transition sky-btn cursor-pointer' : 'py-1.5 text-xs font-bold rounded-lg transition text-gray-400 cursor-pointer';
    if (tr) tr.className = (mode !== 'login') ? 'py-1.5 text-xs font-bold rounded-lg transition sky-btn cursor-pointer' : 'py-1.5 text-xs font-bold rounded-lg transition text-gray-400 cursor-pointer';
}

// --- Customer accounts over Supabase (database + email confirmation link) ---
const SUPABASE_URL = 'https://qjlivjzgrqyitqxcdtlk.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_ezC_W2lpGW88bSbjBRJFfw_reCr3vlw';
let __sb = null, __pending = null;
function __sbClient() {
    if (__sb) return Promise.resolve(__sb);
    return import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm').then(function (m) {
        __sb = m.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        return __sb;
    });
}
function __authDone(name, email) {
    try { localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify({ name: name, email: email })); } catch (e) {}
    updateNavbarAuthUI();
    try { refreshWalletUI(); } catch (e) {}
    closeAuthModal();
}
function __awaitConfirm(email) {
    let box = document.getElementById('otpBox');
    if (!box) {
        const form = document.getElementById('registerForm');
        if (!form) { showToast('بعتنالك لينك تأكيد على إيميلك'); return; }
        box = document.createElement('div');
        box.id = 'otpBox';
        box.className = 'mt-2';
        form.appendChild(box);
    }
    box.innerHTML = '<p class="otp-hint">بعتنالك لينك تأكيد على إيميلك <b>' + escapeHtml(email) + '</b>.<br>افتح الإيميل ودوس على اللينك، وبعدها ارجع هنا وسجّل دخول.</p>';
    showToast('بعتنالك لينك تأكيد على إيميلك');
}
function __finishFromUrl() {
    if (!location.hash || location.hash.indexOf('access_token') === -1) return;
    __sbClient().then(c => c.auth.getSession()).then(res => {
        const s = res && res.data && res.data.session;
        if (!s || !s.user) return;
        const meta = s.user.user_metadata || {};
        __authDone(meta.name || (s.user.email || '').split('@')[0], s.user.email || '');
        showToast('تم تأكيد إيميلك 🎉');
        try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    }).catch(function () {});
}
if (document.readyState !== 'loading') { __finishFromUrl(); } else { document.addEventListener('DOMContentLoaded', __finishFromUrl); }
function handleRegister(e) {
    e.preventDefault();
    const email = (document.getElementById('regEmail') || {}).value ? document.getElementById('regEmail').value.trim().toLowerCase() : '';
    const name = (document.getElementById('regName') || {}).value ? document.getElementById('regName').value.trim() : '';
    const phone = (document.getElementById('regPhone') || {}).value ? document.getElementById('regPhone').value.trim() : '';
    const password = (document.getElementById('regPassword') || {}).value || '';
    if (!email || password.length < 6) return showToast('اكتب بريد صحيح وكلمة سر 6 أحرف على الأقل', 'error');
    showToast('جاري إنشاء الحساب...');
    __sbClient().then(c => c.auth.signUp({ email: email, password: password, options: { data: { name: name, phone: phone }, emailRedirectTo: 'https://migoai.shop/' } }))
        .then(res => {
            if (res.error) return showToast(res.error.message, 'error');
            if (res.data && res.data.session) { __authDone(name, email); return showToast('تم التسجيل بنجاح 🎉'); }
            __awaitConfirm(email);
        }).catch(() => showToast('تعذّر الاتصال بالسيرفر', 'error'));
}

function handleLogin(e) {
    e.preventDefault();
    const email = (document.getElementById('loginEmail') || {}).value ? document.getElementById('loginEmail').value.trim().toLowerCase() : '';
    const password = (document.getElementById('loginPassword') || {}).value || '';
    __sbClient().then(c => c.auth.signInWithPassword({ email: email, password: password }))
        .then(res => {
            if (res.error) return showToast('بيانات الدخول غير صحيحة', 'error');
            const meta = (res.data && res.data.user && res.data.user.user_metadata) || {};
            __authDone(meta.name || email.split('@')[0], email);
            showToast('أهلاً بك ' + (meta.name || ''));
        }).catch(() => showToast('تعذّر الاتصال بالسيرفر', 'error'));
}

async function handleLogout() {
    // End the real Supabase session first (local scope clears its stored
    // tokens); only then clear the display record. A sign-out error is
    // handled here so the local cleanup below always runs and the user
    // is never trapped in a half-logged-out state.
    try {
        const c = await __sbClient();
        const res = await c.auth.signOut({ scope: 'local' });
        if (res && res.error) console.warn('signOut error:', res.error.message || res.error);
    } catch (e) {
        console.warn('signOut failed:', e);
    }
    localStorage.removeItem(SESSION_STORAGE_KEY);
    updateNavbarAuthUI();
    try { refreshWalletUI(); } catch (e) {}
    showToast('تم الخروج');
}


// --- محفظة العميل (الحزمة 9): رصيد لكل عميل مسجّل، شحن باعتماد
// الأدمن، ودفع فوري للطلبات من الرصيد. كل حركة الفلوس على السيرفر
// (RPCs في هجرة 009) — الواجهة بتعرض وتبعت طلبات بس.
const WALLET_PAYMENT_LABEL = '💰 محفظة الموقع';
// وسائل تحويل الشحن: نفس تسميات payment_methods اللي create_order
// بيتحقق منها، من غير المحفظة نفسها ومن غير BNPL (الشحن تحويل فعلي).
const WALLET_TOPUP_METHODS = [
    '📱 فودافون كاش', '🟢 اتصالات كاش', '⚡ إنستاباي (InstaPay)',
    '🟣 تيلدا (Telda)', '🟡 باينانس باي (Binance Pay)',
    '🔴 ريدوت باي (RedotPay)', '💳 فيزا وماستركارد (Cards)'
];
let __walletState = { loggedIn: false, email: '', balance: null, pending: 0 };

function __walletFmt(n) {
    const v = Number(n);
    return isNaN(v) ? '—' : v.toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' جنيه';
}

// بيظهر/يخفي بطاقة المحفظة في نافذة الحساب وزر الدفع بالمحفظة في
// نافذة الدفع حسب وجود جلسة Supabase حقيقية (مش مجرد سجل العرض).
async function refreshWalletUI() {
    const panel = document.getElementById('walletPanel');
    const payBtn = document.getElementById('walletPayBtn');
    let session = null;
    try {
        const c = await __sbClient();
        const res = await c.auth.getSession();
        session = res && res.data && res.data.session;
    } catch (e) { session = null; }
    __walletState.loggedIn = !!session;
    __walletState.email = session && session.user ? (session.user.email || '') : '';
    if (payBtn) { payBtn.classList.toggle('hidden', !session); payBtn.classList.toggle('flex', !!session); }
    if (!panel) { updateWalletCheckoutHint(); return; }
    const tabs = document.getElementById('authTabs');
    if (!session) {
        // النماذج والتبويبات مسؤولية switchAuthTab — هنا بنخفي البطاقة بس.
        panel.classList.add('hidden');
        if (tabs) tabs.classList.remove('hidden');
        updateWalletCheckoutHint();
        return;
    }
    if (tabs) tabs.classList.add('hidden');
    ['loginForm', 'registerForm'].forEach(function (id) {
        const f = document.getElementById(id);
        if (f) f.classList.add('hidden');
    });
    panel.classList.remove('hidden');
    loadWalletData();
    try { loadWalletAutoIntents(); } catch (e) {}
    try { loadWalletClaims(); } catch (e) {}
}

async function loadWalletData() {
    const balEl = document.getElementById('walletBalanceText');
    const pendEl = document.getElementById('walletPendingText');
    const sel = document.getElementById('walletTopupMethod');
    if (sel && !sel.dataset.filled) {
        sel.dataset.filled = '1';
        sel.innerHTML = WALLET_TOPUP_METHODS.map(function (m) {
            return '<option value="' + m + '">' + m + '</option>';
        }).join('');
    }
    try {
        const c = await __sbClient();
        const b = await c.rpc('wallet_my_balance');
        if (b.error) throw b.error;
        const d = b.data || {};
        __walletState.balance = Number(d.balance_egp || 0);
        __walletState.pending = Number(d.pending_topups || 0);
        if (balEl) balEl.innerText = __walletFmt(__walletState.balance);
        if (pendEl) {
            pendEl.innerText = __walletState.pending > 0
                ? ('عندك ' + __walletState.pending + ' طلب شحن بانتظار الاعتماد')
                : '';
            pendEl.classList.toggle('hidden', __walletState.pending === 0);
        }
        const h = await c.rpc('wallet_my_history', { p_limit: 30 });
        if (!h.error) renderWalletHistory(h.data || {});
    } catch (e) {
        if (balEl) balEl.innerText = 'تعذّر تحميل الرصيد';
    }
    updateWalletCheckoutHint();
}

// نص الرصيد جوّه تفاصيل الدفع لما وسيلة المحفظة تكون مختارة.
function updateWalletCheckoutHint() {
    const el = document.getElementById('walletCheckoutBalance');
    if (el) el.innerText = __walletState.loggedIn
        ? ('رصيدك الحالي: ' + __walletFmt(__walletState.balance == null ? 0 : __walletState.balance))
        : '';
}

function renderWalletHistory(data) {
    const box = document.getElementById('walletHistoryList');
    if (!box) return;
    const kindAr = { topup: 'شحن', debit: 'دفع طلب', refund: 'استرداد', adjust: 'تسوية' };
    const stAr = { pending: 'بانتظار الاعتماد ⏳', credited: 'تم الشحن ✅', rejected: 'مرفوض ❌' };
    let html = '';
    (data.topups || []).forEach(function (t) {
        html += '<div class="flex justify-between items-center bg-[#0a1230] border border-white/10 rounded-lg px-2.5 py-1.5">'
            + '<span>طلب شحن — ' + (stAr[t.status] || t.status) + '</span>'
            + '<span class="font-mono-code text-violet-300">' + __walletFmt(t.amount_egp) + '</span></div>';
    });
    (data.transactions || []).forEach(function (t) {
        const amt = Number(t.amount_egp || 0);
        html += '<div class="flex justify-between items-center bg-[#0a1230] border border-white/10 rounded-lg px-2.5 py-1.5">'
            + '<span>' + (kindAr[t.kind] || t.kind) + (t.order_ref ? ' — طلب ' + t.order_ref : '') + '</span>'
            + '<span class="font-mono-code ' + (amt >= 0 ? 'text-emerald-300' : 'text-red-300') + '">'
            + (amt >= 0 ? '+' : '') + __walletFmt(amt) + '</span></div>';
    });
    box.innerHTML = html || '<p class="text-slate-500 text-center py-2">لا توجد حركات بعد</p>';
}

// تصغير صورة الإيصال قبل الرفع — نفس منطق ويدجت الشات الحي
// (chat-widget.js: shrink/uploadProof): أقصى عرض 1600 بكسل وJPEG
// بجودة 0.82، عشان الرفع يبقى سريع وخفيف على العميل.
function __walletProofBlob(file) {
    return new Promise(function (resolve) {
        if (!window.FileReader || !document.createElement('canvas').getContext) return resolve(null);
        const fr = new FileReader();
        fr.onload = function () {
            const im = new Image();
            im.onload = function () {
                const MAX = 1600;
                let w = im.width, h = im.height;
                if (w > MAX) { h = Math.round(h * MAX / w); w = MAX; }
                const cv = document.createElement('canvas');
                cv.width = w; cv.height = h;
                cv.getContext('2d').drawImage(im, 0, 0, w, h);
                if (cv.toBlob) cv.toBlob(function (b) { resolve(b); }, 'image/jpeg', 0.82);
                else resolve(null);
            };
            im.onerror = function () { resolve(null); };
            im.src = String(fr.result);
        };
        fr.onerror = function () { resolve(null); };
        fr.readAsDataURL(file);
    });
}

// تسجيل شحن يدوي (الحزمة 9ب، مخفّف في الحزمة 12): رقم التليفون
// والمبلغ هما الإلزاميان بس — رقم العملية وصورة الإيصال اختياريان
// وبيسرّعوا التأكيد. لما الصورة تتوفر بتترفع على نفس بَكِت
// إثباتات الدفع الخاص (payment-proofs) تحت مجلد العميل نفسه
// wallet-topups/<uid>/...، والسيرفر بيتحقق من البادئة دي ومن
// فرادة رقم العملية لما يتوفر في wallet_request_topup (هجرة 014).
async function submitWalletTopup() {
    const amtEl = document.getElementById('walletTopupAmount');
    const mEl = document.getElementById('walletTopupMethod');
    const sEl = document.getElementById('walletTopupSender');
    const rEl = document.getElementById('walletTopupRef');
    const fEl = document.getElementById('walletTopupProof');
    const btn = document.getElementById('walletTopupSubmitBtn');
    const amount = parseFloat(amtEl ? amtEl.value : '');
    const method = mEl ? mEl.value : '';
    const sender = sEl ? sEl.value.trim() : '';
    // رقم العملية وصورة الإيصال اختياريان (الحزمة 12): اللي
    // بيتبعت فاضي بيتحوّل null في الخادم — والطلب بيتنشأ برقم
    // التليفون والمبلغ بس، والباقي بيسرّع التأكيد لما يتوفر.
    const tref = rEl ? rEl.value.trim() : '';
    const file = fEl && fEl.files && fEl.files[0];
    if (!amount || amount <= 0) return showToast('اكتب مبلغ الشحن', 'error');
    if (!method) return showToast('اختر وسيلة التحويل', 'error');
    if (!sender) return showToast('اكتب رقم التليفون اللي حوّلت منه', 'error');
    if (tref && tref.length < 4) return showToast('رقم العملية قصير — اكتبه كامل زي ما هو في الإيصال، أو سيبه فاضي', 'error');
    if (file && file.size > 5242880) return showToast('الصورة كبيرة (أكتر من 5 ميجا) — جرّب صورة أصغر', 'error');
    if (btn) btn.disabled = true;
    try {
        const c = await __sbClient();
        let path = null;
        if (file) {
            const ses = await c.auth.getSession();
            const user = ses && ses.data && ses.data.session && ses.data.session.user;
            if (!user) throw new Error('انتهت الجلسة — سجّل دخولك تاني');
            let blob = await __walletProofBlob(file);
            if (!blob) blob = file;
            const ext = (blob.type === 'image/png') ? '.png' : '.jpg';
            path = 'wallet-topups/' + user.id + '/' + Date.now() + '-' + Math.random().toString(36).slice(2, 8) + ext;
            const up = await c.storage.from('payment-proofs').upload(path, blob, { contentType: blob.type || 'image/jpeg', upsert: false });
            if (up.error) throw up.error;
        }
        const r = await c.rpc('wallet_request_topup', {
            p_amount: amount, p_payment_method: method, p_sender_account: sender,
            p_transfer_ref: tref || null, p_proof_path: path
        });
        if (r.error) throw r.error;
        showToast('طلبك اتسجل. التأكيد بيتم تلقائيًا أول ما التحويل يوصلنا، أو اكتب رقم العملية لو حابب تسرّعه.');
        if (amtEl) amtEl.value = '';
        if (sEl) sEl.value = '';
        if (rEl) rEl.value = '';
        if (fEl) fEl.value = '';
        loadWalletData();
    } catch (e) {
        const msg = (e && e.message) || '';
        if (msg.indexOf('transfer_ref already used') !== -1) {
            showToast('رقم العملية ده متسجّل قبل كده — راجع الرقم، ولو شايف إنه تحويل مختلف كلّمنا', 'error');
        } else if (msg.indexOf('invalid proof path') !== -1) {
            showToast('مشكلة في صورة الإيصال — حاول ترفعها تاني', 'error');
        } else {
            showToast('تعذّر تسجيل طلب الشحن: ' + msg, 'error');
        }
    } finally {
        if (btn) btn.disabled = false;
    }
}

// --- تأكيد إيداع Binance/Bybit برقم العملية (الحزمة 12):
// العميل بيلزق رقم العملية من تطبيق المنصة بس، والخادم بيتحقق
// منه ضد سجل المنصة نفسه (RPCs هجرة 014 + مراقب الإيداعات) —
// الواجهة بتعرض الحالة بس، ومفيش أي منطق فلوس هنا.
function __walletClaimStatusAr(res) {
    const st = (res && res.status) || '';
    if (st === 'credited') return { ok: true, text: 'اتشحن رصيدك بـ ' + __walletFmt(res.amount_egp || 0) + ' ✅' };
    if (st === 'pending') return { ok: true, text: 'لقينا طلبك، بنتحقق من المنصة وهيظهر الرصيد تلقائيًا خلال دقايق' };
    if (st === 'already_claimed') return { ok: false, text: 'رقم العملية ده متسجّل عندنا قبل كده — لو الإيداع بتاعك ولسه ما اتشحنش، كلّمنا' };
    if (st === 'already_credited') return { ok: false, text: 'الإيداع ده اتشحن قبل كده خلاص' };
    if (st === 'invalid_asset') return { ok: false, text: 'الإيداع ده مش USDT — الشحن التلقائي لعملة USDT بس، كلّمنا لو محتاج مساعدة' };
    if (st === 'rate_not_set') return { ok: true, text: 'لقينا طلبك، بنتحقق من المنصة وهيظهر الرصيد تلقائيًا خلال دقايق' };
    if (st === 'invalid_ref') return { ok: false, text: 'رقم العملية قصير — انسخه كامل زي ما هو في تطبيق المنصة' };
    if (st === 'invalid_rail') return { ok: false, text: 'اختر المنصة الصح (Binance أو Bybit)' };
    return { ok: false, text: 'حصلت مشكلة في تأكيد الإيداع — حاول تاني أو كلّمنا' };
}

async function submitWalletClaim() {
    const railEl = document.getElementById('walletClaimRail');
    const refEl = document.getElementById('walletClaimRef');
    const btn = document.getElementById('walletClaimSubmitBtn');
    const statusEl = document.getElementById('walletClaimStatus');
    const rail = railEl ? railEl.value : 'binance';
    const ref = refEl ? refEl.value.trim() : '';
    if (ref.length < 6) return showToast('الصق رقم العملية / Transaction ID من تطبيق المنصة', 'error');
    if (btn) btn.disabled = true;
    try {
        const c = await __sbClient();
        const r = await c.rpc('wallet_claim_deposit', { p_rail: rail, p_exchange_ref: ref });
        if (r.error) throw r.error;
        const out = __walletClaimStatusAr(r.data || {});
        if (statusEl) {
            statusEl.innerText = out.text;
            statusEl.className = 'text-[11px] leading-relaxed ' + (out.ok ? 'text-emerald-300' : 'text-red-300');
        }
        showToast(out.text, out.ok ? undefined : 'error');
        if (out.ok && refEl) refEl.value = '';
        loadWalletClaims();
        loadWalletData();
    } catch (e) {
        showToast('تعذّر تأكيد الإيداع: ' + ((e && e.message) || ''), 'error');
    } finally {
        if (btn) btn.disabled = false;
    }
}

async function loadWalletClaims() {
    const box = document.getElementById('walletClaimsList');
    if (!box) return;
    try {
        const c = await __sbClient();
        const r = await c.rpc('wallet_my_claims');
        if (r.error) throw r.error;
        const rows = Array.isArray(r.data) ? r.data : [];
        const stAr = {
            pending: 'بنتحقق من المنصة ⏳', credited: 'تم الشحن ✅',
            rejected: 'مرفوضة ❌'
        };
        let html = '';
        rows.slice(0, 5).forEach(function (t) {
            const railName = t.rail === 'bybit' ? 'Bybit' : 'Binance';
            const refShort = String(t.exchange_ref || '');
            html += '<div class="flex justify-between items-center bg-[#0a1230] border border-white/10 rounded-lg px-2.5 py-1.5">'
                + '<span>' + railName + ' — ' + (stAr[t.status] || t.status) + '</span>'
                + '<span class="font-mono-code text-slate-400">' + (refShort.length > 14 ? refShort.slice(0, 14) + '…' : refShort) + '</span></div>';
        });
        box.innerHTML = html;
    } catch (e) { /* المطالبات طبقة إضافية — فشلها ما يكسرش المحفظة */ }
}


// --- شحن تلقائي Binance/Bybit (الحزمة 10): نية بمبلغ USDT فريد،
// والإيداع المؤكد من بيانات المنصة الرسمية بيحرّك الرصيد على
// السيرفر (RPCs هجرة 011 + مراقب الإيداعات) — الواجهة بتنشئ
// النية وبتعرض التعليمات والحالة بس، ومفيش أي منطق فلوس هنا.
let __walletAutoTimer = null;

function __walletRailAr(rail) { return rail === 'bybit' ? 'Bybit' : 'Binance'; }

async function createWalletAutoIntent() {
    const railEl = document.getElementById('walletAutoRail');
    const amtEl = document.getElementById('walletAutoAmount');
    const rail = railEl ? railEl.value : 'binance';
    const amount = parseFloat(amtEl ? amtEl.value : '');
    if (!amount || amount <= 0) return showToast('اكتب مبلغ الشحن', 'error');
    try {
        const c = await __sbClient();
        const r = await c.rpc('wallet_create_topup_intent', {
            p_rail: rail, p_amount_egp: amount
        });
        if (r.error) throw r.error;
        showToast('اتعملت تعليمات الشحن ✅ حوّل المبلغ الدقيق قبل انتهاء الوقت');
        renderWalletAutoInstructions(r.data || {});
        loadWalletAutoIntents();
    } catch (e) {
        const msg = (e && e.message) || '';
        if (msg.indexOf('not configured') >= 0) {
            showToast('الشحن التلقائي غير مفعّل حاليًا — استخدم الشحن اليدوي بالتحويل', 'error');
        } else if (msg.indexOf('too small') >= 0) {
            showToast('المبلغ صغير على الشحن التلقائي — كبّره أو استخدم الشحن اليدوي', 'error');
        } else {
            showToast('تعذّر إنشاء تعليمات الشحن: ' + msg, 'error');
        }
    }
}

function renderWalletAutoInstructions(intent) {
    const box = document.getElementById('walletAutoInstructions');
    if (!box || !intent || !intent.unique_amount) return;
    const usdtEl = document.getElementById('walletAutoUsdt');
    const addrEl = document.getElementById('walletAutoAddress');
    if (usdtEl) usdtEl.innerText = Number(intent.unique_amount).toFixed(3) + ' USDT';
    if (addrEl) addrEl.innerText = intent.deposit_address || '—';
    box.classList.remove('hidden');
    startWalletAutoCountdown(intent.expires_at);
}

function startWalletAutoCountdown(expiresAt) {
    const el = document.getElementById('walletAutoCountdown');
    if (!el || !expiresAt) return;
    if (__walletAutoTimer) clearInterval(__walletAutoTimer);
    const target = new Date(expiresAt).getTime();
    const tick = function () {
        const left = Math.max(0, Math.floor((target - Date.now()) / 1000));
        const m = Math.floor(left / 60), s = left % 60;
        el.innerText = m + ':' + (s < 10 ? '0' : '') + s;
        if (left <= 0) {
            clearInterval(__walletAutoTimer);
            __walletAutoTimer = null;
            el.innerText = 'انتهت — اعمل تعليمات جديدة';
            loadWalletAutoIntents();
        }
    };
    tick();
    __walletAutoTimer = setInterval(tick, 1000);
}

function copyWalletAutoText(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const text = (el.innerText || '').replace(/\s*USDT\s*$/, '').trim();
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
            showToast('اتنسخ ✅');
        }, function () {});
    }
}

async function loadWalletAutoIntents() {
    const box = document.getElementById('walletAutoIntents');
    if (!box) return;
    try {
        const c = await __sbClient();
        const r = await c.rpc('wallet_my_intents');
        if (r.error) throw r.error;
        const rows = Array.isArray(r.data) ? r.data : [];
        const stAr = {
            open: 'بانتظار الإيداع ⏳', credited: 'تم الشحن ✅',
            expired: 'انتهت ⌛', cancelled: 'ملغاة'
        };
        let html = '';
        rows.slice(0, 5).forEach(function (t) {
            html += '<div class="flex justify-between items-center bg-[#0a1230] border border-white/10 rounded-lg px-2.5 py-1.5">'
                + '<span>' + __walletRailAr(t.rail) + ' — ' + (stAr[t.status] || t.status) + '</span>'
                + '<span class="font-mono-code text-emerald-300">' + Number(t.unique_amount || 0).toFixed(3) + ' USDT</span></div>';
        });
        box.innerHTML = html;
        // أحدث نية مفتوحة: تعليماتها بتفضل ظاهرة بعد إعادة التحميل.
        const open = rows.filter(function (t) { return t.status === 'open'; })[0];
        if (open) renderWalletAutoInstructions(open);
    } catch (e) { /* الشحن التلقائي طبقة إضافية — فشله ما يكسرش المحفظة */ }
}

function updateNavbarAuthUI() {
    let session = null;
    try { session = JSON.parse(localStorage.getItem(SESSION_STORAGE_KEY)); } catch (e) {}
    const loginBtn = document.getElementById('navLoginBtn');
    const userBadge = document.getElementById('navUserBadge');
    const userName = document.getElementById('navUserName');
    if (session && session.email) {
        if (loginBtn) loginBtn.classList.add('hidden');
        if (userBadge) { userBadge.classList.remove('hidden'); userBadge.classList.add('flex'); }
        if (userName) userName.innerText = session.name.split(' ')[0];
    } else {
        if (loginBtn) loginBtn.classList.remove('hidden');
        if (userBadge) { userBadge.classList.add('hidden'); userBadge.classList.remove('flex'); }
    }
}

function toggleSidebar() { 
    const sb = document.getElementById('sidebarContainer');
    if (sb) sb.classList.toggle('hidden'); 
}

function toggleReviews() {
    const rp = document.getElementById('reviewsPanel');
    if (rp) rp.classList.toggle('hidden');
}

function toggleTrust() {
    const tp = document.getElementById('trustPanel');
    if (tp) tp.classList.toggle('hidden');
}

function toggleCoins() {
    const cp = document.getElementById('coinsPanel');
    if (cp) cp.classList.toggle('hidden');
}

function toggleVcc() {
    const vp = document.getElementById('vccPanel');
    if (vp) vp.classList.toggle('hidden');
}

function toggleRates() {
    const rp = document.getElementById('ratesPanel');
    if (rp) rp.classList.toggle('hidden');
}

// رسم أقسام المتجر بمجرد تشغيل app.js (بيتنفذ بعد ملفات بيانات الأقسام بسبب async=false)،
// بدل ما نستنى window.load اللي بيتأخر لحد ما كل الصور والخطوط تخلّص تحميل.
var __migoStoreRendered = false;
function renderStoreSections(force) {
    if (__migoStoreRendered && !force) return;
    var first = !__migoStoreRendered;
    __migoStoreRendered = true;
    try { updateNavbarAuthUI(); } catch (e) {}
    try { loadCartFromStorage(); } catch (e) {}
    try { renderCoinsAndStars(); } catch (e) {}
    try { renderLiveApps(); } catch (e) {}
    try { renderVccCards(); } catch (e) {}
    try { renderGames(); } catch (e) {}
    try { refreshHeroPubgPrice(); } catch (e) {}
    try { renderProductivity(); } catch (e) {}
    try { renderEntertainment(); } catch (e) {}
    try { renderAI(); } catch (e) {}
    try {
        // اختيار العميل في قسم SMM (منصة/تصنيف/خدمة) بيتحفظ قبل إعادة
        // الرسم القسرية وبيترجع بعدها — إعادة الرسم بتحصل عند تحميل
        // الصفحة ووصول أسعار القاعدة، وكانت بترجّع الاختيار لتيك توك
        // دايمًا فالطلب ممكن يتبني على خدمة غير اللي العميل اختارها
        // (إصلاح مراجعة W1 #1). أول رسم بس بيبدأ بتيك توك زي قبل كده.
        var smmPrev = null;
        if (currentSMMPlatform) {
            var prevCatEl = document.getElementById('smmCategorySelect');
            var prevSrvEl = document.getElementById('smmServiceSelect');
            smmPrev = {
                platform: currentSMMPlatform.id,
                category: prevCatEl ? prevCatEl.value : null,
                service: prevSrvEl ? prevSrvEl.value : null
            };
        }
        renderSMMPlatforms();
        selectSMMPlatform(smmPrev ? smmPrev.platform : 'tiktok');
        if (smmPrev) {
            var catEl2 = document.getElementById('smmCategorySelect');
            if (catEl2 && smmPrev.category && Array.prototype.some.call(catEl2.options, function (o) { return o.value === smmPrev.category; })) {
                catEl2.value = smmPrev.category;
                onSMMCategoryChange();
            }
            var srvEl2 = document.getElementById('smmServiceSelect');
            if (srvEl2 && smmPrev.service && Array.prototype.some.call(srvEl2.options, function (o) { return o.value === smmPrev.service; })) {
                srvEl2.value = smmPrev.service;
                onSMMServiceChange();
            }
        }
    } catch (e) {}
    try { renderReviews(); } catch (e) {}
}

// أول رسم بيستنى وعد أسعار القاعدة (م٣) — بحد أقصى ~2.5 ثانية —
// عشان الأسعار المعروضة من أول لحظة تكون أسعار القاعدة. لو الجلب
// فشل أو اتأخر، الرسم بيتم بأسعار الملفات زي ما هي.
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
        __catalogPricesReady.then(function () { renderStoreSections(); });
    });
} else {
    __catalogPricesReady.then(function () { renderStoreSections(); });
}

window.addEventListener('load', function() {
    // Re-render once everything (including the data modules) has loaded, so no section
    // is left empty if its data file finished after app.js ran. innerHTML replaces, so
    // running the render functions twice is safe.
    renderStoreSections(true);

    setInterval(() => {
        currentSlide = (currentSlide + 1) % 3;
        updateSlider();
    }, 5000);

    document.addEventListener('click', (e) => {
        if (!e.target.closest('#liveSearchInput') && !e.target.closest('#searchResultsDropdown')) {
            const dd = document.getElementById('searchResultsDropdown');
            if (dd) dd.classList.add('hidden');
        }
        if (!e.target.closest('.coin-picker')) { closeAllCoinPickers(); }
    });
});



// ===== Migo tile layout: homepage grids show image+name tiles; the full card opens in a product view =====
(function () {
    var CONTAINERS = ['gamesCardsContainer', 'liveAppsContainer', 'aiCardsContainer', 'productivityContainer', 'entertainmentCardsContainer', 'vccCardsContainer'];
    var busy = false;
    function store() { return document.getElementById('cardStore'); }
    function transform(container) {
        var s = store();
        if (!container || !s) return;
        Array.prototype.slice.call(container.children).forEach(function (card, i) {
            if (!card.classList || !card.classList.contains('sky-card') || card.classList.contains('migo-tile')) return;
            var key = container.id + '__' + i;
            card.setAttribute('data-migo-key', key);
            var banner = card.children[0];
            var nameEl = card.querySelector('h3');
            var tile = document.createElement('div');
            tile.className = 'migo-tile sky-card border rounded-2xl overflow-hidden cursor-pointer shadow-lg bg-slate-900/60 flex flex-col';
            tile.setAttribute('data-migo-key', key);
            if (banner) {
                var iconArt = true;
                var b = banner.cloneNode(true);
                b.removeAttribute('onclick');
                b.classList.remove('h-24', 'h-28', 'sm:h-32');
                b.style.setProperty('height', '0px', 'important');
                b.style.setProperty('padding-top', iconArt ? '100%' : '37.5%', 'important');
                b.style.setProperty('aspect-ratio', 'auto', 'important');
                b.style.flex = 'none';
                b.setAttribute('data-tile-img', '1');
                Array.prototype.slice.call(b.children).forEach(function (ch) { if (ch.tagName !== 'IMG') ch.remove(); });
                var img = b.querySelector('img');
                if (img) {
                    var bg = img.cloneNode();
                    bg.removeAttribute('data-anim');
                    bg.style.setProperty('object-fit', 'cover', 'important');
                    bg.style.setProperty('padding', '0px', 'important');
                    bg.style.filter = 'blur(16px) brightness(.55)';
                    bg.style.transform = 'scale(1.25)';
                    img.removeAttribute('data-anim');
                    img.style.setProperty('padding', '0px', 'important');
                    if (iconArt) {
                        img.style.setProperty('object-fit', 'cover', 'important');
                        img.style.transform = 'scale(1.25)';
                        [bg, img].forEach(function (el) {
                            var orig = el.getAttribute('src') || '';
                            if (orig && /images\/(subs|games|live|ai|smm)\//.test(orig) && !/-sq\./.test(orig)) {
                                el.onerror = function () { el.onerror = null; el.src = orig; };
                                el.src = orig.replace(/(\.[a-z0-9]+)(\?.*)?$/i, '-sq$1');
                            }
                        });
                    } else {
                        img.classList.remove('object-cover');
                        img.classList.add('object-contain');
                        img.style.setProperty('object-fit', 'contain', 'important');
                    }
                    b.insertBefore(bg, img);
                } else {
                    // Background-image banners (the AI section renders its banner as a
                    // bg-image div with no <img>): point the background at the square
                    // -sq version and force cover, so the art fills the square tile
                    // instead of shrinking into a centered strip.
                    var bgUrl = (b.style.backgroundImage || '').replace(/^url\(["']?/, '').replace(/["']?\)$/, '');
                    if (bgUrl && /images\/(subs|games|live|ai|smm)\//.test(bgUrl) && !/-sq\./.test(bgUrl)) {
                        b.style.backgroundImage = 'url("' + bgUrl.replace(/(\.[a-z0-9]+)(\?.*)?$/i, '-sq$1') + '")';
                    }
                    b.style.setProperty('background-size', 'cover', 'important');
                    b.style.setProperty('background-position', 'center', 'important');
                }
                tile.appendChild(b);
            }
            var nm = document.createElement('div');
            nm.className = 'px-1 py-1.5 text-center font-bold text-[11px] text-white flex items-center justify-center';
            nm.style.flex = '1';
            nm.style.lineHeight = '1.35';
            nm.textContent = nameEl ? nameEl.textContent.trim() : '';
            tile.appendChild(nm);
            tile.addEventListener('click', function () { openProductView(key); });
            container.replaceChild(tile, card);
            s.appendChild(card);
        });
    }
    function applyAll() {
        if (busy) return;
        busy = true;
        CONTAINERS.forEach(function (id) { transform(document.getElementById(id)); });
        busy = false;
    }
    window.openProductView = function (key) {
        try { if (window.migoTrack) window.migoTrack('view_item', { item_key: key }); } catch (e) {}
        var s = store();
        if (!s) return;
        var card = s.querySelector('[data-migo-key="' + key + '"]');
        var body = document.getElementById('productViewBody');
        var view = document.getElementById('productView');
        if (!card || !body || !view) return;
        body.innerHTML = '';
        body.appendChild(card);
        view.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        var sc = view.querySelector('.pv-scroll');
        if (sc) sc.scrollTop = 0;
    };
    window.closeProductView = function () {
        var body = document.getElementById('productViewBody');
        var view = document.getElementById('productView');
        var s = store();
        if (body && s) {
            Array.prototype.slice.call(body.children).forEach(function (n) { s.appendChild(n); });
        }
        if (view) view.classList.add('hidden');
        document.body.style.overflow = '';
    };
    function boot() {
        var view = document.getElementById('productView');
        if (view) {
            view.addEventListener('click', function (e) {
                if (e.target === view || e.target.classList.contains('pv-scroll') || e.target.classList.contains('pv-wrap')) closeProductView();
            });
        }
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                var v = document.getElementById('productView');
                if (v && !v.classList.contains('hidden')) closeProductView();
            }
        });
        applyAll();
        var obs = new MutationObserver(function () { applyAll(); });
        CONTAINERS.forEach(function (id) {
            var c = document.getElementById(id);
            if (c) obs.observe(c, { childList: true });
        });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
})();
