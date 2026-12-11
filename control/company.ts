// لوحة التحكم: شاشة الشركة الافتراضية — تمرير خادمي لنقطتي البوت
// GET /api/control/company (الموظفون وبطاقات المهام) وPOST
// /api/control/company-order (أمر جديد لموظف أو بث للكل — بوابة
// الـ PIN عند البوت نفسه بـ require_pin). التمرير حرفي للحالة
// والجسم (نمط شاشة الحراس): اللوحة ما بتخترعش حالة — البوت
// وموصّل الفريق على ألفا هما مصدر الحقيقة. فشل نداء البوت =
// 502 bot_unavailable والواجهة بتعرض «غير متاحة».

import type {
  BotControlProxyClient,
  BotProxyResult,
} from "./customers.ts";

export interface ControlCompanyDeps {
  botClient: BotControlProxyClient;
  isAdmin: (req: Request) => boolean;
  corsOf: (req: Request) => Record<string, string>;
  logError: (
    source: string,
    message: string,
    error?: unknown,
    context?: Record<string, unknown>,
  ) => void;
}

/**
 * معالج شاشة الشركة — بيتركب في api.ts على مسارات /control/*.
 * بيرجع null لو المسار مش بتاعه.
 */
export async function handleControlCompanyRequest(
  req: Request,
  deps: ControlCompanyDeps,
): Promise<Response | null> {
  const url = new URL(req.url);
  const path = url.pathname.replace(/\/+$/, "");
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: {
        "Content-Type": "application/json",
        // حالة تشغيلية لحظية — ممنوع تتخزّن في أي كاش.
        "Cache-Control": "no-store",
        ...deps.corsOf(req),
      },
    });

  const isOrder = path.endsWith("/control/company-order");
  const isList = path.endsWith("/control/company");
  if (!isList && !isOrder) return null;

  // الطريقة الغلط 405 قبل بوابة الأدمن وأي نداء (نمط الوحدات).
  if (isList && req.method !== "GET") {
    return json({ ok: false, error: "method" }, 405);
  }
  if (isOrder && req.method !== "POST") {
    return json({ ok: false, error: "method" }, 405);
  }
  if (!deps.isAdmin(req)) {
    return json({ ok: false, error: "unauthorized" }, 401);
  }

  try {
    if (isList) {
      const r: BotProxyResult = await deps.botClient.proxy(
        "GET",
        "/api/control/company",
      );
      return json(r.body, r.status);
    }
    // جسم الأمر بيعدّي زي ما هو (الـ PIN جواه لو اللوحة
    // بعتته) — البوت هو اللي بيتحقق منه ويتصرف.
    let body: Record<string, unknown> = {};
    try {
      const parsed: unknown = await req.json();
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        body = parsed as Record<string, unknown>;
      }
    } catch {
      return json({ ok: false, error: "bad_request" }, 400);
    }
    const r: BotProxyResult = await deps.botClient.proxy(
      "POST",
      "/api/control/company-order",
      body,
    );
    return json(r.body, r.status);
  } catch (e) {
    deps.logError("control.company", "bot proxy failed", e);
    return json(
      { ok: false, error: "bot_unavailable", bot_unavailable: true },
      502,
    );
  }
}
