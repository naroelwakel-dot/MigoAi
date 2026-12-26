/**
 * اختبارات شاشة «عملاء المساعد» — `deno test control/assistant.test.ts`
 * عميل خدمة مساعد وهمي. العقد: null للمسارات الغريبة، 405 قبل
 * البوابة، 401 قبل أي نداء، uid لازم أرقام، تمرير القائمة وملف
 * العميل زي ما خدمة المساعد رجّعتهم، 404 عميل مش موجود، وفشل
 * الخدمة = 502 assistant_unavailable. مفتاح الجندي خادمي بس.
 */
import {
  type AssistantClient,
  type AssistantProxyResult,
  type ControlAssistantDeps,
  handleControlAssistantRequest,
  LocalAssistantClient,
} from "./assistant.ts";

function eq(actual: unknown, expected: unknown, label: string) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) throw new Error(`${label}: expected ${e}, got ${a}`);
}
function ok(cond: boolean, label: string) {
  if (!cond) throw new Error(`${label}: expected truthy`);
}

class FakeClient implements AssistantClient {
  calls: string[] = [];
  result: AssistantProxyResult = { status: 200, body: { customers: [] } };
  fail = false;
  get(path: string): Promise<AssistantProxyResult> {
    this.calls.push(path);
    if (this.fail) return Promise.reject(new Error("assistant down"));
    return Promise.resolve(this.result);
  }
}

function depsOf(client: FakeClient, admin = true): ControlAssistantDeps {
  return {
    client,
    isAdmin: () => admin,
    corsOf: () => ({}),
    logError: () => {},
  };
}

function req(path: string, method = "GET"): Request {
  return new Request("https://bot.migoai.shop/store-api" + path, { method });
}

Deno.test("مسار غريب = null من غير نداء", async () => {
  const c = new FakeClient();
  eq(await handleControlAssistantRequest(req("/control/guards"), depsOf(c)), null, "null");
  eq(c.calls, [], "no calls");
});

Deno.test("طريقة غلط = 405 قبل البوابة", async () => {
  const c = new FakeClient();
  const r = await handleControlAssistantRequest(
    req("/control/assistant-customers", "POST"),
    depsOf(c, false),
  );
  eq(r?.status, 405, "405");
  eq(c.calls, [], "no calls");
});

Deno.test("مش أدمن = 401 قبل أي نداء", async () => {
  const c = new FakeClient();
  const r = await handleControlAssistantRequest(
    req("/control/assistant-customers"),
    depsOf(c, false),
  );
  eq(r?.status, 401, "401");
  eq(c.calls, [], "no calls");
});

Deno.test("القائمة بتعدي زي ما هي مع ok", async () => {
  const c = new FakeClient();
  c.result = {
    status: 200,
    body: { customers: [{ uid: 259326042, owner: "karim", credit: 0.43 }] },
  };
  const r = await handleControlAssistantRequest(
    req("/control/assistant-customers"),
    depsOf(c),
  );
  eq(r?.status, 200, "200");
  eq(c.calls, ["/customers"], "upstream list");
  const body = await r!.json();
  eq(body.ok, true, "ok");
  eq(body.customers[0].uid, 259326042, "customer uid");
  eq(r!.headers.get("Cache-Control"), "no-store", "no-store");
});

Deno.test("ملف عميل: uid أرقام بيعدي، وغيره 400 من غير نداء", async () => {
  const c = new FakeClient();
  c.result = { status: 200, body: { customer: { uid: 1203210117 }, messages: [], files: [] } };
  const r = await handleControlAssistantRequest(
    req("/control/assistant-customer?uid=1203210117"),
    depsOf(c),
  );
  eq(r?.status, 200, "200");
  eq(c.calls, ["/customer?uid=1203210117"], "upstream one");
  const bad = await handleControlAssistantRequest(
    req("/control/assistant-customer?uid=abc"),
    depsOf(c),
  );
  eq(bad?.status, 400, "bad uid 400");
  eq(c.calls.length, 1, "no extra call");
});

Deno.test("عميل مش موجود = 404 customer_not_found", async () => {
  const c = new FakeClient();
  c.result = { status: 404, body: { error: "not_found" } };
  const r = await handleControlAssistantRequest(
    req("/control/assistant-customer?uid=999"),
    depsOf(c),
  );
  eq(r?.status, 404, "404");
  eq((await r!.json()).error, "customer_not_found", "error code");
});

Deno.test("خدمة المساعد واقعة = 502 assistant_unavailable", async () => {
  const c = new FakeClient();
  c.fail = true;
  const r = await handleControlAssistantRequest(
    req("/control/assistant-customers"),
    depsOf(c),
  );
  eq(r?.status, 502, "502");
  eq((await r!.json()).error, "assistant_unavailable", "error code");
});

Deno.test("العميل المحلي بيبعت مفتاح الجندي خادميًا بس", async () => {
  let seenUrl = "";
  let seenKey = "";
  const client = new LocalAssistantClient({
    keyOf: () => "test-key",
    fetchFn: ((url: string, init: RequestInit) => {
      seenUrl = String(url);
      seenKey = String(
        (init.headers as Record<string, string>)["x-soldier-key"],
      );
      return Promise.resolve(
        new Response(JSON.stringify({ customers: [] }), { status: 200 }),
      );
    }) as typeof fetch,
  });
  const r = await client.get("/customers");
  eq(r.status, 200, "200");
  eq(seenUrl, "http://127.0.0.1:8112/customers", "local url");
  eq(seenKey, "test-key", "soldier key header");
  ok(!JSON.stringify(r.body).includes("test-key"), "key not in body");
});
