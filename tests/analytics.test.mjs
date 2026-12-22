import test from "node:test";
import assert from "node:assert/strict";

test("measure visits and events regardless of analytics cookie choice", async () => {
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = "G-TEST";
  const scripts = [];
  const storage = new Map();
  globalThis.window = {};
  globalThis.location = { origin: "https://tuaev.com", pathname: "/" };
  globalThis.document = {
    createElement: () => ({}),
    head: { append: script => scripts.push(script) },
  };
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: {
    getItem: key => storage.get(key),
    setItem: (key, value) => storage.set(key, value),
  } });
  const { syncAnalytics, chooseAnalytics, measurePage, track, preference } = await import("../src/lib/analytics.ts");
  assert.equal(preference(), null);
  syncAnalytics("/");
  syncAnalytics("/");
  assert.equal(window.dataLayer[0][1], "default");
  assert.equal(window.dataLayer[0][2].analytics_storage, "denied");
  track("demo_started");
  chooseAnalytics(false);
  track("demo_completed");
  chooseAnalytics(true);
  assert.equal(preference(), true);
  document.cookie = "_ga=example";
  track("email_clicked");
  chooseAnalytics(false);
  assert.equal(preference(), false);
  assert.match(document.cookie, /Max-Age=0/);
  measurePage("/pricing");
  assert.equal(scripts.length, 1);
  const commands = name => window.dataLayer.filter(args => args[0] === name);
  assert.deepEqual(commands("consent").map(args => args[2].analytics_storage), ["denied", "granted", "denied"]);
  assert.deepEqual(commands("event").map(args => args[1]), [
    "page_view", "demo_started", "demo_completed", "email_clicked", "page_view", "pricing_viewed",
  ]);
  track("project_enquiry", "custom");
  track("project_enquiry", "Care");
  track("project_enquiry");
  assert.deepEqual(commands("event").slice(-3).map(args => args[2]), [
    { enquiry_type: "custom" }, { enquiry_type: "package", plan: "Care" }, { enquiry_type: "package" },
  ]);
});
