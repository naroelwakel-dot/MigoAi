/**
 * اختبارات السيرفرات في اللوحة (مرحلة الربط ٥) —
 * `deno test control/servers.test.ts`: عميل بوت وهمي. التغطية:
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
  type ControlServersDeps,
  handleControlServersRequest,
} from "./servers.ts";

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
  const deps: ControlServersDeps = {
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

Deno.test("servers: القراءة بتعدّي بمسارها واستعلامها", async () => {
  const { deps, bot } = makeDeps();
  bot.responses.set("/api/control/servers", {
    status: 200,
    body: { ok: true, alpha: {}, bravo: {}, instances: [] },
  });
  const res = await handleControlServersRequest(
    req("/control/bot-servers?x=1"),
    deps,
  );
  ok(res, "response");
  eq(res!.status, 200, "status");
  eq(
    await res!.json(),
    { ok: true, alpha: {}, bravo: {}, instances: [] },
    "body",
  );
  eq(bot.calls, [{
    method: "GET",
    path: "/api/control/servers?x=1",
    body: undefined,
  }], "proxy call");
});

Deno.test("servers: بوابة الأدمن قبل أي نداء للبوت", async () => {
  const { deps, bot } = makeDeps();
  const res = await handleControlServersRequest(
    req("/control/bot-servers", "GET", false),
    deps,
  );
  eq(res!.status, 401, "status");
  eq(bot.calls.length, 0, "no bot call");
});

Deno.test("servers: الطريقة الغلط 405 قبل بوابة الأدمن", async () => {
  const { deps, bot } = makeDeps();
  const res = await handleControlServersRequest(
    req("/control/bot-servers", "POST", false),
    deps,
  );
  eq(res!.status, 405, "status");
  eq(bot.calls.length, 0, "no bot call");
});

Deno.test("servers: أمر التحرير بيعدّي بجسمه زي ما هو", async () => {
  const { deps, bot } = makeDeps();
  bot.responses.set("/api/control/server-action", {
    status: 200,
    body: { ok: true, command_id: "abc", queued: true },
  });
  const res = await handleControlServersRequest(
    reqJson("/control/bot-server-action", {
      action: "restart",
      server: "alpha",
      service: "caddy",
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
    path: "/api/control/server-action",
    body: { action: "restart", server: "alpha", service: "caddy" },
  }], "proxy call");
});

Deno.test("servers: جسم POST الغلط = bad_body", async () => {
  const { deps, bot } = makeDeps();
  const res = await handleControlServersRequest(
    reqJson("/control/bot-server-action", "not json"),
    deps,
  );
  eq(res!.status, 400, "status");
  const body = await res!.json() as Record<string, unknown>;
  eq(body.error, "bad_body", "error");
  eq(bot.calls.length, 0, "no bot call");
});

Deno.test("servers: حالة الأمر بتعدّي باستعلامها", async () => {
  const { deps, bot } = makeDeps();
  const res = await handleControlServersRequest(
    req("/control/bot-server-action-status?id=abc"),
    deps,
  );
  eq(res!.status, 200, "status");
  eq(bot.calls, [{
    method: "GET",
    path: "/api/control/server-action-status?id=abc",
    body: undefined,
  }], "proxy call");
});

Deno.test("servers: فشل البوت = bot_unavailable", async () => {
  const { deps, bot } = makeDeps();
  bot.failNext = true;
  const res = await handleControlServersRequest(
    req("/control/bot-servers"),
    deps,
  );
  eq(res!.status, 502, "status");
  const body = await res!.json() as Record<string, unknown>;
  eq(body.error, "bot_unavailable", "error");
});

Deno.test("servers: مسار بره الوحدة = null", async () => {
  const { deps, bot } = makeDeps();
  const res = await handleControlServersRequest(
    req("/control/bot-page-state"),
    deps,
  );
  eq(res, null, "not ours");
  eq(bot.calls.length, 0, "no bot call");
});
