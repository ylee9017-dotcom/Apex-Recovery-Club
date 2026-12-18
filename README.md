# Roadside App — Towing & Roadside Assistance Landing Page

A fast, mobile-first, SEO/GEO/AEO-ready landing page built with the "Roadside App" light mobility-app design system (cobalt `#2A4BFF`, graphite `#0E1116`, fog `#F3F5F9`, lime `#C8FF3D`, amber `#FFB020`).

Every key fact (name, services, area, hours, phone, pricing rules, Flatbed vs. Wheel-Lift table, coverage table, safety guide, 10 `<details>/<summary>` FAQs, and Business Facts `<dl>`) is present in **static HTML** inside `index.html` so search crawlers and visitors with JavaScript disabled can read 100% of the page, while the interactive React layer powers the booking sheet, geolocation button, tow estimator calculator, `?service=` ad message-match whitelist, and `dataLayer` event hooks.

---

## 1. Every `[PLACEHOLDER]` to Replace Before Launch

Update these consistently across `src/data/siteConfig.ts`, `index.html`, `public/robots.txt`, `public/sitemap.xml`, `public/sitemap-images.xml`, `public/404.html`, `public/llms.txt`, and `metadata.json`:

- `[BUSINESS NAME]` and `[BRAND]`
- `[PHONE]` and `tel:[PHONE]`
- `[CALL-TRACKING NUMBER]` *(only swap via JS for paid/non-organic traffic; keep primary `[PHONE]` in static HTML & schema)*
- `[SMS NUMBER]` and `sms:[SMS NUMBER]?body=...`
- `[CITY, STATE]`, `[CITY]`, `[STATE]`, `[COUNTY]`, `[ZIP]`
- `[ADDRESS]` *(or `"Service-area business"` if no walk-in office)*
- `[LATITUDE]` and `[LONGITUDE]` *(in JSON-LD `GeoCoordinates`)*
- `[AREA 2]`, `[AREA 3]`, `[AREA 4]`, `[AREA 5]`, `[AREA 6]`
- `[HIGHWAYS]`, `[LANDMARKS]`, `[NEIGHBORHOODS]`
- `[HIGHWAY / EXIT PLACEHOLDER]`, `[LOCAL LANDMARK]`
- `[yes/no]` *(licensed & insured status)*
- `[XX]` *(verified typical arrival time in minutes — per area if known)*
- `[cards, cash, etc.]` *(real accepted payment methods)*
- `[LICENSE # IF ANY]`
- `[YEAR STARTED]`
- `[NUMBER OF TRUCKS]`, `[TRUCK TYPES & CAPACITIES]`, `[DRIVER TRAINING / CERTIFICATIONS]`
- `[REAL REVIEW HERE]`, `[FIRST NAME]`, `[CITY / AREA]` *(paste verified reviews only; never invent ratings or stars)*
- `[REAL RECENT JOB PLACEHOLDER]` *(general highway, vehicle type, equipment used, outcome — no private data)*
- `[YOUR-DOMAIN.COM]` *(absolute HTTPS domain, choose www or non-www and 301-redirect the other)*
- `[FORM ENDPOINT]` *(connect form submission to your CRM/webhook/backend endpoint)*
- `[GOOGLE BUSINESS PROFILE URL]` and `[GOOGLE BUSINESS PROFILE REVIEW URL]`
- `[OFFICIAL STATE DOT MOVE-OVER LAW URL]`
- `[YOUTUBE VIDEO URL]` *(add `VideoObject` schema only after video is published & embedded)*
- `[DATE]` and `[YYYY-MM-DD]` *(update ONLY when real content changes)*
- `[INDEXNOW-KEY]` *(rename `public/INDEXNOW-KEY.txt` to `<your-real-key>.txt` containing the same key)*
- `[GOOGLE-VERIFICATION-TOKEN]`, `[BING-VERIFICATION-TOKEN]`, `[YANDEX-VERIFICATION-TOKEN]`, `[NAVER-VERIFICATION-TOKEN]`

---

## 2. Owner Decisions

1. **AI Training Crawlers (`public/robots.txt`)**: Default is **`Allow: /`** for `GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`, and `Meta-ExternalAgent`. Change `Allow: /` to `Disallow: /` in that clearly marked block if you want to opt out of model training. **Blocking `Google-Extended` does NOT affect Google Search rankings.** Keep AI *search/retrieval* bots (`OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Perplexity-User`, `Claude-SearchBot`, `Claude-User`, `DuckAssistBot`, `MistralAI-User`, `Meta-ExternalFetcher`, `Amazonbot`) set to `Allow: /` so answer engines can cite you.
2. **Tow Estimator Rates (`src/data/siteConfig.ts` → `RATES`)**: All 5 values ship as `null` so no invented dollar prices appear. Fill in **all** confirmed real rates (`hookup`, `perMile`, `afterHours`, `winch`, `heavyMultiplier`) only if you want an estimate range displayed; otherwise keep `null` so the calculator safely shows `"Exact rate confirmed by dispatch"`.
3. **Self-Hosting Fonts**: Fonts load with `display=swap` from Google Fonts. For maximum LCP performance and zero third-party font requests, download variable `.woff2` files for **Bricolage Grotesque**, **Inter**, and **JetBrains Mono**, place them in `public/fonts/`, declare `@font-face` rules with `font-display: swap`, and `<link rel="preload" as="font">` the Bricolage Grotesque file.
4. **CDN / WAF Bot Protection Warning**: Check Cloudflare, Vercel, Netlify, or host bot-protection settings. Many firewalls challenge or block AI retrieval bots (`OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`) and SEO audit tools (`AhrefsBot`, `SemrushBot`) by default even when `robots.txt` allows them.
5. **About `public/llms.txt`**: Included as an optional short summary file. **It is NOT expected to affect Google Search rankings** and does not replace crawlable HTML or structured data.
6. **Crew Section**: If you do not have real driver photos, licenses, or training details ready, remove the `#crew` block in `src/components/TruckComparisonSection.tsx` before launch.

---

## 3. IndexNow Setup & Ping Instructions

1. Generate a random 32-character alphanumeric key (e.g., via `openssl rand -hex 16`).
2. Rename `public/INDEXNOW-KEY.txt` to `public/<your-key>.txt` and replace its contents with `<your-key>`.
3. Deploy the site so `https://<your-domain>/<your-key>.txt` returns HTTP `200`.
4. After every real publish or content update, run:
   ```bash
   SITE_HOST=yourdomain.com INDEXNOW_KEY=yourkey node scripts/ping-indexnow.mjs
   ```
   One ping notifies **Bing, Yandex, Naver, Seznam.cz, and Yep**.

---

## 4. Launch Order

1. Verify hosting serves **HTTPS**, **HSTS**, single canonical host (`www` or non-`www` with 301), and real HTTP **404** status on `404.html`.
2. **Google Search Console** — verify domain, submit `sitemap.xml` and `sitemap-images.xml`.
3. **Bing Webmaster Tools** — import directly from Google Search Console, submit sitemaps, monitor AI Performance report.
4. **IndexNow ping** — run `scripts/ping-indexnow.mjs` once live.
5. **Google Business Profile** — complete categories, services, areas, photos, and starter posts (`offsite-pack.md`).
6. **Apple Business Connect** — claim and verify for Apple Maps / Siri.
7. **Bing Places** — import from Google Business Profile.
8. **Yelp & Nextdoor** — claim with exact Master NAP.
9. **YouTube** — upload 60–90s highway safety breakdown video, embed in `#safety-video`, activate `VideoObject` schema.
10. **Review short link & QR code** — add to itemized receipts and start asking every customer equally.

---

## 5. Pre-Launch Verification Checklist

- [ ] **NAP Match**: Exact same business name, primary phone, address/service area, and 24/7 hours on page, in JSON-LD, and across directories.
- [ ] **Schema Validation**: Test with Google Rich Results Test & Schema.org Validator (zero errors; no fake `Review`/`AggregateRating`).
- [ ] **Mobile Speed Test**: Run PageSpeed Insights on mobile (targets: LCP < 2.0s, CLS < 0.05, INP < 200ms).
- [ ] **Call & SMS Test**: Tap top bar, hero, tile, estimator, FAQ, final CTA, and mobile bottom bar links on a real phone.
- [ ] **Form Test**: Test validation, honeypot, geolocation failure fallback, real endpoint POST, and in-page success state.
- [ ] **JS-Disabled Readability**: Disable JavaScript in DevTools and verify H1, Quick Answer, services, pricing table, Flatbed vs. Wheel-Lift table, coverage table, 10 `<details>/<summary>` FAQs, and Business Facts are fully readable.
- [ ] **Estimator Audit**: Confirm zero invented dollar prices appear while `RATES` contains `null`.

---

## 6. 30-Day Follow-Up Checklist

- [ ] Check Google Search Console indexing, Coverage errors, and Core Web Vitals.
- [ ] Check Bing Webmaster Tools crawl stats and **AI Performance** citation report.
- [ ] Run all 20 prompts in `ai-visibility-tests.md` and log citations & competitors.
- [ ] Publish 2–4 real GBP posts and upload real daylight truck/job photos (blur plates).
- [ ] Audit `call_click`, `sms_click`, and `form_submit` events plus GA4 `"AI assistants"` channel group.
- [ ] Replace placeholder images with verified local fleet photos once available.
