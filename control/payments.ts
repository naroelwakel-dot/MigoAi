// لوحة التحكم (مرحلة الربط ٤): الدفع وP2P — تمرير خادمي لنقاط
// البوت (نفس نمط gemini.ts بالحرف): بوابة الأدمن أولًا، والجسم
// بيعدّي زي ما هو، ورد البوت بيرجع زي ما هو. التحرير الفعلي
// بينفّذه بوت التحكم بدالته القائمة do_release من أمر ملف —
// الموقع ما بيحرّرش بنفسه أبدًا، وقواعد الأمان (تحرير من حالة
// مدفوع فقط + تحقق بعد التحرير) بتفضل عند البوت زي ما هي.

import type {
  BotControlProxyClient,
  BotProxyResult,
} from "./customers.ts";

export interface ControlPaymentsDeps {
  botClient: BotControlProxyClient;
  isAdmin: (req: Request) => boolean;
  corsOf: (req: Request) => Record<string, string>;
  logError: (scope: string, msg: string, err?: unknown) => void;
}

// ------------------------------------------------------------- المعالج
export async function handleControlPaymentsRequest(
  req: Request,
  deps: ControlPaymentsDeps,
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
    "/control/bot-payments": {
      method: "GET",
      botPath: "/api/control/payments",
    },
    "/control/bot-payment-action-status": {
      method: "GET",
      botPath: "/api/control/payment-action-status",
    },
    "/control/bot-payment-action": {
      method: "POST",
      botPath: "/api/control/payment-action",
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
      deps.logError("control.payments", "bot proxy failed", e);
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
