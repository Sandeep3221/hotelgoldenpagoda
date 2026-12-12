# Hotel Golden Pagoda

Next.js App Router, JavaScript and the original stylesheet. Requires Node.js 20.9+.

```sh
npm install
npm run dev
```

Production: `npm run build`, then `npm start`.

Browser checks: `npx playwright install chromium`, `npm run build`, then `npm test`.
To use installed Chrome instead, set `PLAYWRIGHT_CHANNEL=chrome`.

Content and configuration live in `lib/content.js`. Original `.html` URLs are served by rewrites; canonical metadata, sitemap and robots.txt retain those URLs. Room and district details use dynamic routes.

Existing placeholders are unchanged: phone/WhatsApp numbers, unconfirmed email and booking-engine URL, social links, Unsplash photography, reviews/ratings, sample policies and road statuses. The enquiry form opens a `mailto:` draft; it has no server-side delivery integration. Weather uses Open-Meteo, while official alerts are external links.
