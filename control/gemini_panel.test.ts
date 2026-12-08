// اختبارات شاشة بوت جيميني في اللوحة —
// `deno test control/gemini_panel.test.ts`
// المنطق النقي عايش جوه سكربت اللوحة في control.html بين
// علامتي PURE-GEMINI — الاختبارات دي بتقراه من هناك حرفيًا
// وبتشغّله، وبتتحقق من توصيل الشاشة (قسم + تنقّل + نداءات).
import html from "../control.html" with { type: "text" };

function eq(actual: unknown, expected: unknown, label: string) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) throw new Error(`${label}: expected ${e}, got ${a}`);
}
function ok(cond: boolean, label: string) {
  if (!cond) throw new Error(`${label}: expected truthy`);
}

interface PureApi {
  geminiStatusLabel: (s: unknown) => string;
  geminiOrderWho: (o: unknown) => string;
  geminiGatewayLine: (g: unknown) => string;
}

const PB = "/*PURE-GEMINI-BEGIN*/";
const PE = "/*PURE-GEMINI-END*/";
const begin = html.indexOf(PB);
const end = html.indexOf(PE);
if (begin < 0 || end <= begin) {
  throw new Error("pure gemini block markers not found in control.html");
}
const pure = (new Function(
  html.slice(begin, end) +
    "\nreturn { geminiStatusLabel, geminiOrderWho, geminiGatewayLine };",
) as () => PureApi)();

Deno.test("geminiStatusLabel: ترجمة حالات الطلبات لكلام واضح", () => {
  eq(pure.geminiStatusLabel("awaiting_admin"), "بانتظار الموافقة", "awaiting");
  eq(pure.geminiStatusLabel("submitted"), "اترفع للتفعيل", "submitted");
  eq(pure.geminiStatusLabel("success"), "ناجح", "success");
  eq(pure.geminiStatusLabel("failed"), "فاشل", "failed");
  eq(pure.geminiStatusLabel("rejected"), "مرفوض", "rejected");
  eq(pure.geminiStatusLabel("حالة غريبة"), "حالة غريبة", "unknown passes");
  eq(pure.geminiStatusLabel(null), "—", "null placeholder");
});

Deno.test("geminiOrderWho: اسم العميل قبل رقم المحادثة", () => {
  eq(
    pure.geminiOrderWho({ page_customer: "Tamer Nemiry", chat_id: 0 }),
    "Tamer Nemiry",
    "page customer name",
  );
  eq(
    pure.geminiOrderWho({ page_customer: "", chat_id: 12345 }),
    "محادثة 12345",
    "chat id fallback",
  );
  eq(pure.geminiOrderWho({}), "—", "empty placeholder");
  eq(pure.geminiOrderWho(null), "—", "null placeholder");
});

Deno.test("geminiGatewayLine: سطر حالة البوابة والأكواد", () => {
  eq(
    pure.geminiGatewayLine({
      pool: { free_uses: 2, free_keys: 2, total_keys: 18 },
      gateway: { queue: { queued: 5432, subscribing: 200 } },
    }),
    "أكواد جاهزة: 2 استخدام في 2 كود من 18 · طابور البوابة: 5432 في الانتظار و200 بيتنفّذ دلوقتي",
    "full line",
  );
  eq(
    pure.geminiGatewayLine({
      pool: { free_uses: 0, free_keys: 0, total_keys: 18 },
      gateway: { queue: null },
    }),
    "أكواد جاهزة: 0 استخدام في 0 كود من 18 · طابور البوابة: مش متاح دلوقتي",
    "no queue line",
  );
  eq(pure.geminiGatewayLine(null), "—", "null placeholder");
});

Deno.test("التوصيل: شاشة بوت جيميني موجودة ومتوصلة بالتنقّل والنداءات", () => {
  ok(html.includes('id="geminiMain"'), "gemini main section");
  ok(html.includes('id="gemPending"'), "pending approvals box");
  ok(html.includes('id="gemOrders"'), "orders box");
  ok(html.includes('gemini: "بوت جيميني"'), "view title");
  ok(html.includes('["gemini", "بوت جيميني"]'), "more-menu entry");
  ok(html.includes("gemini: ensureGeminiLoaded"), "ensure map entry");
  ok(html.includes("function ensureGeminiLoaded(){"), "loader defined");
  ok(html.includes('"/control/bot-gemini-orders?limit="'), "orders call");
  ok(html.includes('"/control/bot-gemini-action"'), "action call");
  ok(html.includes('"/control/bot-gemini-action-status?id="'), "status call");
  ok(html.includes('id="gemKeys"'), "gateway keys box");
  ok(html.includes('"/control/bot-gemini-gateway"'), "gateway call");
  ok(html.includes("data-gem-confirm="), "confirm buttons rendered");
  ok(html.includes("data-gem-do="), "execute buttons rendered");
});
