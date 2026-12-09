/**
 * اختبارات شاشة البريد والملفات في اللوحة (مرحلة الربط ٧) —
 * `deno test control/connect_panel.test.ts`: الكتلة النقية
 * PURE-CONNECT بتتسلّق من control.html وبتتدرّب، وفحوص
 * توصيل ساكنة على الشاشة.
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
  connAgeLabel: (a: number | null) => string;
  connMimeLabel: (m: string) => string;
  connMailSubject: (m: { subject?: string }) => string;
}

const begin = html.indexOf("/*PURE-CONNECT-BEGIN*/");
const end = html.indexOf("/*PURE-CONNECT-END*/");
if (begin < 0 || end < 0 || end <= begin) {
  throw new Error("PURE-CONNECT block not found in control.html");
}
const pure = (new Function(
  html.slice(begin, end) +
    "\nreturn { connAgeLabel, connMimeLabel, connMailSubject };",
) as () => PureApi)();

Deno.test("connAgeLabel: عمر اللقطة", () => {
  eq(pure.connAgeLabel(null), "لسه مفيش لقطة متزامنة", "no snapshot");
  eq(pure.connAgeLabel(30), "اللقطة حديثة (من أقل من دقيقتين)", "fresh");
  eq(pure.connAgeLabel(900), "اللقطة من 15 دقيقة", "minutes");
  eq(pure.connAgeLabel(7200), "اللقطة من 2 ساعة", "hours");
});

Deno.test("connMimeLabel: أنواع ملفات Drive", () => {
  eq(pure.connMimeLabel("application/vnd.google-apps.folder"), "مجلد", "folder");
  eq(pure.connMimeLabel("image/png"), "صورة", "image");
  eq(pure.connMimeLabel("application/pdf"), "PDF", "pdf");
  eq(
    pure.connMimeLabel("application/vnd.google-apps.spreadsheet"),
    "جدول",
    "sheet",
  );
  eq(pure.connMimeLabel("text/plain"), "ملف", "fallback");
});

Deno.test("connMailSubject: عنوان الرسالة", () => {
  eq(pure.connMailSubject({ subject: "أهلًا" }), "أهلًا", "subject");
  eq(pure.connMailSubject({}), "(من غير عنوان)", "missing");
  eq(pure.connMailSubject({ subject: "" }), "(من غير عنوان)", "empty");
});

Deno.test("connect screen: التوصيل الساكن", () => {
  ok(html.includes('id="connectMain"'), "main exists");
  ok(html.includes('id="connMail"'), "mail box");
  ok(html.includes('id="connDrive"'), "drive box");
  ok(html.includes('id="connCoursera"'), "coursera box");
  ok(html.includes('"/control/bot-connect-state"'), "read wired");
  ok(html.includes('["connect", "البريد والملفات"]'), "listed in more screens");
});
