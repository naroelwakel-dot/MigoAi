// ==============================================================================
// Migo AI Solution - ai-tools.js
// برامج وأدوات الذكاء الاصطناعي + مفاتيح API للمطورين
// تنظيم موحّد: كل منتج في بطاقة واحدة بقائمة باقات (مدد/أحجام)، مثل باقي المتجر.
// مفاتيح الـAPI (ai_api_*) تُعرض في قسم «API Token» المنفصل، والباقي في قسم الذكاء.
// (لا تغيير في أي سعر أو اسم منتج — فقط دمج العائلات في بطاقة واحدة)
// ==============================================================================

const aiProducts = [
    // شحن Muse (توكنز) — باقات الشحن الرسمية
    {
        id: 'muse_topup',
        name: 'شحن Muse',
        tag: 'توكنز Muse ⚡',
        banner: 'images/ai/ai_muse.webp', bannerAnim: 'images/ai/ai_muse-anim.webp',
        desc: 'شحن رصيد توكنز لحساب Muse بتاعك: اختر الباقة، وبعد تأكيد الدفع بنشحن على حسابك مباشرة. الدفع إنستاباي أو فودافون كاش بالجنيه المصري.',
        packages: [
            { id: 'muse_topup_1b', name: '1 مليار توكن — 25 ج.م', duration: '1 مليار توكن', price: 25 },
            { id: 'muse_topup_3b', name: '3 مليار توكن — 50 ج.م', duration: '3 مليار توكن', price: 50 },
            { id: 'muse_topup_30b', name: '30 مليار توكن — 250 ج.م', duration: '30 مليار توكن', price: 250 }
        ]
    },
    // عائلة كلود (Claude AI) - بطاقة واحدة بكل الباقات
    {
        id: 'ai_claude',
        name: 'Claude AI',
        tag: 'اشتراكات Claude الرسمية',
        banner: 'images/ai/ai_claude.webp', bannerAnim: 'images/ai/ai_claude-anim.webp',
        desc: 'اشتراك Claude على حسابك الشخصي بدون VPN. اختر الباقة المناسبة: Pro للاستخدام اليومي، أو Max بحدود استخدام أعلى، أو Team لفريق عمل حتى 5 أعضاء. التسليم تفعيل على بريدك بعد تأكيد الدفع.',
        packages: [
            { id: 'ai_claude_pro', name: 'Claude AI Pro — شهر واحد — 1,955 ج.م', duration: 'شهر واحد', price: 1955 },
            { id: 'ai_claude_max5', name: 'Claude Max 5x — 5,775 ج.م', duration: '5 أضعاف Pro', price: 5775 },
            { id: 'ai_claude_max20', name: 'Claude Max 20x — 9,200 ج.م', duration: 'الاستخدام الأقصى 20x', price: 9200 },
            { id: 'ai_claude_team', name: 'Claude Team Workspace — 2,900 ج.م', duration: 'فريق عمل حتى 5 أعضاء', price: 2900 }
        ]
    },

    // محركات ومساعدات المطورين والبحث
    {
        id: 'ai_github_copilot',
        name: 'GitHub Copilot (شهر)',
        tag: 'مساعد البرمجة الذكي',
        price: 420,
        desc: 'اشتراك GitHub Copilot لمدة شهر واحد: إكمال أكواد واقتراحات برمجية ومساعدة في تحليل الأخطاء داخل محرر الأكواد. التسليم تفعيل على حسابك بعد تأكيد الدفع.',
        banner: 'images/ai/ai_github_copilot.webp', bannerAnim: 'images/ai/ai_github_copilot-anim.webp'
    },
    {
        id: 'ai_cursor_pro',
        name: 'Cursor AI Pro',
        tag: 'محرر المبرمجين الذكي',
        price: 1250,
        desc: 'اشتراك Cursor AI Pro لمدة شهر واحد: محرر برمجة مدعوم بالذكاء الاصطناعي لكتابة المشاريع وتعديلها وفهم قواعد الكود. التسليم تفعيل على حسابك بعد تأكيد الدفع.',
        banner: 'images/ai/ai_cursor_pro.webp', bannerAnim: 'images/ai/ai_cursor_pro-anim.webp'
    },
    {
        id: 'ai_chatgpt',
        name: 'ChatGPT Plus (شهر)',
        tag: 'غير متاح حاليًا',
        desc: 'غير متاح حاليًا — حسابات ChatGPT Plus خلصت للأسف، ومش بنستقبل طلبات جديدة عليه. المتاح بداله رصيد API من قسم الذكاء الاصطناعي.',
        banner: 'images/ai/ai_chatgpt.webp', bannerAnim: 'images/ai/ai_chatgpt-anim.webp',
        packages: [
            { id: 'ai_chatgpt_1m', name: 'ChatGPT Plus — غير متاح حاليًا', duration: 'GPT-4o الأصلي', price: 550, oos: true }
        ]
    },
    {
        id: 'ai_perplexity_pro',
        name: 'Perplexity Pro',
        tag: 'محرك البحث الذكي',
        price: 739,
        desc: 'اشتراك Perplexity Pro لمدة شهر واحد: بحث وتحليل متقدم مع إجابات موثقة بالمصادر ونماذج ذكاء اصطناعي متعددة حسب حدود الخطة. التسليم تفعيل على حسابك بعد تأكيد الدفع.',
        banner: 'images/ai/ai_perplexity_pro.webp', bannerAnim: 'images/ai/ai_perplexity_pro-anim.webp'
    },
    {
        id: 'ai_super_grok',
        name: 'Super Grok (xAI)',
        tag: 'إيلون ماسك الذكي',
        packages: [
            { id: 'ai_super_grok_main', name: 'Super Grok — 980 ج.م', duration: 'إيلون ماسك الذكي', price: 980 },
            { id: 'ai_super_grok_plus', name: 'Grok Plus — شهر واحد — 384 ج.م', duration: 'Grok Plus — شهر واحد', price: 384 }
        ],
        desc: 'اشتراك Grok لمدة شهر واحد للوصول لنماذج xAI المتقدمة بحدود استخدام أعلى من المجاني. التسليم تفعيل على حسابك بعد تأكيد الدفع.',
        banner: 'images/ai/ai_super_grok.webp', bannerAnim: 'images/ai/ai_super_grok-anim.webp'
    },

    // الصوت، الموسيقى، والصور
    {
        id: 'ai_midjourney',
        name: 'Midjourney',
        tag: 'توليد الصور الاحترافي',
        banner: 'images/ai/ai_midjourney.webp', bannerAnim: 'images/ai/ai_midjourney-anim.webp',
        desc: 'اشتراك Midjourney لمدة شهر واحد لتوليد صور احترافية بالذكاء الاصطناعي. باقة Standard للاستخدام المعتاد، وباقة Pro بحدود أعلى ووضع التخفي. التسليم تفعيل على حسابك بعد تأكيد الدفع.',
        packages: [
            { id: 'ai_midjourney_std', name: 'Midjourney Standard — 1,850 ج.م', duration: 'Standard (Fast + Relax)', price: 1850 },
            { id: 'ai_midjourney_pro', name: 'Midjourney Pro — 3,700 ج.م', duration: 'Pro + وضع التخفي', price: 3700 }
        ]
    },
    {
        id: 'ai_suno_pro',
        name: 'Suno AI Pro (شهر)',
        tag: 'إنتاج الأغاني والموسيقى',
        price: 825,
        desc: 'اشتراك Suno AI Pro لمدة شهر واحد: 2,500 نقطة لإنتاج الأغاني والموسيقى بالذكاء الاصطناعي مع حقوق استخدام تجاري حسب شروط الخطة. التسليم تفعيل على حسابك بعد تأكيد الدفع.',
        banner: 'images/ai/ai_suno_pro.webp', bannerAnim: 'images/ai/ai_suno_pro-anim.webp'
    },
    {
        id: 'ai_elevenlabs',
        name: 'ElevenLabs Creator',
        tag: 'دوبلاج وأصوات AI',
        price: 1350,
        desc: 'اشتراك ElevenLabs Creator لمدة شهر واحد: تحويل نص لصوت واستنساخ أصوات بحد شهري 100,000 حرف حسب الخطة. التسليم تفعيل على حسابك بعد تأكيد الدفع.',
        banner: 'images/ai/ai_elevenlabs.webp', bannerAnim: 'images/ai/ai_elevenlabs-anim.webp'
    },
    {
        id: 'ai_muse',
        name: 'Muse AI',
        tag: 'توليد ومونتاج ذكي',
        price: 51,
        desc: 'حساب كامل مخصص للإنتاج المرئي. تنبيه مهم لتوليد الفيديو: لازم لازم لازم الـ VPN يكون شغال على كندا أو سنغافورة أو أمريكا بس — غير كده الخدمة ممكن تفصل عليك وانت بتولّد الفيديو.',
        banner: 'images/ai/ai_muse.webp', bannerAnim: 'images/ai/ai_muse-anim.webp'
    },

    // عائلة جوجل (Google Gemini)
    {
        id: 'gemini_pro',
        name: 'Google Gemini Pro',
        tag: 'عرض حصري ⚡',
        banner: 'images/ai/gemini_pro.webp', bannerAnim: 'images/ai/gemini_pro-anim.webp',
        desc: 'دعوة عائلة جيمناي برو على إيميلك الشخصي: مساحة تخزين 5 تيرا، وضمان 7 أيام لكل شهر اشتراك. التسليم دعوة بتوصلك على حسابك بعد الدفع وتأكيد بلد ملف المدفوعات. ودعوة جيمناي بلس متاحة بـ75 جنيه.',
        packages: [
            { id: 'gemini_pro_invite_3m', name: 'جيمناي برو دعوة عائلة — 3 شهور — 250 ج.م', duration: 'دعوة عائلة 3 شهور', price: 250 },
            { id: 'gemini_pro_invite_6m', name: 'جيمناي برو دعوة عائلة — 6 شهور — 350 ج.م', duration: 'دعوة عائلة 6 شهور', price: 350 },
            { id: 'gemini_plus_invite', name: 'جيمناي بلس دعوة عائلة — 75 ج.م', duration: 'بلس دعوة عائلة', price: 75 }
        ]
    },
    // اشتراك الطلاب (Google Student): منتج تحقق — السعر ثابت بقرار
    // المالك (250 ج) واسم السلة «Google Student (سنة كاملة)» هو مفتاح
    // الكتالوج ومسار التحقق الآلي على صفحة الفاتورة بعد الدفع.
    {
        id: 'google_student',
        name: 'Google Student',
        tag: 'اشتراك الطلاب الرسمي 🎓',
        banner: 'images/ai/gemini_pro.webp', bannerAnim: 'images/ai/gemini_pro-anim.webp',
        desc: 'رسوم تحقق الطالب 250 جنيه لخطة Google AI Pro للطلاب لمدة سنة كاملة على حسابك الشخصي، ومساحة التخزين 5 تيرا. بعد الدفع هتكمل خطوة تحقق الطالب من صفحة فاتورتك، ولازم بطاقة Visa لإكمال عرض جوجل. ما تفتحش لينك التحقق بنفسك قبل ما نرشدك.',
        packages: [
            { id: 'google_student_1y', name: 'Google AI Pro — سنة كاملة (تحقق طلاب) — 250 ج.م', duration: 'سنة كاملة', price: 250 }
        ]
    },

    // جوجل ألترا (Google Gemini Ultra): تفعيل يدوي على حساب العميل أو دعوة
    // عائلة — الأسعار معتمدة من المالك 2026-11-23 (تكلفة المورد + 20% مع
    // تعديل المالك)، واسم السلة «Google Gemini Ultra 5x (شخصي 30 يوم)» إلخ
    // هو مفتاح الكتالوج.
    {
        id: 'gemini_ultra_5x',
        name: 'Google Gemini Ultra 5x',
        tag: 'ضمان 30 يوم ✅',
        banner: 'images/ai/gemini_pro.webp', bannerAnim: 'images/ai/gemini_pro-anim.webp',
        desc: 'اشتراك Gemini Ultra 5x لمدة 30 يوم كاملين: تفعيل شخصي على حسابك أو دعوة عائلة. شروط الضمان: الاشتراك 30 يوم كاملين وعليهم ضمان — أي إلغاء لمدة الاشتراك أو سقوطها بنعوضك بكامل الفرق على طول أو بحساب آخر، لكن الضمان لا يشمل حالات حظر الحساب فقط بسبب سوء الاستخدام.',
        packages: [
            { id: 'gemini_ultra_5x_personal_30d', name: 'Gemini Ultra 5x — شخصي — 4500 ج.م', duration: 'شخصي 30 يوم', price: 4500 },
            { id: 'gemini_ultra_5x_family_30d', name: 'Gemini Ultra 5x — دعوة عائلة — 1875 ج.م', duration: 'دعوة عائلة 30 يوم', price: 1875 }
        ]
    },
    {
        id: 'gemini_ultra_20x',
        name: 'Google Gemini Ultra 20x',
        tag: 'ضمان 30 يوم ✅',
        banner: 'images/ai/gemini_pro.webp', bannerAnim: 'images/ai/gemini_pro-anim.webp',
        desc: 'اشتراك Gemini Ultra 20x شخصي — تفعيل على حسابك الشخصي لمدة 30 يوم كاملين. شروط الضمان: الاشتراك 30 يوم كاملين وعليهم ضمان — أي إلغاء لمدة الاشتراك أو سقوطها بنعوضك بكامل الفرق على طول أو بحساب آخر، لكن الضمان لا يشمل حالات حظر الحساب فقط بسبب سوء الاستخدام.',
        packages: [
            { id: 'gemini_ultra_20x_personal_30d', name: 'Gemini Ultra 20x — شخصي — 8390 ج.م', duration: 'شخصي 30 يوم', price: 8390 }
        ]
    },

    // المونتاج وبناء المواقع بالذكاء الاصطناعي
    {
        id: 'capcut_pro',
        name: 'CapCut Pro + AI',
        tag: 'مونتاج وذكاء اصطناعي 🎬',
        banner: 'images/ai/capcut_pro.webp', bannerAnim: 'images/ai/capcut_pro-anim.webp',
        desc: 'اشتراك CapCut Pro للمونتاج الاحترافي وأدوات الذكاء الاصطناعي زي إزالة الخلفية والقوالب المدفوعة. اختر المدة أو باقة الكريديت المناسبة، والتسليم تفعيل على حسابك بعد تأكيد الدفع.',
        packages: [
            { id: 'capcut_7d', name: '7 أيام — غير متاح حاليًا', duration: '7 أيام', price: 62, oos: true },
            { id: 'capcut_1m', name: 'شهر واحد — 187 ج.م', duration: 'شهر واحد', price: 187 },
            { id: 'capcut_credits', name: 'CapCut PRO 1600 CREDITS — غير متاح حاليًا', duration: 'رصيد رويال', price: 249, oos: true }
        ]
    },
    {
        id: 'lovable_pro',
        name: 'Lovable Pro Lite',
        tag: 'تطوير ويب بالذكاء 💻',
        banner: 'images/ai/lovable_pro.webp', bannerAnim: 'images/ai/lovable_pro-anim.webp',
        desc: 'اشتراك Lovable Pro Lite لمدة 12 شهر: بناء وتطوير تطبيقات ومواقع من أوامر نصية مباشرة. التسليم تفعيل على حسابك بعد تأكيد الدفع.',
        packages: [
            { id: 'lovable_12m', name: '12 شهر (سنة) — 732 ج.م', duration: 'سنة واحدة', price: 732 }
        ]
    },
    {
        id: 'framer_ai',
        name: 'Framer AI',
        tag: 'تصميم مواقع تفاعلية 🌐',
        banner: 'images/ai/framer_ai.webp', bannerAnim: 'images/ai/framer_ai-anim.webp',
        desc: 'اشتراك Framer AI لمدة سنة واحدة: تصميم ونشر مواقع ويب حديثة وسريعة الاستجابة بمساعدة الذكاء الاصطناعي. التسليم تفعيل على حسابك بعد تأكيد الدفع.',
        packages: [
            { id: 'framer_1y', name: 'سنة واحدة (Framer AI 1Y) — 439 ج.م', duration: 'سنة واحدة', price: 439 }
        ]
    },

    // --------------------------------------------------------------------------
    // مفاتيح الـ API للمطورين (قسم «API Token» المنفصل) - ai_api_*
    // --------------------------------------------------------------------------
    {
        id: 'ai_api_claude',
        name: 'API Claude Tokens',
        tag: 'مفاتيح Claude للمطورين',
        banner: 'images/ai/ai_api_claude.webp', bannerAnim: 'images/ai/ai_api_claude-anim.webp',
        desc: 'رصيد API للمطورين يُسلَّم بمفتاح جاهز للاستخدام في البرمجة وأدوات التطوير. باقة رصيد 100 دولار صالحة 30 يوماً بسعر 550 جنيه، والاستهلاك بيتحسب من الرصيد حسب الاستخدام الفعلي.',
        packages: [
            { id: 'ai_api_claude10', name: '10M Tokens — 75 ج.م', duration: 'يومي', price: 75 },
            { id: 'ai_api_claude50', name: '50M Tokens — 285 ج.م', duration: 'يومان', price: 285 },
            { id: 'ai_api_claude_100', name: '30D رصيد $100 — 550 ج.م', duration: '30 يوماً', price: 550 }
        ]
    },
    {
        id: 'ai_api_codex',
        name: 'API CODEX Tokens',
        tag: 'مفاتيح CODEX للمطورين',
        banner: 'images/ai/ai_api_codex.webp', bannerAnim: 'images/ai/ai_api_codex-anim.webp',
        desc: 'رصيد API للمطورين ومحررات الأكواد يُسلَّم بمفتاح جاهز للاستخدام. اختر حجم الرصيد المناسب، والاستهلاك بيتحسب من الرصيد حسب الاستخدام الفعلي.',
        packages: [
            { id: 'ai_api_codex10', name: '10M Tokens — 75 ج.م', duration: 'يومي', price: 75 },
            { id: 'ai_api_codex50', name: '50M Tokens — 185 ج.م', duration: 'يومان', price: 185 },
            { id: 'ai_api_codex100', name: '100M Tokens — 310 ج.م', duration: '3 أيام', price: 310 }
        ]
    }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { aiProducts };
} else {
  window.aiProducts = aiProducts;
}

// ==============================================================================
// توحيد البيانات (منع التضارب):
// كل منتجات وباقات الذكاء الاصطناعي تُكتب هنا فقط (ai-tools.js) بمصدر واحد.
// ولأن البحث في الموقع يقرأ subscriptionsData فقط، نُسجّل نفس الباقات فيها
// تلقائياً بلا أي كتابة يدوية، فتظهر نتيجة البحث بنفس سعر البطاقة تماماً.
// لا تُعد كتابة أسعار الذكاء الاصطناعي داخل subscriptions.js بعد الآن.
// ==============================================================================
if (typeof subscriptionsData !== 'undefined' && Array.isArray(subscriptionsData)) {
  aiProducts.forEach(function (p) {
    if (subscriptionsData.some(function (s) { return s.id === p.id; })) return;
    subscriptionsData.push({
      id: p.id,
      name: p.name,
      category: 'ai',
      description: p.description || p.desc || '',
      packages: p.packages || [{ id: p.id, name: p.tag || p.name, duration: p.tag, price: p.price }]
    });
  });
}

// ==============================================================================
// قسم «API Token» المنفصل — يُبنى وقت التحميل من غير تعديل app.js أو index.html.
// يفصل مفاتيح ai_api_* عن برامج الذكاء في قسم مستقل، ويضيف القسم إلى الشريط
// العلوي ومركز الأقسام والقائمة الجانبية، ويسجّل باقات رصيد API في البحث.
// ==============================================================================
(function () {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  var CDN = 'images/hero/';

  window.playBgAnim = function (el) {
    if (!el) return;
    var animUrl = el.getAttribute('data-anim');
    if (!animUrl) return;
    el.removeAttribute('data-anim');
    el.style.backgroundImage = 'url(\'' + animUrl + '\')';
    var badge = el.querySelector('.migo-anim-badge');
    if (badge) badge.remove();
  };

  var ANIM_BADGE = '<span class="migo-anim-badge" style="position:absolute;inset-inline-end:8px;bottom:8px;z-index:30;width:30px;height:30px;border-radius:9999px;background:rgba(5, 10, 31,.72);border:1px solid #7c3aed;color:#22d3ee;display:flex;align-items:center;justify-content:center;font-size:12px;line-height:1;pointer-events:none;backdrop-filter:blur(4px)">\u25B6</span>';

  function cardHtml(a) {
    var pkgs = a.packages || [{ name: a.tag || a.name, price: a.price, duration: a.tag }];
    var p0 = calculateAutoPrice(pkgs[0].price);
    var banner = a.banner || (CDN + 'slide-ai.svg');
    var opts = pkgs.map(function (pkg, i) {
      var lbl = String(pkg.name || '').split(' — ').filter(function (seg) { return !/ج\.م|جنيه/.test(seg); }).join(' — ')
        .replace(/\bTokens\b/gi, 'توكن').replace(/CapCut PRO (\d+) CREDITS/i, 'كاب كات برو $1 كريدت');
      lbl = pkg.oos ? lbl + ' — غير متاح' : lbl + ' — ' + calculateAutoPrice(pkg.price).toLocaleString('en-US') + ' جنيه';
      return '<option value="' + i + '" data-price="' + pkg.price + '"' + (pkg.oos ? ' disabled' : '') + '>' + lbl + '</option>';
    }).join('');
    return '<div class="sky-card border rounded-2xl overflow-hidden flex flex-col justify-between shadow-lg">' +
      '<div class="h-28 sm:h-32 relative bg-cover bg-center" style="background-image: url(\'' + banner + '\');" ' + (a.bannerAnim ? 'data-anim="' + a.bannerAnim + '" onclick="playBgAnim(this)"' : '') + '>' + (a.bannerAnim ? ANIM_BADGE : '') +
        '<div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent p-3 flex flex-col justify-between">' +
          '<span class="text-[9px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 px-2.5 py-0.5 rounded-full font-bold w-fit">' + (a.badge || a.tag || 'API') + '</span>' +
          '<h3 class="font-extrabold text-sm sm:text-base text-white drop-shadow-md">' + a.name + '</h3>' +
        '</div>' +
      '</div>' +
      '<div class="p-3 bg-slate-900/60 flex-1 flex flex-col justify-between">' +
        '<p class="text-[10px] text-gray-400 mb-2">' + (a.description || a.desc || '') + '</p>' +
        '<div>' +
          '<div class="flex justify-between items-center mb-1.5">' +
            '<label class="text-[11px] font-bold text-gray-300" for="ai_pkg_' + a.id + '">اختر الباقة:</label>' +
            '<span id="ai_price_' + a.id + '" class="text-xs font-extrabold text-violet-400 font-mono">' + p0.toLocaleString() + ' ج.م</span>' +
          '</div>' +
          '<select id="ai_pkg_' + a.id + '" onchange="updateCardPriceDisplay(\'ai\', \'' + a.id + '\')" class="w-full bg-slate-950 border border-slate-700 rounded-xl p-2 text-xs text-indigo-300 font-bold outline-none mb-2">' + opts + '</select>' +
        '</div>' +
        '<div class="pt-2 border-t border-slate-800 flex gap-2">' +
          '<button onclick="handleAIAction(\'' + a.id + '\', true)" class="flex-1 bg-violet-500 hover:bg-violet-400 text-slate-950 font-bold text-xs py-2 rounded-xl cursor-pointer shadow">اشترِ الآن ⚡</button>' +
          '<button onclick="handleAIAction(\'' + a.id + '\', false)" class="sky-btn font-bold text-xs px-3 py-2 rounded-xl cursor-pointer shadow">أضف للسلة 🛒</button>' +
        '</div>' +
      '</div></div>';
  }

  function injectCss() {
    if (document.getElementById('migoApiCss')) return;
    var s = document.createElement('style');
    s.id = 'migoApiCss';
    s.textContent = '#apiTokensContainer .sky-card > div:first-child{height:auto!important;aspect-ratio:1/1!important;background-size:cover!important;background-repeat:no-repeat!important;background-position:center!important;background-color:transparent!important;}';
    document.head.appendChild(s);
  }

  function cloneLink(anchor, href, inner) {
    var c = anchor.cloneNode(true);
    c.setAttribute('href', href);
    c.innerHTML = inner;
    anchor.parentNode.insertBefore(c, anchor.nextSibling);
  }

  function ensureRegistered() {
    if (typeof subscriptionsData === 'undefined' || !Array.isArray(subscriptionsData)) return;
    aiProducts.forEach(function (p) {
      if (subscriptionsData.some(function (s) { return s.id === p.id; })) return;
      subscriptionsData.push({
        id: p.id, name: p.name, category: 'ai',
        description: p.description || p.desc || '',
        packages: p.packages || [{ id: p.id, name: p.tag || p.name, duration: p.tag, price: p.price }]
      });
    });
    [
      { id: 'api_10', name: 'API Credit Starter ($10)', duration: '$10 رصيد', price: 620 },
      { id: 'api_30', name: 'API Credit Pro ($30)', duration: '$30 رصيد', price: 1860 },
      { id: 'api_125', name: 'API Credit Business ($125)', duration: '$125 رصيد', price: 7750 }
    ].forEach(function (b) {
      if (subscriptionsData.some(function (s) { return s.id === b.id; })) return;
      subscriptionsData.push({ id: b.id, name: b.name, category: 'api', description: 'باقة رصيد API للمطورين', packages: [{ id: b.id, name: b.name, duration: b.duration, price: b.price }] });
    });
  }

  function renderCards() {
    var ai = (typeof aiProducts !== 'undefined' && aiProducts) ? aiProducts : null;
    if (!ai || !ai.length || typeof calculateAutoPrice !== 'function') return false;
    var aiC = document.getElementById('aiCardsContainer');
    var apiC = document.getElementById('apiTokensContainer');
    if (!aiC || !apiC) return false;
    var isApi = function (p) { return /^ai_api_/.test(p.id); };
    // Preserve the visitor's package selections across the rebuild, or every
    // re-render would silently reset each card to its first package.
    var prevSel = {};
    [aiC, apiC].forEach(function (c) {
      var sels = c.querySelectorAll('select[id^="ai_pkg_"]');
      for (var i = 0; i < sels.length; i++) prevSel[sels[i].id] = sels[i].value;
    });
    aiC.innerHTML = ai.filter(function (p) { return !isApi(p) && !(p.packages && p.packages.length && p.packages.every(function (x) { return x.oos; })); }).map(cardHtml).join('');
    apiC.innerHTML = ai.filter(isApi).map(cardHtml).join('');
    Object.keys(prevSel).forEach(function (id) {
      var s = document.getElementById(id);
      if (s && prevSel[id] !== '' && s.querySelector('option[value="' + prevSel[id] + '"]')) {
        s.value = prevSel[id];
        if (typeof updateCardPriceDisplay === 'function') updateCardPriceDisplay('ai', id.slice('ai_pkg_'.length));
      }
    });
    return true;
  }

  function construct() {
    if (document.getElementById('sec-apitoken')) return true;
    var aiSection = document.getElementById('sec-ai');
    if (!aiSection) return false;

    var sec = document.createElement('section');
    sec.id = 'sec-apitoken';
    sec.className = 'sky-surface p-5 sm:p-6 scroll-mt-24';
    sec.innerHTML =
      '<div class="mb-4">' +
        '<span class="pill-badge font-mono-code">API TOKENS</span>' +
        '<h2 class="text-lg font-bold text-white mt-1">مفاتيح API ورصيد المطورين</h2>' +
      '</div>' +
      '<div id="apiTokensContainer" class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5"></div>';

    // move the existing rates / API-credit panel (direct child of #sec-ai) into the new section
    var panel = null;
    for (var i = 0; i < aiSection.children.length; i++) {
      var ch = aiSection.children[i];
      if (ch.className && ch.className.indexOf('sky-card') !== -1) { panel = ch; break; }
    }
    if (panel) sec.appendChild(panel);
    aiSection.parentNode.insertBefore(sec, aiSection.nextSibling);

    // links: clone the AI ones (top pill, hub card, hamburger)
    var links = document.querySelectorAll('a[href="#sec-ai"]');
    for (var j = 0; j < links.length; j++) {
      var a = links[j];
      if (a.className && a.className.indexOf('sky-card') !== -1) {
        cloneLink(a, '#sec-apitoken',
          '<span class="sec-ic" aria-hidden="true"><svg viewBox="0 0 24 24" class="sec-ico"><circle cx="8" cy="15.5" r="3.5"/><path d="M10.6 13.4L19.5 4.5M16.5 6.5l2 2M14.5 8.5l2 2"/></svg></span>' +
          '<span class="text-xs font-bold text-white">API Token</span>' +
          '<span class="text-[10px] text-slate-400">مفاتيح ورصيد المطورين</span>');
      } else if (a.getAttribute('onclick') && a.getAttribute('onclick').indexOf('toggleSidebar') !== -1) {
        cloneLink(a, '#sec-apitoken', '<span class="flex items-center gap-2.5"><span class="w-6 h-6 shrink-0 rounded-lg flex items-center justify-center" style="background:rgba(124,58,237,.13)"><i class="fa-solid fa-key text-[12px]" style="color:#22d3ee"></i></span><span class="text-[13px] font-medium">مفاتيح API والرصيد</span></span>');
      } else {
        cloneLink(a, '#sec-apitoken', 'API Token');
      }
    }
    // rename the AI links (drop the "APIs" wording)
    var aiLinks = document.querySelectorAll('a[href="#sec-ai"]');
    for (var k = 0; k < aiLinks.length; k++) {
      var l = aiLinks[k];
      if (l.className && l.className.indexOf('sky-card') !== -1) continue;
      if (l.getAttribute('onclick') && l.getAttribute('onclick').indexOf('toggleSidebar') !== -1) {
        if (l.textContent.indexOf('APIs') !== -1) l.innerHTML = '<span class="flex items-center gap-2.5"><span class="w-6 h-6 shrink-0 rounded-lg flex items-center justify-center" style="background:rgba(124,58,237,.13)"><i class="fa-solid fa-robot text-[12px]" style="color:#22d3ee"></i></span><span class="text-[13px] font-medium">الذكاء الاصطناعي</span></span>';
      } else if (l.textContent.indexOf('AI & APIs') !== -1) {
        l.textContent = 'الذكاء الاصطناعي';
      }
    }
    var aiH2 = aiSection.querySelector('h2');
    if (aiH2 && aiH2.textContent.indexOf('API') !== -1) aiH2.textContent = 'الذكاء الاصطناعي';

    injectCss();
    return true;
  }

  function tick() {
    var ai = (typeof aiProducts !== 'undefined' && aiProducts) ? aiProducts : null;
    if (!ai || !ai.length || typeof calculateAutoPrice !== 'function') return false;
    ensureRegistered();
    construct();
    return renderCards();
  }

  function start() {
    var tries = 0;
    (function attempt() {
      tries++;
      var ok = false;
      try { ok = tick(); } catch (e) { ok = false; }
      if (!ok && tries <= 60) { setTimeout(attempt, 150); }
      else {
        // a couple of late passes to override app.js's own render if it lands after us
        setTimeout(function () { try { tick(); } catch (e) {} }, 500);
        setTimeout(function () { try { tick(); } catch (e) {} }, 1500);
      }
    })();
  }
  // Start reliably: 'load' alone can stay pending for a long time when a
  // subresource hangs, which silently skipped the split. tick() already
  // retries until its data exists, so queue start from several triggers.
  var startQueued = false;
  function queueStart() { if (startQueued) return; startQueued = true; setTimeout(start, 250); }
  if (document.readyState === 'complete') queueStart();
  else {
    window.addEventListener('load', queueStart);
    document.addEventListener('DOMContentLoaded', function () { setTimeout(queueStart, 1500); });
    setTimeout(queueStart, 3000);
  }
})();
