// لوحة التحكم (مرحلة الربط ٥): السيرفرات — تمرير خادمي لنقاط
// البوت (نفس نمط payments.ts بالحرف): بوابة الأدمن أولًا، والجسم
// بيعدّي زي ما هو، ورد البوت بيرجع زي ما هو. إعادة تشغيل الخدمات
// بتتنفّذ عند البوت على ألفا (أو عبر مزامنة برافو) — الموقع ما
// بينفّذش حاجة بنفسه أبدًا.

import type {
  BotControlProxyClient,
  BotProxyResult,
} from "./customers.ts";

export interface ControlServersDeps {
  botClient: BotControlProxyClient;
  isAdmin: (req: Request) => boolean;
  corsOf: (req: Request) => Record<string, string>;
  logError: (scope: string, msg: string, err?: unknown) => void;
}

// ------------------------------------------------------------- المعالج
export async function handleControlServersRequest(
  req: Request,
  deps: ControlServersDeps,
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
    "/control/bot-servers": {
      method: "GET",
      botPath: "/api/control/servers",
    },
    "/control/bot-server-action-status": {
      method: "GET",
      botPath: "/api/control/server-action-status",
    },
    "/control/bot-server-action": {
      method: "POST",
      botPath: "/api/control/server-action",
    },
    "/control/bot-instance-action": {
      method: "POST",
      botPath: "/api/control/instance-action",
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

  const proxyBot = async (
    method: string,
    botPath: string,
    body?: Record<string, unknown>,
  ): Promise<Response> => {
    try {
      const r: BotProxyResult = await deps.botClient.proxy(
        method,
        botPath,
        body,
      );
      return json(r.body, r.status);
    } catch (e) {
      deps.logError("control.servers", "bot proxy failed", e);
      return json(
        { ok: false, error: "bot_unavailable", bot_unavailable: true },
        502,
      );
    }
  };

  if (route.method === "GET") {
    return await proxyBot("GET", `${route.botPath}${url.search}`);
  }
  const parsed = await req.json().catch(() => null);
  const body = (parsed && typeof parsed === "object" &&
      !Array.isArray(parsed))
    ? parsed as Record<string, unknown>
    : null;
  if (!body) return json({ ok: false, error: "bad_body" }, 400);
  return await proxyBot("POST", route.botPath, body);
}
