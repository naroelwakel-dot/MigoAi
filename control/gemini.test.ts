/**
 * اختبارات بوت جيميني في اللوحة (مرحلة الربط ١) —
 * `deno test control/gemini.test.ts`: عميل بوت وهمي. التغطية:
 * بوابة الأدمن قبل أي نداء على كل مسار، الطريقة الغلط 405 قبل
 * بوابة الأدمن، تمرير مسارات القراءة بمسارها واستعلامها زي ما
 * هما، تمرير جسم الكتابة زي ما هو ورجوع حالة/جسم البوت زي ما
 * هما (بما فيها 409 طلب مش بانتظار الموافقة)، جسم مش صالح =
 * bad_body من غير نداء، وفشل البوت = bot_unavailable. مفيش أي
 * مسار حذف بين المسارات دي.
 */
import type {
  BotControlProxyClient,
  BotProxyResult,
} from "./customers.ts";
import {
  type ControlGeminiDeps,
  handleControlGeminiRequest,
} from "./gemini.ts";

function eq(actual: unknown, expected: unknown, label: string) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) throw new Error(`${label}: expected ${e}, got ${a}`);
}
function ok(cond: unknown, label: string) {
  if (!cond) throw new Error(`${label}: expected truthy`);
}

const ADMIN_KEY = "admin-key-for-tests";

class FakeBotClient implements BotControlProxyClient {
  calls: { method: string; path: string; body?: Record<string, unknown> }[] =
    [];
  responses = new Map<string, BotProxyResult>();
  failNext = false;
  async proxy(
    method: string,
    path: string,
    body?: Record<string, unknown>,
  ): Promise<BotProxyResult> {
    this.calls.push({ method, path, body });
    if (this.failNext) {
      this.failNext = false;
      throw new Error("bot down");
    }
    const hit = this.responses.get(path.split("?")[0]);
    if (hit) return hit;
    return { status: 200, body: { ok: true, proxied: path } };
  }
}

function makeDeps() {
  const bot = new FakeBotClient();
  const deps: ControlGeminiDeps = {
    botClient: bot,
    isAdmin: (req) => req.headers.get("x-migo-admin") === ADMIN_KEY,
    corsOf: () => ({ "X-Test-Cors": "yes" }),
    logError: () => {},
  };
  return { deps, bot };
}

function req(
  path: string,
  method = "GET",
  body?: unknown,
  admin = true,
): Request {
  return new Request(`https://api.example${path}`, {
    method,
    headers: {
      ...(admin ? { "x-migo-admin": ADMIN_KEY } : {}),
      ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
}

const GET_ROUTES: [string, string][] = [
  ["/control/bot-gemini-orders", "/api/control/gemini-orders"],
  [
    "/control/bot-gemini-action-status",
    "/api/control/gemini-action-status",
  ],
  ["/control/bot-gemini-gateway", "/api/control/gemini-gateway"],
];

Deno.test("gemini: مسارات القراءة بتعدّي بمسارها واستعلامها", async () => {
  for (const [sitePath, botPath] of GET_ROUTES) {
    const { deps, bot } = makeDeps();
    const res = await handleControlGeminiRequest(
      req(`${sitePath}?limit=5&offset=10`),
      deps,
    );
    ok(res, "response exists");
    eq(res!.status, 200, "status");
    eq(bot.calls.length, 1, "one bot call");
    eq(bot.calls[0].method, "GET", "method");
    eq(bot.calls[0].path, `${botPath}?limit=5&offset=10`, "path+query");
  }
});

Deno.test("gemini: بوابة الأدمن قبل أي نداء للبوت", async () => {
  for (const [sitePath] of GET_ROUTES) {
    const { deps, bot } = makeDeps();
    const res = await handleControlGeminiRequest(
      req(sitePath, "GET", undefined, false),
      deps,
    );
    eq(res!.status, 401, "unauthorized");
    eq(bot.calls.length, 0, "no bot call");
  }
  const { deps, bot } = makeDeps();
  const res = await handleControlGeminiRequest(
    req("/control/bot-gemini-action", "POST", { action: "approve" }, false),
    deps,
  );
  eq(res!.status, 401, "unauthorized POST");
  eq(bot.calls.length, 0, "no bot call POST");
});

Deno.test("gemini: الطريقة الغلط 405 قبل بوابة الأدمن", async () => {
  const { deps, bot } = makeDeps();
  const res = await handleControlGeminiRequest(
    req("/control/bot-gemini-orders", "POST", {}, false),
    deps,
  );
  eq(res!.status, 405, "method not allowed");
  eq(bot.calls.length, 0, "no bot call");
});

Deno.test("gemini: فعل الموافقة بيعدّي جسمه ورد البوت زي ما هما", async () => {
  const { deps, bot } = makeDeps();
  bot.responses.set("/api/control/gemini-action", {
    status: 409,
    body: { ok: false, error: "order_not_awaiting_admin" },
  });
  const res = await handleControlGeminiRequest(
    req("/control/bot-gemini-action", "POST", {
      action: "approve",
      order_id: "p3m123",
    }),
    deps,
  );
  eq(res!.status, 409, "bot status passes through");
  const body = await res!.json();
  eq(body.error, "order_not_awaiting_admin", "bot body passes through");
  eq(bot.calls.length, 1, "one bot call");
  eq(bot.calls[0].method, "POST", "method");
  eq(bot.calls[0].path, "/api/control/gemini-action", "path");
  eq(
    bot.calls[0].body,
    { action: "approve", order_id: "p3m123" },
    "body passes through",
  );
});

Deno.test("gemini: جسم مش صالح = bad_body من غير نداء", async () => {
  const { deps, bot } = makeDeps();
  const res = await handleControlGeminiRequest(
    new Request("https://api.example/control/bot-gemini-action", {
      method: "POST",
      headers: {
        "x-migo-admin": ADMIN_KEY,
        "Content-Type": "application/json",
      },
      body: "[1,2]",
    }),
    deps,
  );
  eq(res!.status, 400, "bad body status");
  const body = await res!.json();
  eq(body.error, "bad_body", "bad body error");
  eq(bot.calls.length, 0, "no bot call");
});

Deno.test("gemini: فشل البوت = bot_unavailable", async () => {
  const { deps, bot } = makeDeps();
  bot.failNext = true;
  const res = await handleControlGeminiRequest(
    req("/control/bot-gemini-orders"),
    deps,
  );
  eq(res!.status, 502, "bot unavailable status");
  const body = await res!.json();
  eq(body.error, "bot_unavailable", "bot unavailable error");
});

Deno.test("gemini: مسار بره الوحدة = null", async () => {
  const { deps } = makeDeps();
  const res = await handleControlGeminiRequest(
    req("/control/bot-suppliers"),
    deps,
  );
  eq(res, null, "not our path");
});
