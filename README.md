# tuaev.com

Soslan Tuaev’s consulting site for Irish trades and service businesses. Next.js exports the pages to `out/`. Cloudflare serves those files and runs a Worker for `/api/enquiries`.

## Local development

Use Node.js 24.22.1 from `.nvmrc` and npm.

```sh
nvm use
npm ci
npm run dev
```

[Next.js on port 3000](http://localhost:3000) uses the email fallback. Use the Worker preview to test the complete site.

## Build and verify

```sh
npm run lint
npm run typecheck
npm test
npm run worker:build
npm run worker:check
npm run worker:preview -- --host 127.0.0.1 --port 4174
```

Open [the Worker preview](http://127.0.0.1:4174). Rebuild and restart the preview after changes.

The build combines the Next.js export with the Worker through Vite. The check runs a deployment dry run and tests the compiled Worker with a simulated Telegram API. It never sends real alerts. The interactive preview can send real alerts when you configure Telegram.

## Private Telegram alerts

1. Create a dedicated Tuaev.com bot with [BotFather](https://t.me/BotFather) using `/newbot`.
2. Start a private chat with the bot.
3. On macOS, run `npm run telegram:pair`. Enter the token in the hidden field.
4. Send the pairing message to the bot and select Verify.

The script checks the private chat ID against the sender. It creates a local, owner-only `.dev.vars` file and refuses to overwrite an existing file. Pairing requires a bot without an active webhook.

For manual setup, create a private `.dev.vars` file in the project root. Add `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` as separate KEY=value lines. Use a verified positive ID from your private chat with the bot. Keep this file out of Git. Never put credentials in the client bundle, command arguments or screenshots.

## Deployment

The target is the `tuaev-com` Worker on workers.dev. This configuration has no custom domain or DNS routes. The CLI needs an authenticated Cloudflare account with Workers Scripts Write access. The Codex connector and the local CLI use separate sign-ins.

After local verification, use a file that contains only the two Telegram secrets.

```sh
npm run deploy -- --secrets-file .dev.vars
```

Use the published URL to check the homepage, pricing, both case studies, privacy and a missing route. Check that `GET /api/enquiries` reports `available: true`. This indicates configuration only. Submit a clearly labelled test from each form and confirm both alerts in the private chat.

## Enquiry behaviour

- The free review asks for a website and email. The €2,500 project form asks for business details and email. Its website field is optional.
- The Worker checks the origin, input size, field values and a hidden spam field. It limits each IP to six attempts per minute at the Cloudflare location.
- The Worker confirms delivery only after Telegram returns a message ID. It never retries an uncertain delivery. The website keeps no enquiry database.
- Visitors can prepare an email or copy their message if direct submission fails. The fallback address lives in `src/lib/review.ts`.
- Turnstile is optional and inactive by default. To enable it, configure both `TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET` on the Worker for the correct host. A partial configuration disables direct submission.

## Content

- `src/app/page.tsx` contains the offer, work summaries and biography.
- `src/app/pricing/` covers The Local Enquiry System, the €2,500 introductory price for the first three clients, both guarantees and optional Care (€99/month) and Growth (€349/month) plans. Review the introductory copy after the third client.
- `src/app/case-studies/secure-top-roofing/` and `src/components/CaseStudy.tsx` cover 15 December 2025 through 14 December 2026. The owner estimates 175–250 business enquiries, including 59 screened website enquiries. Of these, 45 were quote requests. Google Business Profile figures cover July to partial December 2026 and are separate. Figures come from screened alerts, Search Console and owner-reported ad spend. The alert and quote examples are fictional.
- `src/app/case-studies/irish-wrestling/` uses the current [Wrestling Ireland](https://www.irishwrestling.ie/) design. The desktop, mobile and detail views are in `public/images/iawa-*.jpg`.
- `src/app/privacy/` describes how the forms handle enquiry details.
