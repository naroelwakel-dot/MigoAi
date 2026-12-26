/**
 * اختبارات منطق شاشة «عملاء المساعد» النقي في اللوحة —
 * `deno test control/assistant_panel.test.ts`
 * المنطق النقي عايش جوه سكربت اللوحة في control.html بين
 * علامتي PURE-ASSISTANT — الاختبارات بتقراه من هناك حرفيًا.
 * القاعدة: صاحب الجلسة باسم مفهوم، الرصيد من غير تقريب
 * يخفي كسور، ومفيش وقت مخترع.
 */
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
  astOwnerWord: (owner: string | null) => string;
  astCreditText: (credit: number) => string;
  astWhenText: (epochSec: number | null) => string;
  astRoleWord: (role: string) => string;
  astSummaryOf: (
    payload: { customers?: { messages?: number; files?: number }[] } | null,
  ) => { customers: number; messages: number; files: number };
}

const PB = "/*PURE-ASSISTANT-BEGIN*/";
const PE = "/*PURE-ASSISTANT-END*/";
const begin = html.indexOf(PB);
const end = html.indexOf(PE);
if (begin < 0 || end <= begin) {
  throw new Error("pure assistant block markers not found in control.html");
}
const pure = (new Function(
  html.slice(begin, end) +
    "\nreturn { astOwnerWord, astCreditText, astWhenText, astRoleWord, astSummaryOf };",
) as () => PureApi)();

Deno.test("صاحب الجلسة باسم مفهوم وغيابه بيتصرح بيه", () => {
  eq(pure.astOwnerWord("jonathan"), "جوناثان", "jonathan");
  eq(pure.astOwnerWord("karim"), "كريم", "karim");
  eq(pure.astOwnerWord(null), "لسه مفيش صاحب جلسة", "none");
});

Deno.test("الرصيد بيظهر بكسوره من غير تقريب مخفي", () => {
  eq(pure.astCreditText(0.4802), "الرصيد: 0.4802 كريدت", "fraction kept");
  eq(pure.astCreditText(0.43), "الرصيد: 0.43 كريدت", "trailing zeros trimmed");
  eq(pure.astCreditText(5), "الرصيد: 5.0 كريدت", "whole");
});

Deno.test("الوقت من طابع الخادم وغيابه مش معروف", () => {
  eq(pure.astWhenText(null), "مش معروف", "no invented time");
  ok(pure.astWhenText(1798198419).includes("2026"), "real timestamp");
});

Deno.test("دور الرسالة وملخص القائمة", () => {
  eq(pure.astRoleWord("assistant"), "المساعد", "assistant");
  eq(pure.astRoleWord("user"), "العميل", "user");
  eq(
    pure.astSummaryOf({
      customers: [{ messages: 18, files: 1 }, { messages: 27, files: 0 }],
    }),
    { customers: 2, messages: 45, files: 1 },
    "summary counts",
  );
  eq(pure.astSummaryOf(null), { customers: 0, messages: 0, files: 0 }, "empty");
});

Deno.test("الشاشة مربوطة: قائمة وملف عميل وتحديث ورجوع", () => {
  ok(html.includes('<main id="assistantMain"'), "screen present");
  ok(html.includes('api("/control/assistant-customers")'), "list wired");
  ok(html.includes('"/control/assistant-customer?uid="'), "detail wired");
  ok(html.includes('$("astReloadBtn").addEventListener("click", loadAssistantCustomers)'), "reload wired");
  ok(html.includes('$("astBackBtn").addEventListener("click"'), "back to list wired");
  ok(html.includes('["assistant", "عملاء المساعد"]'), "linked in المزيد");
});
