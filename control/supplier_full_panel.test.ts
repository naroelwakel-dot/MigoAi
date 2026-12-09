/**
 * اختبارات صفحة المورد الموحّدة (مرحلة الربط ٦) —
 * `deno test control/supplier_full_panel.test.ts`: الكتلة
 * النقية PURE-SUPFULL بتتسلّق من control.html وبتتدرّب،
 * وفحوص توصيل ساكنة على الصفحة وأزرار فتحها.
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
  supFullBalanceText: (b: unknown, k: unknown) => string;
  supFullParam: (k: string, key: string) => string;
}

const begin = html.indexOf("/*PURE-SUPFULL-BEGIN*/");
const end = html.indexOf("/*PURE-SUPFULL-END*/");
if (begin < 0 || end < 0 || end <= begin) {
  throw new Error("PURE-SUPFULL block not found in control.html");
}
const pure = (new Function(
  html.slice(begin, end) +
    "\nreturn { supFullBalanceText, supFullParam };",
) as () => PureApi)();

Deno.test("supFullBalanceText: أرصدة المحرك", () => {
  eq(
    pure.supFullBalanceText({ balance: 7000, currency: "USD" }, "engine"),
    "70 دولار",
    "engine usd minor to major",
  );
  eq(
    pure.supFullBalanceText({ balance: 250, currency: "EUR" }, "engine"),
    "2.5 EUR",
    "engine other currency",
  );
  eq(pure.supFullBalanceText(null, "engine"), "قراءة الرصيد فشلت دلوقتي", "engine null");
  eq(
    pure.supFullBalanceText(null, "engine_failed"),
    "قراءة الرصيد فشلت دلوقتي",
    "engine failed",
  );
});

Deno.test("supFullBalanceText: رصيد لَها ومن غير ربط", () => {
  eq(
    pure.supFullBalanceText(
      { ok: true, points: 0, credit: 2, usd_text: "$0.00" },
      "laha",
    ),
    "0 نقطة · كريديت 2 ($0.00)",
    "laha balance",
  );
  eq(
    pure.supFullBalanceText({ ok: false }, "laha"),
    "قراءة الرصيد فشلت دلوقتي",
    "laha failed",
  );
  eq(
    pure.supFullBalanceText(null, null),
    "مفيش ربط رصيد حي للمورد ده — حركاته باينة في الدفتر تحت",
    "no live balance",
  );
});

Deno.test("supFullParam: بارامتر الصفحة", () => {
  eq(pure.supFullParam("provider", "bunny-ai"), "provider=bunny-ai", "provider");
  eq(
    pure.supFullParam("supplier", "Pixel Verification"),
    "supplier=Pixel%20Verification",
    "supplier encoded",
  );
});

Deno.test("supplier full page: التوصيل الساكن", () => {
  ok(html.includes('id="supFull"'), "page container");
  ok(html.includes('id="supLists"'), "lists wrapper");
  ok(html.includes('"/control/bot-supplier-full?"'), "full read wired");
  ok(html.includes('"/control/bot-supplier-history?provider="'), "history pager wired");
  ok(html.includes("data-sup-full"), "engine open button");
  ok(html.includes("data-sup-full-name"), "registry open button");
  ok(html.includes("openSupplierFull"), "opener defined");
  ok(html.includes("renderSupplierLedger"), "ledger reused");
});
