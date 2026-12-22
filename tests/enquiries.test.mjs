import test from "node:test";
import assert from "node:assert/strict";
import worker, { handleEnquiry } from "../worker/index.ts";

const site = "https://tuaev-com.tuaev.workers.dev";
const endpoint = site + "/api/enquiries";
const review = { kind: "review", email: "hello@example.com", website: "example.com/roof?ref=123" };
const project = { kind: "project", business: "Plumbing & heating in Cork", email: "hello@example.com" };
const env = {
  TELEGRAM_BOT_TOKEN: "fake",
  TELEGRAM_CHAT_ID: "123",
  ENQUIRIES: { limit: async () => ({ success: true }) },
};
const ok = () => Response.json({ ok: true, result: { message_id: 1 } });
function post(payload, origin = site) {
  return new Request(endpoint, { method: "POST", headers: { Origin: origin, "Content-Type": "application/json" }, body: JSON.stringify(payload) });
}

test("only advertises direct sending with private credentials and spam controls", async () => {
  for (const [settings, available] of [[{}, false], [env, true], [{ ...env, TELEGRAM_CHAT_ID: "-123" }, false],
    [{...env, TURNSTILE_SECRET:"private"}, false], [{...env, ENQUIRIES: undefined}, false]]) {
    const response = await worker.fetch(new Request(endpoint), settings);
    assert.deepEqual(await response.json(), { available, siteKey: null });
    assert.equal(response.headers.get("cache-control"), "no-store");
  }
  assert.equal((await handleEnquiry(post(project), {})).status, 503);
});

test("custom briefs bypass package pricing and reject plan selection, empty briefs and invalid email", async () => {
  const custom = { kind: "custom", email: "joe@example.ie", business: "My personal site" };
  const messages = [];
  const send = async (_, init) => { messages.push(JSON.parse(init.body).text); return ok(); };
  for (const change of [{plan:"Growth"}, {business:"  "}, {email:"joe@localhost"}]) {
    assert.equal((await handleEnquiry(post({...custom, ...change}), env, send)).status, 400);
  }
  assert.equal((await handleEnquiry(post(custom), env, send)).status, 200);
  assert.equal(messages.length, 1);
  assert.match(messages[0], /Custom project enquiry/);
  assert.match(messages[0], /My personal site/);
  assert.match(messages[0], /joe@example.ie/);
  assert.doesNotMatch(messages[0], /Business|Local Enquiry System|Plan|€/);
});

test("review and package forms deliver one plain text alert to the configured private chat", async () => {
  for (const form of [review, project]) {
    const calls = [];
    const result = await handleEnquiry(post({ ...form, chat_id: 42 }), env, async (url, init) => {
      calls.push([url, JSON.parse(init.body)]);
      return ok();
    });
    assert.deepEqual(await result.json(), { ok: true });
    assert.equal(calls.length, 1);
    const [[url, message]] = calls;
    assert.equal(url, "https://api.telegram.org/botfake/sendMessage");
    assert.equal(message.chat_id, "123");
    assert.equal(message.parse_mode, undefined);
    assert(message.link_preview_options.is_disabled);
    assert(message.text.includes(form.email));
    assert(message.text.includes(form === review ? "https://example.com/roof" : project.business));
    assert(!message.text.includes("ref=123"));
  }
});

test("rejects malformed, oversized, cross-origin and spam requests before delivery", async () => {
  let calls = 0;
  const send = async () => { calls++; return ok(); };
  for (const body of [null, {}, { ...review, website: "" }, { ...project, business: "  " },
    { ...review, email: "a@b.c\nx" }, { ...review, companyUrl: "spam" }, { ...project, website: 1 },
    { ...review, email: "user@company" }, { ...project, email: "user@company" },
    { ...project, business: "x".repeat(401) }, { ...review, kind: "other" },
    { ...review, website: "https://a:b@example.ie/" }, { ...review, big: "x".repeat(9000) }]) {
    assert.equal((await handleEnquiry(post(body), env, send)).status, 400);
  }
  assert.equal((await handleEnquiry(post(review, "https://example.net"), env, send)).status, 403);
  const blocked = { ...env, ENQUIRIES: { limit: async () => ({success: false}) } };
  assert.equal((await handleEnquiry(post(review), blocked, send)).status, 429);
  assert.equal(calls, 0);
});

test("explicit rejections and ambiguous failures never report success or resend", async () => {
  for (const [response, uncertain] of [[Response.json({ok:false},{status:403}),false],[Response.json({ok:true}),true],[null,true]]) {
    let calls = 0;
    const result = await handleEnquiry(post(project),env,async () => {
      calls++;
      if (!response) throw new Error("timeout");
      return response;
    });
    assert.equal(calls,1);
    assert.deepEqual(await result.json(),{ok:false,uncertain});
  }
});

test("configured Turnstile rejects absent tokens, wrong action or wrong site", async () => {
  const protectedEnv = {...env, TURNSTILE_SITE_KEY:"public", TURNSTILE_SECRET:"secret"};
  assert.equal((await handleEnquiry(post(review),protectedEnv)).status,403);
  const valid = {success:true, action:"review", hostname:new URL(site).hostname};
  for (const change of [{success:false},{action:"project"},{hostname:"wrong.example"},{}]) {
    let count = 0;
    const result = await handleEnquiry(post({...review,turnstileToken:"token"}),protectedEnv,async url=>{
      if(url.endsWith("/siteverify")) return Response.json({...valid,...change});
      count++;
      return ok();
    });
    const pass = Object.keys(change).length === 0;
    assert.equal(result.status,pass?200:403);
    assert.equal(count,pass?1:0);
  }
});

test("only project enquiries can include a recognised plan", async () => {
  const messages = [];
  const send = async (_url, init) => {
    messages.push(JSON.parse(init.body).text);
    return ok();
  };
  for (const plan of ["Build", "Care", "Growth"]) {
    assert.equal((await handleEnquiry(post({ ...project, plan }), env, send)).status, 200);
    assert.ok(messages.at(-1).includes("€2,500 + VAT"));
    assert.ok(messages.at(-1).includes("Plan interest  " + plan));
  }
  for (const plan of [null, 1, ["Build"], "Growth\nFake", "Other"]) {
    assert.equal((await handleEnquiry(post({ ...project, plan }), env, send)).status, 400);
  }
  assert.equal((await handleEnquiry(post({ ...review, plan: "Care" }), env, send)).status, 400);
  assert.equal(messages.length, 3);
});
