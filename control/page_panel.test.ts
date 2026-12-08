/**
 * اختبارات لوحة رسايل الصفحة (مرحلة الربط ٣) —
 * `deno test control/page_panel.test.ts`: الكتلة النقية
 * PURE-PAGE بتتسلّق من control.html وبتتدرّب، وفحوص توصيل
 * ساكنة على الشاشة والتنقّل والنداء.
 */
const html = await Deno.readTextFile(
  new URL("../control.html", import.meta.url),
);

function eq(actual: unknown, expected: unknown, label: string) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) throw new Error(`${label}: expected ${e}, got ${a}`);
}
function ok(cond: unknown, label: string) {
  if (!cond) throw new Error(`${label}: expected truthy`);
}

interface PureApi {
  pageManualStatusLabel: (s: unknown) => string;
  pageCountsLine: (c: unknown) => string;
}

const begin = html.indexOf("/*PURE-PAGE-BEGIN*/");
const end = html.indexOf("/*PURE-PAGE-END*/");
if (begin < 0 || end < 0 || end <= begin) {
  throw new Error("PURE-PAGE block not found in control.html");
}
const pure = (new Function(
  html.slice(begin, end) +
    "\nreturn { pageManualStatusLabel, pageCountsLine };",
) as () => PureApi)();

Deno.test("pageManualStatusLabel: ترجمة حالات المسار اليدوي", () => {
  eq(pure.pageManualStatusLabel("submitted"), "اترفع للتفعيل", "submitted");
  eq(pure.pageManualStatusLabel("ready"), "جاهز للرفع", "ready");
  eq(
    pure.pageManualStatusLabel("paid"),
    "الدفع اتأكد — بيكمل بياناته",
    "paid",
  );
  eq(pure.pageManualStatusLabel("collecting"), "بيجمع بياناته", "collecting");
  eq(pure.pageManualStatusLabel("started"), "بدأ المسار اليدوي", "started");
  eq(pure.pageManualStatusLabel("???"), "بدأ المسار اليدوي", "fallback");
});

Deno.test("pageCountsLine: سطر عدّادات الصفحة", () => {
  eq(
    pure.pageCountsLine({
      conversations: 324,
      comments: 97,
      manual: 41,
      pending: 2,
    }),
    "محادثات اتعاملت: 324 · تعليقات اتعاملت: 97 · عملاء تفعيل يدوي: 41 · تصعيدات معلّقة: 2",
    "full line",
  );
  eq(pure.pageCountsLine(null), "—", "null placeholder");
});

Deno.test("التوصيل: شاشة رسايل الصفحة موجودة ومتوصلة بالتنقّل والنداء", () => {
  ok(html.includes('id="pageMain"'), "pageMain exists");
  ok(html.includes('id="pagePending"'), "pending box");
  ok(html.includes('id="pageManual"'), "manual box");
  ok(html.includes('id="pageRecent"'), "recent box");
  ok(html.includes('page: "رسايل الصفحة"'), "view title");
  ok(html.includes('["page", "رسايل الصفحة"]'), "more-menu entry");
  ok(html.includes("page: ensurePageLoaded"), "ensure map entry");
  ok(html.includes('"/control/bot-page-state"'), "state call");
  ok(html.includes("function loadPageState("), "loader exists");
});
