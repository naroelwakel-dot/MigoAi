/**
 * اختبارات بيانات الطلب الكاملة في ورقة الطلب (أمر ساهر
 * 2026-12-09) — `deno test control/orders_data_panel.test.ts`:
 * الكتلة النقية PURE-ORDDATA بتتسلّق من control.html
 * وبتتدرّب، وفحوص توصيل ساكنة على قسم البيانات.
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
  ordSupplierOrder: (o: unknown) => Record<string, unknown> | null;
  ordInputRows: (o: unknown) => [string, unknown][];
}

const begin = html.indexOf("/*PURE-ORDDATA-BEGIN*/");
const end = html.indexOf("/*PURE-ORDDATA-END*/");
if (begin < 0 || end < 0 || end <= begin) {
  throw new Error("PURE-ORDDATA block not found in control.html");
}
const pure = (new Function(
  html.slice(begin, end) +
    "\nreturn { ordSupplierOrder, ordInputRows };",
) as () => PureApi)();

const ORDER = {
  full_record: {
    raw: {
      success: true,
      order: {
        order_id: 777,
        order_code: "API-3635-261128172535",
        product_name: "CapCut Teams 1Month 1600 AI Credits",
        delivered_item: "Item 1: Email|x|Password|y",
        total_charged: 1.35,
        remaining_balance: 0.6,
      },
    },
    inputs: { email: "a@b.c" },
  },
};

Deno.test("ordSupplierOrder: بيستخرج طلب المورد من السجل", () => {
  const so = pure.ordSupplierOrder(ORDER);
  ok(so, "supplier order");
  eq(so!.order_code, "API-3635-261128172535", "order code");
  eq(so!.delivered_item, "Item 1: Email|x|Password|y", "delivered");
  eq(pure.ordSupplierOrder({}), null, "no record");
  eq(pure.ordSupplierOrder({ full_record: {} }), null, "no raw");
  eq(pure.ordSupplierOrder(null), null, "null order");
});

Deno.test("ordInputRows: مدخلات الطلب صفوف", () => {
  eq(pure.ordInputRows(ORDER), [["email", "a@b.c"]], "rows");
  eq(pure.ordInputRows({ full_record: { inputs: {} } }), [], "empty");
  eq(pure.ordInputRows({}), [], "missing");
});

Deno.test("ordDataHtml: القسم مربوط في ورقة الطلب", () => {
  ok(html.includes("function ordDataHtml(o)"), "renderer exists");
  ok(html.includes("html += ordDataHtml(o);"), "wired into detail");
  ok(html.includes("بيانات الطلب الكاملة"), "section title");
  ok(html.includes("بيانات التسليم"), "delivery field");
  ok(html.includes("كود طلب المورد"), "supplier code field");
  ok(html.includes("السجل الكامل للطلب"), "full record fold");
});
