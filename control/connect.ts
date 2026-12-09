// لوحة التحكم (مرحلة الربط ٧): البريد وDrive وكورسيرا — تمرير
// خادمي لنقطة لقطة الاتصال في البوت (نفس نمط page.ts بالحرف):
// بوابة الأدمن أولًا، ورد البوت بيرجع زي ما هو. اللقطة بتتكتب
// بمزامنة محلية كل ٣٠ دقيقة. قراءة بس — مفيش أي إرسال من هنا.

import type {
  BotControlProxyClient,
  BotProxyResult,
} from "./customers.ts";

export interface ControlConnectDeps {
  botClient: BotControlProxyClient;
  isAdmin: (req: Request) => boolean;
  corsOf: (req: Request) => Record<string, string>;
  logError: (scope: string, msg: string, err?: unknown) => void;
}

// ------------------------------------------------------------- المعالج
export async function handleControlConnectRequest(
  req: Request,
  deps: ControlConnectDeps,
): Promise<Response | null> {
  const url = new URL(req.url);
  const path = url.pathname.replace(/\/+$/, "");
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: {
        "Content-Type": "application/json",
        ...deps.corsOf(req),
      },
    });

  const BOT_PROXIES: Record<string, { method: string; botPath: string }> = {
    "/control/bot-connect-state": {
      method: "GET",
      botPath: "/api/control/connect-state",
    },
  };
  // أطول لاحقة الأول عشان ما يحصلش تطابق جزئي غلط بين مسارين.
  const suffix = Object.keys(BOT_PROXIES)
    .sort((a, b) => b.length - a.length)
    .find((s) => path.endsWith(s));
  if (!suffix) return null;
  const route = BOT_PROXIES[suffix];
  if (req.method !== route.method) {
    return json({ ok: false, error: "method" }, 405);
  }
  if (!deps.isAdmin(req)) {
    return json({ ok: false, error: "unauthorized" }, 401);
  }

  try {
    const r: BotProxyResult = await deps.botClient.proxy(
      "GET",
      `${route.botPath}${url.search}`,
      undefined,
    );
    return json(r.body, r.status);
  } catch (e) {
    deps.logError("control.connect", "bot proxy failed", e);
    return json(
      { ok: false, error: "bot_unavailable", bot_unavailable: true },
      502,
    );
  }
}
