import { isPlan, validReplyEmail, websiteAddress } from "../src/lib/review.ts";

const maxBytes = 8192;
const headers = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };
const fail = (status: number, uncertain = false) =>
  Response.json({ ok: false, uncertain }, { status, headers });

type Dependencies = {
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
  TURNSTILE_SITE_KEY?: string;
  TURNSTILE_SECRET?: string;
  ENQUIRIES?: { limit: (options: { key: string }) => Promise<{ success: boolean }> };
};

async function readForm(request: Request) {
  if (!request.body) return null;
  const reader = request.body.getReader();
  const bytes = new Uint8Array(maxBytes);
  let length = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (length + value.byteLength > maxBytes) {
      await reader.cancel();
      return null;
    }
    bytes.set(value, length);
    length += value.byteLength;
  }
  return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, length)));
}

function validate(data: unknown) {
  if (!data || typeof data !== "object") return null;
  const { kind, plan, website = "", email, business = "", companyUrl = "", turnstileToken = "" } =
    data as Record<string, unknown>;
  if (kind !== "review" && kind !== "project" && kind !== "custom") return null;
  if (plan !== undefined && (kind !== "project" || !isPlan(plan))) return null;
  if (companyUrl !== "" || typeof turnstileToken !== "string" || turnstileToken.length > 2048) return null;
  if (typeof email !== "string" || !validReplyEmail(email)) return null;
  if (typeof business !== "string" || business.length > 400 || (kind !== "review" && !business.trim())) return null;
  if (typeof website !== "string" || website.length > 1200) return null;
  // Reject control characters, spoofed line breaks and directional overrides.
  if (/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(email + website + business.replace(/[\r\n\t]/g, ""))) return null;
  const address = websiteAddress(website);
  if (!address && (kind === "review" || website.trim())) return null;
  return { kind, plan, address, email, business: business.trim().replace(/\s+/g, " "), turnstileToken };
}

export async function handleEnquiry(request: Request, env: Dependencies, send = fetch) {
  const url = new URL(request.url);
  const ip = request.headers.get("CF-Connecting-IP");
  const ready = Boolean(env.TELEGRAM_BOT_TOKEN && /^\d+$/.test(env.TELEGRAM_CHAT_ID || "") &&
    env.ENQUIRIES && Boolean(env.TURNSTILE_SITE_KEY) === Boolean(env.TURNSTILE_SECRET));
  if (request.method === "GET") {
    return Response.json({ available: ready, siteKey: env.TURNSTILE_SITE_KEY || null }, { headers });
  }
  if (request.method !== "POST") return fail(405);
  if (!ready || !env.ENQUIRIES) return fail(503);
  if (request.headers.get("Origin") !== url.origin) return fail(403);
  if (request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase() !== "application/json") return fail(415);
  if (Number(request.headers.get("Content-Length")) > maxBytes) return fail(413);
  try {
    const allowed = await env.ENQUIRIES.limit({ key: ip || "unknown" });
    if (!allowed.success) return fail(429);
  } catch {
    return fail(503);
  }
  const form = validate(await readForm(request).catch(() => null));
  if (!form) return fail(400);

  if (env.TURNSTILE_SECRET) {
    if (!form.turnstileToken) return fail(403);
    try {
      const response = await send("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: form.turnstileToken, ...(ip ? {remoteip: ip} : {}) }),
        signal: AbortSignal.timeout(4500),
        redirect: "manual",
      });
      if (!response.ok) return fail(503);
      const result = await response.json() as { success?: boolean; hostname?: string; action?: string };
      if (result.success !== true || result.action !== form.kind || result.hostname !== url.hostname) return fail(403);
    } catch {
      return fail(503);
    }
  }

  const text = [
    form.kind === "custom" ? "Tuaev.com · Custom project enquiry"
      : form.kind === "project" ? "Tuaev.com · The Local Enquiry System (€2,500 + VAT)" : "Tuaev.com · Free video review",
    "",
    form.plan && "Plan interest  " + form.plan,
    "Reply to " + form.email,
    form.address && "Website  " + form.address,
    form.kind === "project" && "Business  " + form.business,
    form.kind === "custom" && "Project  " + form.business,
  ].filter(line => typeof line === "string").join("\n");

  try {
    const response = await send("https://api.telegram.org/bot" + env.TELEGRAM_BOT_TOKEN + "/sendMessage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text, link_preview_options: { is_disabled: true } }),
      signal: AbortSignal.timeout(7000),
      redirect: "manual",
    });
    const data = await response.json() as { ok?: boolean; result?: {message_id?: number} };
    if (!response.ok || data.ok !== true || !data.result?.message_id) {
      console.warn({ event: "telegram_rejected", status: response.status });
      return fail(502, data.ok !== false);
    }
    return Response.json({ ok: true }, { headers });
  } catch {
    // The remote side may already have accepted the message. Do not retry automatically.
    console.warn({ event: "telegram_unconfirmed" });
    return fail(504, true);
  }
}

const worker = {
  async fetch(request: Request, env: Dependencies & { ASSETS: { fetch(request: Request): Promise<Response> } }) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/enquiries") return handleEnquiry(request, env);
    if (pathname.startsWith("/api/")) return fail(404);
    return env.ASSETS.fetch(request);
  },
};

export default worker;
