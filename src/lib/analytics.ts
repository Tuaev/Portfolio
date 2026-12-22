import type { Plan } from "./review";

const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
export const analyticsEnabled = !!id && /^G-[A-Z0-9]+$/.test(id);
export const choiceKey = "tuaev.analytics.v1";
const lifetime = 180 * 86400;
const pages = new Set(["/", "/pricing", "/privacy", "/case-studies/secure-top-roofing", "/case-studies/irish-wrestling"]);
let storageAllowed: boolean | undefined;
let currentPage = "";

declare global {
  interface Window { dataLayer?: unknown[] }
}

export function preference(): boolean | null {
  try {
    const [choice, expires] = (localStorage.getItem(choiceKey) || "").split(":");
    if (Number(expires) > Date.now() && (choice === "yes" || choice === "no")) return choice === "yes";
  } catch { /* Keep cookies off if storage is blocked. */ }
  return null;
}

function tag(...args: unknown[]) {
  // Google tag expects an arguments object in the queue.
  void args;
  // eslint-disable-next-line prefer-rest-params
  (window.dataLayer ??= []).push(arguments);
}

export function measurePage(path: string) {
  if (storageAllowed === undefined || currentPage === path) return;
  currentPage = path;
  if (!pages.has(path)) return;
  tag("set", { page_location: location.origin + path, page_referrer: "" });
  tag("event", "page_view");
  if (path === "/pricing") track("pricing_viewed");
}

export function track(event: "demo_started" | "demo_completed" | "pricing_viewed" | "plan_selected" |
  "review_requested" | "project_enquiry" | "email_clicked", selection?: Plan | "custom") {
  if (storageAllowed === undefined || !pages.has(currentPage)) return;
  const parameters = selection && selection !== "custom" ? { plan: selection } : {};
  if (event === "project_enquiry") {
    tag("event", event, { ...parameters, enquiry_type: selection === "custom" ? "custom" : "package" });
  } else tag("event", event, parameters);
}

export function syncAnalytics(path: string, allowCookies = preference() === true) {
  if (!analyticsEnabled) return;
  if (location.origin !== "https://tuaev.com" && location.origin !== "https://www.tuaev.com") return;
  if (storageAllowed === allowCookies) return;
  const initial = storageAllowed === undefined;
  storageAllowed = allowCookies;
  tag("consent", initial ? "default" : "update", {
    analytics_storage: allowCookies ? "granted" : "denied",
    ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
  });
  if (!initial && !allowCookies) clearCookies();
  if (!initial) return;
  tag("js", new Date());
  tag("set", { page_location: location.origin + (pages.has(path) ? path : "/"), page_referrer: "" });
  tag("config", id, {
    send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
    cookie_domain: "none", cookie_expires: lifetime, cookie_update: false,
  });
  measurePage(path);
  const script = document.createElement("script");
  script.async = true;
  script.referrerPolicy = "no-referrer";
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  document.head.append(script);
}

export function chooseAnalytics(allow: boolean) {
  try {
    localStorage.setItem(choiceKey, (allow ? "yes:" : "no:") + (Date.now() + lifetime * 1000));
  } catch { allow = false; }
  syncAnalytics(location.pathname, allow);
}

function clearCookies() {
  try {
    for (const cookie of document.cookie.split("; ")) {
      const name = cookie.split("=")[0];
      if (name === "_ga" || name === "_ga_" + id?.slice(2)) document.cookie = name + "=; Max-Age=0; Path=/";
    }
  } catch { /* The browser blocks cookie access. */ }
}
