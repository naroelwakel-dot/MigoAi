#!/usr/bin/env python3
"""Muse top-up direct fulfilment via MusePromote Partner API.
Polls paid store orders containing Muse top-up items, boosts the
customer invite code (1 chance = 1B), idempotent per order item.
State: /home/hatch/.config/migo/muse_topup_state.json
Key:   /home/hatch/.config/migo/gemini_bot/musepromote_api_key
"""
import json, os, re, sys, time, urllib.request, urllib.error

BASE = "https://mwhrnueow.click"
STATE = "/home/hatch/.config/migo/muse_topup_state.json"
KEYFILE = "/home/hatch/.config/migo/gemini_bot/musepromote_api_key"
ENVFILE = "/home/hatch/.config/migo/site_env_prod"
BOTENV = "/home/hatch/.config/migo/bot_env.json"
PACKS = {25: 1, 50: 3, 250: 30}  # EGP -> uses (1B/3B/30B)

def env():
    e = {}
    for l in open(ENVFILE):
        if "=" in l:
            k, v = l.strip().split("=", 1); e[k] = v
    return e

def api(method, path, body=None):
    key = open(KEYFILE).read().strip()
    req = urllib.request.Request(BASE + path, method=method,
        data=json.dumps(body).encode() if body else None,
        headers={"X-API-Key": key, "Content-Type": "application/json", "User-Agent": "Mozilla/5.0 MigoAI/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            return r.status, json.load(r)
    except urllib.error.HTTPError as e:
        try: return e.code, json.load(e)
        except Exception: return e.code, {}

def sb(e, path, method="GET", body=None):
    req = urllib.request.Request(e["SUPABASE_URL"] + "/rest/v1/" + path, method=method,
        data=json.dumps(body).encode() if body else None,
        headers={"apikey": e["SUPABASE_SERVICE_ROLE_KEY"],
                 "Authorization": "Bearer " + e["SUPABASE_SERVICE_ROLE_KEY"],
                 "Content-Type": "application/json", "Prefer": "return=minimal"})
    with urllib.request.urlopen(req, timeout=20) as r:
        t = r.read()
        return json.loads(t) if t else None

def alert(msg):
    try:
        b = json.load(open(BOTENV))
        tok = b.get("TELEGRAM_BOT_TOKEN"); admins = str(b.get("TELEGRAM_ADMIN_IDS", ""))
        for aid in re.findall(r"\d{5,}", admins):
            req = urllib.request.Request(f"https://api.telegram.org/bot{tok}/sendMessage",
                data=json.dumps({"chat_id": aid, "text": msg}).encode(),
                headers={"Content-Type": "application/json"})
            urllib.request.urlopen(req, timeout=15)
    except Exception as ex:
        print("alert failed", ex)

def load_state():
    try: return json.load(open(STATE))
    except Exception: return {}

def save_state(s):
    tmp = STATE + ".tmp"
    with open(tmp, "w") as f: json.dump(s, f)
    os.chmod(tmp, 0o600); os.replace(tmp, STATE)

def uses_for(item):
    name = str(item.get("name") or item.get("sku") or "")
    price = int(float(item.get("price") or item.get("price_egp") or 0))
    if "30" in name and "مليار" in name: return 30
    if "3 مليار" in name: return 3
    if "1 مليار" in name: return 1
    return PACKS.get(price)

def code_for(item):
    txt = json.dumps(item, ensure_ascii=False)
    m = re.search(r"(?:كود|code|invite)[:\s]*([A-Za-z0-9]{6})\b", txt, re.I)
    return m.group(1).upper() if m else None

def is_muse(item):
    txt = json.dumps(item, ensure_ascii=False)
    return "Muse" in txt and ("مليار" in txt or "توكن" in txt)

def run_once(dry=False):
    e = env(); state = load_state()
    orders = sb(e, "orders?status=eq.payment_confirmed&select=order_ref,items,customer_email&order=created_at.asc&limit=100") or []
    done = 0
    for o in orders:
        for idx, item in enumerate(o.get("items") or []):
            if not is_muse(item): continue
            sid = f"{o['order_ref']}:{idx}"
            if state.get(sid, {}).get("status") in ("completed", "failed_final"): continue
            uses, code = uses_for(item), code_for(item)
            if not uses or not code:
                if state.get(sid, {}).get("status") != "needs_code":
                    state[sid] = {"status": "needs_code", "uses": uses}
                    alert(f"⚠️ طلب Muse مدفوع {o['order_ref']} من غير كود دعوة صالح — محتاج متابعة يدوية")
                continue
            if dry:
                st, bal = api("GET", "/v1/balance")
                st2, cs = api("GET", f"/v1/code-status?code={code}")
                print(sid, "uses", uses, "balance", bal.get("chances"), "can_boost", cs.get("can_boost"))
                continue
            st, bal = api("GET", "/v1/balance")
            if bal.get("chances", 0) < uses:
                alert(f"⚠️ فرص MusePromote مش كفاية: {bal.get('chances')} وطلب {o['order_ref']} محتاج {uses}")
                state[sid] = {"status": "awaiting_chances", "uses": uses}; continue
            st, cs = api("GET", f"/v1/code-status?code={code}")
            if not cs.get("can_boost"):
                state[sid] = {"status": "failed_final", "reason": "code_cannot_boost", "cs": cs}
                alert(f"⚠️ كود عميل طلب {o['order_ref']} مش قابل للشحن (حد البوسترز/السقف) — متابعة يدوية")
                continue
            if uses > 3 and not cs.get("cap_exempt"):
                alert(f"ℹ️ طلب {o['order_ref']} باقة {uses}B وكود العميل مش معفي من سقف 3B — الشحن هيتم والمتابعة لو وقف")
            st, res = api("POST", "/v1/boost",
                          {"invite_code": code, "uses": uses, "idempotency_key": f"migo-{sid}"})
            if st not in (200, 201):
                state[sid] = {"status": "boost_error", "http": st, "res": res}
                alert(f"⚠️ فشل شحن Muse طلب {o['order_ref']}: HTTP {st} {res}")
                continue
            bid = res.get("boost_id")
            status = res.get("status")
            for _ in range(30):
                if status in ("completed", "failed"): break
                time.sleep(10)
                _, r2 = api("GET", f"/v1/boosts/{bid}")
                status = r2.get("status")
            state[sid] = {"status": "completed" if status == "completed" else "processing",
                          "boost_id": bid, "uses": uses, "remaining": res.get("remaining_chances")}
            if status == "completed":
                done += 1
                alert(f"✅ اتشحن Muse طلب {o['order_ref']}: {uses}B — فرص باقية {res.get('remaining_chances')}")
                try:
                    sb(e, f"orders?order_ref=eq.{o['order_ref']}", "PATCH", {"status": "fulfilled"})
                except Exception: pass
            else:
                alert(f"ℹ️ شحن Muse طلب {o['order_ref']} لسه {status} (boost {bid})")
    save_state(state)
    return done

if __name__ == "__main__":
    if "--dry" in sys.argv:
        st, bal = api("GET", "/v1/balance"); print("balance", st, bal.get("chances"))
        st, pr = api("GET", "/v1/products"); print("boost available", (pr.get("boost") or {}).get("available"))
        run_once(dry=True); print("dry ok, no chances spent")
    else:
        while True:
            try: run_once()
            except Exception as ex: print("loop error", ex)
            time.sleep(60)
