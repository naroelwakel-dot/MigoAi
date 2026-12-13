// لوحة التحكم (مرحلة الربط ١): بوت جيميني — طلباته وموافقاته
// المعلّقة — تمرير خادمي لنقاط البوت الداخلية الخاصة بالبوت
// (نفس نمط م٣ في suppliers.ts بالحرف): بوابة الأدمن هنا أولًا،
// وبعدين الجسم بيعدّي زي ما هو، ورد البوت (نجاح أو خطأ بحالته)
// بيرجع زي ما هو. البوت نفسه هو اللي بينفّذ الموافقة/الرفض
// بدواله القائمة وبيتدقّق في سجل التدقيق الموحد عنده، فمفيش
// تدقيق من جهة الموقع هنا. مفيش أي مسار حذف في الوحدة دي.

import type {
  BotControlProxyClient,
  BotProxyResult,
} from "./customers.ts";

export interface ControlGeminiDeps {
  botClient: BotControlProxyClient;
  isAdmin: (req: Request) => boolean;
  corsOf: (req: Request) => Record<string, string>;
  logError: (scope: string, msg: string, err?: unknown) => void;
}

// ------------------------------------------------------------- المعالج
export async function handleControlGeminiRequest(
  req: Request,
  deps: ControlGeminiDeps,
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
    "/control/bot-gemini-orders": {
      method: "GET",
      botPath: "/api/control/gemini-orders",
    },
    "/control/bot-gemini-action-status": {
      method: "GET",
      botPath: "/api/control/gemini-action-status",
    },
    "/control/bot-gemini-gateway": {
      method: "GET",
      botPath: "/api/control/gemini-gateway",
    },
    "/control/bot-gemini-vault": {
      method: "GET",
      botPath: "/api/control/gemini-vault",
    },
    "/control/bot-gemini-vault-reveal": {
      method: "POST",
      botPath: "/api/control/gemini-vault-reveal",
    },
    "/control/bot-gemini-vault-resubmit": {
      method: "POST",
      botPath: "/api/control/gemini-vault-resubmit",
    },
    "/control/bot-gemini-action": {
      method: "POST",
      botPath: "/api/control/gemini-action",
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
      deps.logError("control.gemini", "bot proxy failed", e);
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
