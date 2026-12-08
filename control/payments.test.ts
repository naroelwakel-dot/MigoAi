/**
 * اختبارات الدفع وP2P في اللوحة (مرحلة الربط ٤) —
 * `deno test control/payments.test.ts`: عميل بوت وهمي. التغطية:
 * بوابة الأدمن قبل أي نداء، الطريقة الغلط 405 قبل بوابة
 * الأدمن، تمرير القراءة والكتابة بمساراتهما زي ما هما، جسم
 * POST الغلط = bad_body، وفشل البوت = bot_unavailable،
 * ومسار بره الوحدة = null.
 */
import type {
  BotControlProxyClient,
  BotProxyResult,
} from "./customers.ts";
import {
  type ControlPaymentsDeps,
  handleControlPaymentsRequest,
} from "./payments.ts";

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
  const deps: ControlPaymentsDeps = {
    botClient: bot,
    isAdmin: (req) => req.headers.get("x-migo-admin") === ADMIN_KEY,
    corsOf: () => ({ "X-Test-Cors": "yes" }),
    logError: () => {},
  };
  return { deps, bot };
}

function req(path: string, method = "GET", admin = true): Request {
  return new Request(`https://api.example${path}`, {
    method,
    headers: { ...(admin ? { "x-migo-admin": ADMIN_KEY } : {}) },
  });
}

function reqJson(path: string, body: unknown, admin = true): Request {
  return new Request(`https://api.example${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(admin ? { "x-migo-admin": ADMIN_KEY } : {}),
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

Deno.test("payments: القراءة بتعدّي بمسارها واستعلامها", async () => {
  const { deps, bot } = makeDeps();
  bot.responses.set("/api/control/payments", {
    status: 200,
    body: { ok: true, orders: [], events: [], awaiting_release: 0 },
  });
  const res = await handleControlPaymentsRequest(
    req("/control/bot-payments?x=1"),
    deps,
  );
  ok(res, "response");
  eq(res!.status, 200, "status");
  eq(
    await res!.json(),
    { ok: true, orders: [], events: [], awaiting_release: 0 },
    "body",
  );
  eq(bot.calls, [{
    method: "GET",
    path: "/api/control/payments?x=1",
    body: undefined,
  }], "proxy call");
});

Deno.test("payments: بوابة الأدمن قبل أي نداء للبوت", async () => {
  const { deps, bot } = makeDeps();
  const res = await handleControlPaymentsRequest(
    req("/control/bot-payments", "GET", false),
    deps,
  );
  eq(res!.status, 401, "status");
  eq(bot.calls.length, 0, "no bot call");
});

Deno.test("payments: الطريقة الغلط 405 قبل بوابة الأدمن", async () => {
  const { deps, bot } = makeDeps();
  const res = await handleControlPaymentsRequest(
    req("/control/bot-payments", "POST", false),
    deps,
  );
  eq(res!.status, 405, "status");
  eq(bot.calls.length, 0, "no bot call");
});

Deno.test("payments: أمر التحرير بيعدّي بجسمه زي ما هو", async () => {
  const { deps, bot } = makeDeps();
  bot.responses.set("/api/control/payment-action", {
    status: 200,
    body: { ok: true, command_id: "abc", queued: true },
  });
  const res = await handleControlPaymentsRequest(
    reqJson("/control/bot-payment-action", {
      action: "release",
      order_id: "2127769300626296832",
    }),
    deps,
  );
  eq(res!.status, 200, "status");
  eq(
    await res!.json(),
    { ok: true, command_id: "abc", queued: true },
    "body",
  );
  eq(bot.calls, [{
    method: "POST",
    path: "/api/control/payment-action",
    body: { action: "release", order_id: "2127769300626296832" },
  }], "proxy call");
});

Deno.test("payments: جسم POST الغلط = bad_body", async () => {
  const { deps, bot } = makeDeps();
  const res = await handleControlPaymentsRequest(
    reqJson("/control/bot-payment-action", "not json"),
    deps,
  );
  eq(res!.status, 400, "status");
  const body = await res!.json() as Record<string, unknown>;
  eq(body.error, "bad_body", "error");
  eq(bot.calls.length, 0, "no bot call");
});

Deno.test("payments: حالة الأمر بتعدّي باستعلامها", async () => {
  const { deps, bot } = makeDeps();
  const res = await handleControlPaymentsRequest(
    req("/control/bot-payment-action-status?id=abc"),
    deps,
  );
  eq(res!.status, 200, "status");
  eq(bot.calls, [{
    method: "GET",
    path: "/api/control/payment-action-status?id=abc",
    body: undefined,
  }], "proxy call");
});

Deno.test("payments: فشل البوت = bot_unavailable", async () => {
  const { deps, bot } = makeDeps();
  bot.failNext = true;
  const res = await handleControlPaymentsRequest(
    req("/control/bot-payments"),
    deps,
  );
  eq(res!.status, 502, "status");
  const body = await res!.json() as Record<string, unknown>;
  eq(body.error, "bot_unavailable", "error");
});

Deno.test("payments: مسار بره الوحدة = null", async () => {
  const { deps, bot } = makeDeps();
  const res = await handleControlPaymentsRequest(
    req("/control/bot-page-state"),
    deps,
  );
  eq(res, null, "not ours");
  eq(bot.calls.length, 0, "no bot call");
});
