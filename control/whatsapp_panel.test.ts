// اختبارات شاشة «واتساب» في اللوحة —
// `deno test control/whatsapp_panel.test.ts`
// بتتحقق من توصيل الشاشة (قسم + تنقّل + نداءات + حالة فارغة)
// ومن بوابة الأدمن في وحدة التمرير.
import html from "../control.html" with { type: "text" };
import { handleControlWhatsappRequest } from "./whatsapp.ts";

function ok(cond: boolean, label: string) {
  if (!cond) throw new Error(`${label}: expected truthy`);
}

Deno.test("شاشة واتساب موصّلة في اللوحة", () => {
  ok(html.includes('id="whatsappMain"'), "main section");
  ok(html.includes('whatsapp: "واتساب"'), "view title");
  ok(html.includes('["whatsapp", "واتساب"]'), "more menu entry");
  ok(html.includes("whatsapp: ensureWhatsappLoaded"), "ensure map");
  ok(html.includes("whatsapp: 1"), "sub view back map");
  for (
    const p of [
      "/control/bot-whatsapp-stats",
      "/control/bot-whatsapp-conversations",
      "/control/bot-whatsapp-messages",
      "/control/bot-whatsapp-deleted",
      "/control/bot-whatsapp-media",
    ]
  ) {
    ok(html.includes(p), `calls ${p}`);
  }
  ok(html.includes("اقتران"), "pairing empty-state guidance");
  ok(html.includes("المحذوفة بس"), "deleted-only tab");
});

Deno.test("وحدة واتساب: 401 من غير أدمن، وتمرير مع الأدمن", async () => {
  const calls: string[] = [];
  const deps = {
    botClient: {
      proxy: (method: string, botPath: string) => {
        calls.push(`${method} ${botPath}`);
        return Promise.resolve({ status: 200, body: { ok: true } });
      },
    },
    isAdmin: (req: Request) => req.headers.get("x-migo-admin") === "k",
    corsOf: () => ({}),
    logError: () => {},
  };
  const anon = await handleControlWhatsappRequest(
    new Request("https://x/control/bot-whatsapp-stats"),
    deps as never,
  );
  ok(anon !== null && anon.status === 401, "unauthenticated 401");
  ok(calls.length === 0, "no proxy without admin");
  const authed = await handleControlWhatsappRequest(
    new Request("https://x/control/bot-whatsapp-messages?conv=a", {
      headers: { "x-migo-admin": "k" },
    }),
    deps as never,
  );
  ok(authed !== null && authed.status === 200, "admin proxied");
  ok(
    calls[0] === "GET /api/control/whatsapp-messages?conv=a",
    "bot path with query",
  );
  const other = await handleControlWhatsappRequest(
    new Request("https://x/control/bot-gemini-orders"),
    deps as never,
  );
  ok(other === null, "other routes untouched");
});
