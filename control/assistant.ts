// لوحة التحكم: شاشة «عملاء المساعد» — قراءة بس لعملاء بوت
// @MigoSmartAssistantBot من خدمة المساعد على نفس الخادم
// (127.0.0.1:8112). مفتاح الجندي بيُقرأ خادميًا من ملفه
// ومبيوصلش للمتصفح أبدًا؛ مصادقة اللوحة هي x-migo-admin
// المشتركة (isAdmin) زي باقي الوحدات. نقطتين:
// GET /control/assistant-customers (القائمة) و
// GET /control/assistant-customer?uid= (ملف عميل كامل).
// فشل خدمة المساعد = 502 assistant_unavailable والواجهة
// بتعرض «غير متاحة» — مفيش بيانات مخترعة.

export interface AssistantProxyResult {
  status: number;
  body: unknown;
}

export interface AssistantClient {
  get(path: string): Promise<AssistantProxyResult>;
}

/** عميل خدمة المساعد المحلية — المفتاح من ملف على الخادم. */
export class LocalAssistantClient implements AssistantClient {
  constructor(private opts: {
    baseUrl?: string;
    keyFile?: string;
    keyOf?: () => string;
    fetchFn?: typeof fetch;
    readFileFn?: (path: string) => string;
  } = {}) {}

  private key(): string {
    if (this.opts.keyOf) return this.opts.keyOf();
    const read = this.opts.readFileFn ??
      ((p: string) => Deno.readTextFileSync(p));
    return read(
      this.opts.keyFile ??
        "/home/hatch/.config/migo/migo_assistant_soldier_key.txt",
    ).trim();
  }

  async get(path: string): Promise<AssistantProxyResult> {
    const fetchFn = this.opts.fetchFn ?? fetch;
    const base = this.opts.baseUrl ?? "http://127.0.0.1:8112";
    const res = await fetchFn(base + path, {
      headers: { "x-soldier-key": this.key() },
    });
    const body: unknown = await res.json().catch(() => null);
    return { status: res.status, body };
  }
}

export interface ControlAssistantDeps {
  client: AssistantClient;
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
 * معالج شاشة عملاء المساعد — بيتركب في api.ts على مسارات
 * /control/*. بيرجع null لو المسار مش بتاعه.
 */
export async function handleControlAssistantRequest(
  req: Request,
  deps: ControlAssistantDeps,
): Promise<Response | null> {
  const url = new URL(req.url);
  const path = url.pathname.replace(/\/+$/, "");
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: {
        "Content-Type": "application/json",
        // بيانات عملاء لحظية — ممنوع تتخزّن في أي كاش.
        "Cache-Control": "no-store",
        ...deps.corsOf(req),
      },
    });

  const isList = path.endsWith("/control/assistant-customers");
  const isOne = path.endsWith("/control/assistant-customer");
  if (!isList && !isOne) return null;

  // الطريقة الغلط 405 قبل بوابة الأدمن وأي نداء (نمط الوحدات).
  if (req.method !== "GET") {
    return json({ ok: false, error: "method" }, 405);
  }
  if (!deps.isAdmin(req)) {
    return json({ ok: false, error: "unauthorized" }, 401);
  }

  let upstream = "/customers";
  if (isOne) {
    const uid = url.searchParams.get("uid") ?? "";
    if (!/^\d{1,20}$/.test(uid)) {
      return json({ ok: false, error: "bad_uid" }, 400);
    }
    upstream = "/customer?uid=" + encodeURIComponent(uid);
  }

  try {
    const r = await deps.client.get(upstream);
    if (r.status === 404) {
      return json({ ok: false, error: "customer_not_found" }, 404);
    }
    if (r.status !== 200 || !r.body || typeof r.body !== "object") {
      deps.logError("control.assistant", "assistant service bad reply", null, {
        status: r.status,
      });
      return json(
        { ok: false, error: "assistant_unavailable", assistant_unavailable: true },
        502,
      );
    }
    return json({ ok: true, ...(r.body as Record<string, unknown>) }, 200);
  } catch (e) {
    deps.logError("control.assistant", "assistant service unreachable", e);
    return json(
      { ok: false, error: "assistant_unavailable", assistant_unavailable: true },
      502,
    );
  }
}
