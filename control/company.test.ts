/**
 * اختبارات تمرير شاشة الشركة — `deno test control/company.test.ts`
 * عميل بوت وهمي: null للمسارات الغريبة، 405 قبل البوابة، 401
 * قبل أي نداء بوت، تمرير حرفي لنقطتي /api/control/company
 * و/api/control/company-order (والـ PIN جوه الجسم بيعدّي زي ما
 * هو)، وفشل البوت = 502 bot_unavailable.
 */
import type { BotProxyResult } from "./customers.ts";
import {
  type ControlCompanyDeps,
  handleControlCompanyRequest,
} from "./company.ts";

function eq(actual: unknown, expected: unknown, label: string) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) throw new Error(`${label}: expected ${e}, got ${a}`);
}

class FakeBotClient {
  calls: { method: string; path: string; body?: Record<string, unknown> }[] =
    [];
  result: BotProxyResult = { status: 200, body: { ok: true } };
  fail = false;
  proxy(
    method: string,
    path: string,
    body?: Record<string, unknown>,
  ): Promise<BotProxyResult> {
    this.calls.push({ method, path, body });
    if (this.fail) return Promise.reject(new Error("bot down"));
    return Promise.resolve(this.result);
  }
}

function depsOf(bot: FakeBotClient, admin = true): ControlCompanyDeps {
  return {
    botClient: bot,
    isAdmin: () => admin,
    corsOf: () => ({}),
    logError: () => {},
  };
}

function req(path: string, method = "GET", body?: unknown): Request {
  const init: RequestInit = { method };
  if (body !== undefined) {
    init.headers = { "Content-Type": "application/json" };
    init.body = typeof body === "string" ? body : JSON.stringify(body);
  }
  return new Request(`https://api.example${path}`, init);
}

Deno.test("مسارات غريبة بترجع null", async () => {
  const d = depsOf(new FakeBotClient());
  eq(await handleControlCompanyRequest(req("/control/home"), d), null, "home");
  eq(
    await handleControlCompanyRequest(req("/control/company-x"), d),
    null,
    "suffix-x",
  );
  eq(
    await handleControlCompanyRequest(req("/control/guards"), d),
    null,
    "guards stays guards'",
  );
});

Deno.test("405 قبل البوابة و401 قبل أي نداء بوت", async () => {
  const bot = new FakeBotClient();
  const postList = await handleControlCompanyRequest(
    req("/control/company", "POST", {}),
    depsOf(bot, false),
  );
  eq(postList?.status, 405, "POST list = 405 even without admin");
  const getOrder = await handleControlCompanyRequest(
    req("/control/company-order"),
    depsOf(bot, false),
  );
  eq(getOrder?.status, 405, "GET order = 405 even without admin");
  const noAdmin = await handleControlCompanyRequest(
    req("/control/company"),
    depsOf(bot, false),
  );
  eq(noAdmin?.status, 401, "no admin = 401");
  eq(bot.calls.length, 0, "no bot call before the gate");
});

Deno.test("تمرير حرفي للقراءة والأمر", async () => {
  const bot = new FakeBotClient();
  bot.result = { status: 201, body: { ok: true, order: { task_id: 7 } } };
  const list = await handleControlCompanyRequest(
    req("/control/company"),
    depsOf(bot),
  );
  eq(list?.status, 201, "list status passes through");
  eq(bot.calls[0], {
    method: "GET",
    path: "/api/control/company",
    body: undefined,
  }, "list call");
  const order = await handleControlCompanyRequest(
    req("/control/company-order", "POST", {
      employee: "gemini-pro-1",
      text: "جاهز؟",
      pin: "1234",
    }),
    depsOf(bot),
  );
  eq(order?.status, 201, "order status passes through");
  eq(bot.calls[1], {
    method: "POST",
    path: "/api/control/company-order",
    body: { employee: "gemini-pro-1", text: "جاهز؟", pin: "1234" },
  }, "order body incl. pin passes through");
});

Deno.test("جسم فاسد 400 وفشل البوت 502", async () => {
  const bot = new FakeBotClient();
  const bad = await handleControlCompanyRequest(
    req("/control/company-order", "POST", "{nope"),
    depsOf(bot),
  );
  eq(bad?.status, 400, "bad json = 400");
  bot.fail = true;
  const down = await handleControlCompanyRequest(
    req("/control/company"),
    depsOf(bot),
  );
  eq(down?.status, 502, "bot down = 502");
  eq((await down?.json())?.bot_unavailable, true, "bot_unavailable flag");
});
