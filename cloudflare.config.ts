import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./worker/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "tuaev-com",
    entrypoint,
    compatibilityDate: "2026-12-16",
    workersDev: true,
    previewUrls: false,
    assets: { notFoundHandling: "404-page", runWorkerFirst: ["/api/*"] },
    env: {
      ASSETS: bindings.assets(),
      TELEGRAM_BOT_TOKEN: bindings.secret(),
      TELEGRAM_CHAT_ID: bindings.secret(),
      ENQUIRIES: bindings.rateLimit({ namespace: "5183042", simple: { limit: 6, period: 60 } }),
    },
    // The Telegram Bot API includes the credential in the outbound URL.
    observability: { enabled: true, logs: { enabled: true, invocationLogs: false }, traces: { enabled: false } },
  },
});
