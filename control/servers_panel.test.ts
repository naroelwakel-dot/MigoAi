/**
 * اختبارات لوحة السيرفرات (مرحلة الربط ٥) —
 * `deno test control/servers_panel.test.ts`: الكتلة النقية
 * PURE-SERVERS بتتسلّق من control.html وبتتدرّب، وفحوص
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
  srvStateLabel: (a: unknown) => string;
  srvUptimeLabel: (s: unknown) => string;
  srvFactsLine: (h: unknown) => string;
  srvAgeLabel: (a: unknown) => string;
}

const begin = html.indexOf("/*PURE-SERVERS-BEGIN*/");
const end = html.indexOf("/*PURE-SERVERS-END*/");
if (begin < 0 || end < 0 || end <= begin) {
  throw new Error("PURE-SERVERS block not found in control.html");
}
const pure = (new Function(
  html.slice(begin, end) +
    "\nreturn { srvStateLabel, srvUptimeLabel, srvFactsLine, srvAgeLabel };",
) as () => PureApi)();

Deno.test("srvStateLabel: ترجمة حالات الخدمة", () => {
  eq(pure.srvStateLabel("active"), "شغالة", "active");
  eq(pure.srvStateLabel("inactive"), "واقفة", "inactive");
  eq(pure.srvStateLabel("failed"), "فاصلة", "failed");
  eq(pure.srvStateLabel("unknown"), "غير معروفة", "unknown");
});

Deno.test("srvUptimeLabel: مدة التشغيل", () => {
  eq(pure.srvUptimeLabel(90061), "1 يوم و1 ساعة", "days");
  eq(pure.srvUptimeLabel(3661), "1 ساعة و1 دقيقة", "hours");
  eq(pure.srvUptimeLabel(null), "—", "null");
});

Deno.test("srvFactsLine + srvAgeLabel: سطور الحالة", () => {
  eq(
    pure.srvFactsLine({
      uptime_s: 90061,
      load1: 0.5,
      disk_used_pct: 64.9,
      mem_used_pct: 52.6,
    }),
    "شغال من 1 يوم و1 ساعة · الحمل 0.5 · القرص 64.9% · الذاكرة 52.6%",
    "facts",
  );
  eq(pure.srvAgeLabel(null), "مفيش لقطة مزامنة لسه", "no snapshot");
  eq(pure.srvAgeLabel(30), "لقطة حديثة (أقل من دقيقتين)", "fresh");
  eq(pure.srvAgeLabel(600), "اللقطة من 10 دقيقة", "aged");
});

Deno.test("servers screen: التوصيل الساكن", () => {
  ok(html.includes('id="serversMain"'), "screen exists");
  ok(html.includes('id="srvAlphaList"'), "alpha list");
  ok(html.includes('id="srvBravoList"'), "bravo list");
  ok(html.includes('id="srvInstances"'), "instances");
  ok(html.includes('"/control/bot-servers"'), "read wired");
  ok(html.includes('"/control/bot-server-action"'), "action wired");
  ok(html.includes('"/control/bot-instance-action"'), "instance action wired");
  ok(html.includes("data-inst-act"), "instance button hook");
  ok(html.includes('"/control/bot-server-action-status?id="'), "poll wired");
  ok(html.includes("data-srv-restart"), "restart button hook");
  ok(html.includes("ensureServersLoaded"), "lazy loader");
});
