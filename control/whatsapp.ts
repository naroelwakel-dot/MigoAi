// لوحة التحكم: شاشة «واتساب» — باك اب WhatsApp Go (قراءة فقط).
// تمرير خادمي لنقاط البوت الداخلية (نفس نمط gemini.ts بالحرف):
// بوابة الأدمن هنا أولًا، ورد البوت بيرجع زي ما هو. البوت بيمرّر
// بدوره لخادم WhatsApp Go المحلي على ألفا. مفيش أي مسار كتابة
// أو حذف في الوحدة دي.

import type {
  BotControlProxyClient,
  BotProxyResult,
} from "./customers.ts";

export interface ControlWhatsappDeps {
  botClient: BotControlProxyClient;
  isAdmin: (req: Request) => boolean;
  corsOf: (req: Request) => Record<string, string>;
  logError: (scope: string, msg: string, err?: unknown) => void;
}

// ------------------------------------------------------------- المعالج
export async function handleControlWhatsappRequest(
  req: Request,
  deps: ControlWhatsappDeps,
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
    "/control/bot-whatsapp-stats": {
      method: "GET",
      botPath: "/api/control/whatsapp-stats",
    },
    "/control/bot-whatsapp-conversations": {
      method: "GET",
      botPath: "/api/control/whatsapp-conversations",
    },
    "/control/bot-whatsapp-messages": {
      method: "GET",
      botPath: "/api/control/whatsapp-messages",
    },
    "/control/bot-whatsapp-deleted": {
      method: "GET",
      botPath: "/api/control/whatsapp-deleted",
    },
    "/control/bot-whatsapp-media": {
      method: "GET",
      botPath: "/api/control/whatsapp-media",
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
      deps.logError("control.whatsapp", "bot proxy failed", e);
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
