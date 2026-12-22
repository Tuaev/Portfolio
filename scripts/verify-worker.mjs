import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { Miniflare, Response, convertV4MiniflareOptions } from "miniflare";

const root = resolve(".cloudflare/output/v1/workers/default");
const config = JSON.parse(await readFile(resolve(root, "worker.config.json"), "utf8"));
const { namespace, simple } = config.env.ENQUIRIES;
const messages = [];
const runtime = new Miniflare(convertV4MiniflareOptions({
  scriptPath: resolve(root, "bundle", config.manifest.mainModule),
  modules: true,
  compatibilityDate: config.compatibilityDate,
  ratelimits: { ENQUIRIES: { namespace_id: namespace, simple } },
  bindings: { TELEGRAM_CHAT_ID: "12345", TELEGRAM_BOT_TOKEN: "TEST" },
  async outboundService(request) {
    if (request.url !== "https://api.telegram.org/botTEST/sendMessage") {
      return new Response(null, { status: 404 });
    }
    messages.push(await request.json());
    return Response.json({ ok: true, result: { message_id: messages.length } });
  },
}));

try {
  const origin = "https://example.org";
  const url = origin + "/api/enquiries";
  const settings = await runtime.dispatchFetch(url);
  assert.deepEqual(await settings.json(), { available: true, siteKey: null });
  for (let i = 0; i <= simple.limit; i++) {
    const form = i % 3 === 2
      ? { kind: "custom", business: "Personal site", email: "qa@example.org" }
      : i % 3 === 1
      ? { kind: "review", website: "example.org", email: "qa@example.org" }
      : { kind: "project", business: "Dublin kitchens", email: "qa@example.org" };
    const response = await runtime.dispatchFetch(url, {
      method: "POST",
      headers: { Origin: origin, "Content-Type": "application/json", "CF-Connecting-IP": "192.0.2.2" },
      body: JSON.stringify(form),
    });
    assert.equal(response.status, i === simple.limit ? 429 : 200);
    assert.equal((await response.json()).ok, i !== simple.limit);
  }
  assert.equal(messages.length, simple.limit);
  assert(messages.every(message => message.chat_id === "12345"));
  assert(messages.some(message => message.text.includes("Free video review")));
  assert(messages.some(message => message.text.includes("€2,500 + VAT")));
  assert(messages.some(message => message.text.includes("Custom project enquiry")));
  console.log("All three forms reached the simulated Telegram chat. The Worker blocked excess requests.");
} finally {
  await runtime.dispose();
}
