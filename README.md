# tuaev.com

Personal consulting site for Soslan Tuaev. Next.js App Router, TypeScript, Tailwind CSS and Motion.

## Run locally

Use Node.js 22.17 or newer. The project uses npm and includes a lockfile.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Verify and preview

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm start -- --listen tcp://127.0.0.1:4173 --no-clipboard
```

Open [the production preview](http://127.0.0.1:4173). Rebuild after editing the source to update this preview.

## Hosting

Next.js exports the production site to `out/`. The site uses local fonts and WebP files. It needs no server runtime or API keys.

For a future Cloudflare Workers Static Assets deployment, set the build command to `npm run build` and the asset directory to `out/`. Use the exported 404 page for missing routes. Each build runs locally without publishing the site or changing DNS.

## Website reviews

The review dialog validates the URL and email in the browser. The visitor sends the prepared message through their email app. They can also copy the text. The site stores no submissions.

The address is in `src/lib/review.ts`. If you add a submission endpoint later, verify delivery before confirming receipt.

## Content

- `src/app/page.tsx` contains the offer, services and biography.
- `src/components/CaseStudy.tsx` contains the Secure Top Roofing case study. The chart compares organic Google Search clicks in two 28-day periods in 2026. The alert and quote are fictional examples.
- `src/app/globals.css` contains the shared styles. The case study uses its own CSS module.
- `public/images/` contains the two roofing photos.
