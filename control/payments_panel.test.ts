/**
 * اختبارات لوحة الدفع وP2P (مرحلة الربط ٤) —
 * `deno test control/payments_panel.test.ts`: الكتلة النقية
 * PURE-PAYMENTS بتتسلّق من control.html وبتتدرّب، وفحوص
 * توصيل ساكنة على الشاشة والتنقّل والنداءات.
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
  payOrderStatusLabel: (s: unknown) => string;
  payRailLabel: (r: unknown) => string;
  payEventStateLabel: (ev: unknown) => string;
  payCountsLine: (d: unknown) => string;
}

const begin = html.indexOf("/*PURE-PAYMENTS-BEGIN*/");
const end = html.indexOf("/*PURE-PAYMENTS-END*/");
if (begin < 0 || end < 0 || end <= begin) {
  throw new Error("PURE-PAYMENTS block not found in control.html");
}
const pure = (new Function(
  html.slice(begin, end) +
    "\nreturn { payOrderStatusLabel, payRailLabel, payEventStateLabel, payCountsLine };",
) as () => PureApi)();

Deno.test("payOrderStatusLabel: ترجمة حالات أوامر P2P", () => {
  eq(pure.payOrderStatusLabel(10), "بانتظار دفع المشتري", "10");
  eq(pure.payOrderStatusLabel(20), "المشتري دفع — بانتظار التحرير", "20");
  eq(pure.payOrderStatusLabel(50), "مكتمل", "50");
  eq(pure.payOrderStatusLabel(99), "حالة 99", "fallback");
});

Deno.test("payRailLabel: ترجمة وسائل الدفع", () => {
  eq(pure.payRailLabel("vodafone"), "فودافون كاش", "vodafone");
  eq(pure.payRailLabel("instapay"), "InstaPay", "instapay");
  eq(pure.payRailLabel("etisalat"), "اتصالات كاش", "etisalat");
  eq(pure.payRailLabel(null), "—", "null");
});

Deno.test("payEventStateLabel: حالة حدث SMS", () => {
  eq(
    pure.payEventStateLabel({ consumed_by_order: "2127" }),
    "استهلكه طلب 2127",
    "consumed",
  );
  eq(
    pure.payEventStateLabel({ matched_order_id: "55" }),
    "مربوط بطلب 55",
    "order",
  );
  eq(
    pure.payEventStateLabel({ matched_topup_id: "9" }),
    "مربوط بشحن محفظة",
    "topup",
  );
  eq(pure.payEventStateLabel({ match_state: "matched" }), "متطابق", "matched");
  eq(pure.payEventStateLabel({}), "لسه مش مربوط بطلب", "unmatched");
  eq(pure.payEventStateLabel(null), "—", "null");
});

Deno.test("payCountsLine: سطر عدّادات الدفع", () => {
  eq(
    pure.payCountsLine({
      orders: [{}, {}],
      awaiting_release: 1,
      events: [{}, {}, {}],
    }),
    "أوامر معلّقة: 2 · بانتظار التحرير: 1 · أحداث SMS (٢٤ ساعة): 3",
    "full line",
  );
  eq(pure.payCountsLine(null), "—", "null placeholder");
});

Deno.test("payments screen: التوصيل الساكن", () => {
  ok(html.includes('id="paymentsMain"'), "screen exists");
  ok(html.includes('id="payOrders"'), "orders container");
  ok(html.includes('id="payEvents"'), "events container");
  ok(html.includes('"/control/bot-payments"'), "read wired");
  ok(html.includes('"/control/bot-payment-action"'), "action wired");
  ok(html.includes('"/control/bot-payment-action-status?id="'), "poll wired");
  ok(html.includes("data-pay-release"), "release button hook");
  ok(html.includes("ensurePaymentsLoaded"), "lazy loader");
});
