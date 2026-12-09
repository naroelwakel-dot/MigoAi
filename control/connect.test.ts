/**
 * اختبارات البريد وDrive وكورسيرا في اللوحة (مرحلة الربط ٧) —
 * `deno test control/connect.test.ts`: عميل بوت وهمي. التغطية:
 * بوابة الأدمن قبل أي نداء، الطريقة الغلط 405 قبل بوابة
 * الأدمن، تمرير القراءة بمسارها واستعلامها زي ما هما، وفشل
 * البوت = bot_unavailable، ومسار بره الوحدة = null.
 */
import type {
  BotControlProxyClient,
  BotProxyResult,
} from "./customers.ts";
import {
  type ControlConnectDeps,
  handleControlConnectRequest,
} from "./connect.ts";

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
  const deps: ControlConnectDeps = {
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

Deno.test("connect: القراءة بتعدّي بمسارها واستعلامها", async () => {
  const { deps, bot } = makeDeps();
  bot.responses.set("/api/control/connect-state", {
    status: 200,
    body: { ok: true, synced: true, counts: { conversations: 324 } },
  });
  const res = await handleControlConnectRequest(
    req("/control/bot-connect-state?x=1"),
    deps,
  );
  ok(res, "response");
  eq(res!.status, 200, "status");
  eq(
    await res!.json(),
    { ok: true, synced: true, counts: { conversations: 324 } },
    "body",
  );
  eq(bot.calls, [{
    method: "GET",
    path: "/api/control/connect-state?x=1",
    body: undefined,
  }], "proxy call");
});

Deno.test("connect: بوابة الأدمن قبل أي نداء للبوت", async () => {
  const { deps, bot } = makeDeps();
  const res = await handleControlConnectRequest(
    req("/control/bot-connect-state", "GET", false),
    deps,
  );
  eq(res!.status, 401, "status");
  eq(bot.calls.length, 0, "no bot call");
});

Deno.test("connect: الطريقة الغلط 405 قبل بوابة الأدمن", async () => {
  const { deps, bot } = makeDeps();
  const res = await handleControlConnectRequest(
    req("/control/bot-connect-state", "POST", false),
    deps,
  );
  eq(res!.status, 405, "status");
  eq(bot.calls.length, 0, "no bot call");
});

Deno.test("connect: فشل البوت = bot_unavailable", async () => {
  const { deps, bot } = makeDeps();
  bot.failNext = true;
  const res = await handleControlConnectRequest(
    req("/control/bot-connect-state"),
    deps,
  );
  eq(res!.status, 502, "status");
  const body = await res!.json() as Record<string, unknown>;
  eq(body.error, "bot_unavailable", "error");
});

Deno.test("connect: مسار بره الوحدة = null", async () => {
  const { deps, bot } = makeDeps();
  const res = await handleControlConnectRequest(
    req("/control/bot-gemini-orders"),
    deps,
  );
  eq(res, null, "not ours");
  eq(bot.calls.length, 0, "no bot call");
});
