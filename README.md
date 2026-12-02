# sivak.ai

Company website of sivak.ai (sivak.ai s.r.o.): Czech at `/`, English at `/en`, with three service
pages (AI solutions, software development, security), how we work, how we protect your data, how we measure
results, about us and the privacy policy in both languages, and in Czech the three industry pages. AI training is not offered: its pages `/ai-skoleni` and `/en/ai-training` were
removed in November 2026 and redirect to the home page (see "Removed pages").

Built with [Astro](https://astro.build) and deployed to **Cloudflare Workers with static assets**.

## Architecture

```
Request ─▶ Cloudflare
           ├─ static asset (HTML, CSS, fonts, images, vCards) ─▶ served directly, no Worker run
           └─ "/", "/en", "/cs*", "/*/", "/*.html", "/ai-skoleni*", "/en/ai-training*", "/api/*",
              "/robots.txt"   (assets.run_worker_first)
                 ─▶ src/worker.ts
                      ├─ 308 to the canonical URL, 301 from a removed page (src/lib/routing.ts)
                      └─ Astro handler ─▶ prerendered page from the asset store
                                        └─ on-demand route: POST /api/poptavka (the enquiry dialog)
                                             ├─ D1 binding DB (enquiries, rate limit)
                                             ├─ Turnstile siteverify
                                             └─ e-mail: EMAIL send_email binding (Cloudflare Email Service)
           cron "0 * * * *" ─▶ src/worker.ts scheduled(): retention cleanup in D1
```

**Why Workers static assets, not Pages:** it is what Cloudflare recommends for new projects and
what `@astrojs/cloudflare` v13+ targets; Pages gets no new features. One Worker serves the static
pages and the few dynamic routes, the canonical-URL redirects run in front of the static pages (Pages
would need Functions plus `_routes.json` for the same), and D1, Email Service, Observability and
Workers Builds all attach to the same Worker.

Content pages are prerendered at build time (`output: "static"`); only `src/pages/api/*` sets
`prerender = false` and runs on the Worker.

### URLs and languages

Czech lives at `/`, English at `/en`. Pages that exist in both languages are listed in
`src/i18n/pages.ts`: `/` ↔ `/en`, `/ai-reseni` ↔ `/en/ai-solutions`, `/vyvoj-softwaru` ↔
`/en/software-development`, `/bezpecnost` ↔ `/en/security`, `/jak-pracujeme` ↔ `/en/how-we-work`, `/duvera` ↔
`/en/trust`, `/vysledky` ↔ `/en/results`, `/o-nas` ↔ `/en/about`, `/ochrana-osobnich-udaju` ↔ `/en/privacy`. That
list drives the sitemap (without `NOINDEX_PAGES`: the draft privacy policy) and the `?lang=` compatibility redirect. The service pages of the earlier site
(`/ai-agenti`, `/ai-automatizace`, `/pilotni-projekt`, `/ai-bezpecnost` and their English twins) answer
with a 308 to the page that replaced them (`MOVED_PAGES` in the same file); pages removed without a
replacement answer with a 301 to the home page (`REMOVED_PAGES`).

| Request | Response |
| --- | --- |
| `/`, whatever `Accept-Language` or cookie | 200 Czech. There is no language redirect: crawlers and browsers get the same page, no `Vary` needed. |
| `/x/`, `/x.html`, `/x/index.html`, `/index.html`, `/en/` | 308 to `/x`, `/` or `/en`, query string kept |
| `/cs`, `/cs/*` | 308 → `/`, `/*` (the old Czech prefix) |
| `/ai-agenti`, `/ai-bezpecnost`, … (`MOVED_PAGES`) | 308 to the new service page, e.g. `/ai-reseni`, `/bezpecnost` |
| `/ai-skoleni`, `/en/ai-training` and everything under them (`REMOVED_PAGES`) | 301 → `/`, `/en`, query string kept |
| `/?lang=en`, `/en?lang=cs` (old switch links) | 308 to that language's version of the page, without the parameter; sets the `lang` cookie |

The asset server would redirect these variants with 307 (`html_handling: auto-trailing-slash`), so
the Worker takes them first: `run_worker_first` lists `"/*/"` and `"/*.html"` (`*` matches across
`/`), plus `/`, `/en` and `/cs*` for the old prefix and parameter, and the removed pages with `/*`
under them. Pages, fonts and images otherwise
never run the Worker. `src/lib/routing.ts` does the redirects.

The language switch (header, footer) links straight to the counterpart (`/` ↔ `/en`, each service
page to its twin) and stores the choice in the `lang` cookie from
JavaScript. Instead of a redirect, pages with a twin show a small suggestion after they have rendered
(`src/components/LanguageHint.astro`, `language-hint.ts`): "Switch to English" on Czech pages when the
browser lists neither cs nor sk, "Přepnout do češtiny" on English pages when it does. A stored choice
wins over the browser; using or closing the suggestion stores one. It is fixed under the header (no
layout shift) and appears after load (never the LCP element).

### Removed pages

AI training is not offered any more. `/ai-skoleni`, its English twin `/en/ai-training`, their thank-you
pages, copy, components, share images and the enquiry form were removed in November 2026, together with
the earlier design they were the last users of (`src/layouts/Base.astro`, `src/styles/global.css`, the
content collections in `src/content`). No page links to them and the sitemap does not list them.

`REMOVED_PAGES` in `src/i18n/pages.ts` maps each to the home page of its language: `/ai-skoleni` → `/`,
`/en/ai-training` → `/en`. `src/lib/routing.ts` answers the page and everything under it (the former
thank-you pages, a trailing slash, `.html`, the old `/cs` prefix) with one **301**, query string kept.
There is no static file for these URLs, so `wrangler.jsonc` → `run_worker_first` must list `"<path>"`
and `"<path>/*"`, or the visitor gets the 404 page instead (`tests/removed-pages.test.mjs`).
`/en/ai-skoleni` never existed and stays a 404.

What stayed on purpose: the enquiry API `POST /api/poptavka`, the D1 database with its migrations and the
hourly retention cron (see "The enquiry API"). Since late November 2026 the enquiry dialog posts to it.

### Home and service pages (the 2026 redesign)

**Three pillars (December 2026).** The site stands on three equal services: AI solutions (`/ai-reseni`),
custom software (`/vyvoj-softwaru`) and cybersecurity (`/bezpecnost`), the first three items of the main menu
in both languages. The home page is a signpost by the client's problem: the three entries right under the hero,
why one company for all three, the shared process, who is
responsible for what (roles, never a headcount), questions and the enquiry. Each service page stands on its own,
so a salesperson can send its link directly: its heading, a sample, typical situations, what we do, its own
sections (`blocks`, rendered by `Section.astro` like the content pages), steps, questions and the enquiry. What
used to be on the AI-first home page (what an agent does, the starter offers, the industries, the case study)
is on `/ai-reseni`; old links to those sections (`/#pro-koho`, …) are sent on by the home page's inline script
(`MOVED_SECTIONS` in `src/i18n/sections.ts`). How we protect your data is `/duvera` ↔ `/en/trust` (`trust` in
`src/site/pages.ts`, `pages-en.ts`), in the footer. Every call to action presets the enquiry dialog's "Oblast"
field (`Cta.area`; see "The enquiry API"). The content rules for every public page (no names outside the contact cards and the founder section of
`/o-nas`, no headcounts, certificates, prices, guaranteed response times or SLAs, no stand-in text, samples always
labelled as illustrations; Zapfloor, Phrase and Manboxeo only in the founder section of `/o-nas`) are tested on
the copy in `tests/public-copy.test.mjs` and on the built HTML in `npm run verify:seo`.

`/`, `/en` and the three service pages (`/ai-reseni`, `/vyvoj-softwaru`, `/bezpecnost` and their English
twins) are built from `src/components/site/` (`Home.astro`, `ServicePage.astro`, the shared `Shell.astro`
with header and footer) with the stylesheet `src/styles/site.css` and the typeface Archivo
(`src/styles/site-fonts.css`, files in `public/fonts`). Their copy is typed data in `src/site/cs.ts` and
`src/site/en.ts` (shape in `src/site/types.ts`); `tests/site.test.mjs` holds the content rules. Each
service page has Service, FAQPage and BreadcrumbList JSON-LD pointing at the homepage's organisation
(`ORGANIZATION_ID` in `src/lib/site.ts`). The language suggestion is not shown on these pages; the
header's language link is the switch.

The site is positioned by problem, not by industry, and never states the size of the companies we work for
(no "středně velké firmy", "mid-sized" or headcount range; Mirek's decision, 2 December 2026). The shared offer (the calls to action with their areas, the
four-phase AI ladder, the named starter offers, the three industries, the shared process and the roles; no
prices) lives once in `src/site/cs-offer.ts` and is reused by `src/site/cs.ts` and by the Czech-only pages in
`src/site/pages.ts` (the industry pages `/ai-pro-vyrobni-firmy`, `/ai-pro-softwarove-firmy` and
`/ai-pro-obchod-a-eshopy`, listed in `CZECH_ONLY_PAGES`: no hreflang, the language link leads to `/en`), then
`/jak-pracujeme`, `/duvera`, `/vysledky` and `/o-nas` (template `ContentPage.astro`), whose English twins are in
`src/site/pages-en.ts`. The privacy policy is `src/pages/ochrana-osobnich-udaju.astro` with its translation
`src/pages/en/privacy.astro`. The header and footer links are `menu` in
`cs.ts` and `en.ts`; the menu item "AI řešení" is marked on the industry pages too (`covers`), and `/ai-reseni`
links to them. The English site follows the same structure (`src/site/en-offer.ts`, `en.ts`); its industry
rows have no links, because the industry pages exist in Czech only.

`npm run verify:release` is `verify:seo` plus a search of every built page (the privacy policy included)
for stand-in text; run it before a deploy. Calls to action open the enquiry dialog (see "The enquiry API").
The copy holds no placeholder text: what is not documented is left out (`tests/site.test.mjs`).

The privacy policy and the 404 page are standalone pages with the same stylesheet. Every page uses
`src/layouts/Document.astro` (head, consent, analytics, structured data).

### Sitemap `<lastmod>`

`/sitemap.xml` lists every page in `SITEMAP_PAGES` (`src/i18n/pages.ts`): the twins with hreflang
alternates, the Czech-only pages (`CZECH_ONLY_PAGES`) without any. Each `<lastmod>`
is the time of the last commit that changed **that page's own sources**, read from the committed
`src/data/lastmod.json`, not the build date (which would mark every page as changed on every deploy).

Why a committed file: Workers Builds may clone the repository shallow, where `git log` only sees the
last commit, so the dates cannot be computed during the deploy build. `scripts/gen-lastmod.mjs`
computes them locally with the full history (`git log -1 --format=%cI -- <sources>`) and refuses to
run in a shallow clone. A page's sources are its route, its own components and its copy (for the home and
service pages the language's module `src/site/{cs,en}.ts`). Shared chrome (layout, header,
footer, global CSS, `src/lib/site.ts`) is left out on purpose. The list is `SOURCES` in the script.

**When to regenerate:** whenever you change a page's content or template, run `npm run lastmod` and
commit `src/data/lastmod.json` with the change (uncommitted sources count as changed now). A new page in
the sitemap needs its sources added to the script. `npm run lastmod:check` (also part of `npm test`)
fails when the file is missing a page or is behind git by a day or more (a squash merge re-dates
commits; same-day is accepted); it is skipped in a shallow clone. If a page is missing from the file,
the build warns and that URL gets no `<lastmod>`: never the build date.

### Where things live

| Path | What |
| --- | --- |
| `src/lib/site.ts` | Company facts, the contact card (Mirek Sivák, Zakladatel / Founder), the sales inbox, `MIREK_LINKEDIN_URL`, `PRIVACY_POLICY_URL`, GA ID |
| `src/components/` | Shared pieces: logo, icons, cookie banner, language suggestion |
| `src/lib/enquiry/fields.ts` | Fields of the enquiry API, limits, the checkbox text and its version, validation |
| `src/pages/ochrana-osobnich-udaju.astro` | Privacy policy, **draft** until the legal check |
| `src/lib/server/*` | Enquiry API handler, D1, rate limit, Turnstile, notification |
| `src/lib/routing.ts`, `src/i18n/pages.ts` | Canonical-URL redirects; the pages that exist in both languages; the moved and the removed pages |
| `src/site/{cs,en}.ts`, `src/components/site/`, `src/styles/site.css` | The home page and the service pages: copy, components, stylesheet (see "Home and service pages") |
| `src/data/lastmod.json`, `scripts/gen-lastmod.mjs` | The sitemap's `<lastmod>` per page (see "Sitemap `<lastmod>`") |
| `migrations/` | D1 schema (`wrangler d1 migrations apply`) |
| `wrangler.jsonc` | Worker config: assets, D1 binding (`sivak-ai`), vars, hourly cron, commented-out `send_email` |
| `docs/` | Migration inventory and parity checklist |
| `design/` | Brand and OG image sources |

Czech copy gets no-break spaces after one-letter prepositions automatically (`src/lib/czech.ts`).

## Local development

Requires **Node.js ≥ 22.23.4** (Astro 7; `.nvmrc` says 24).

```sh
npm install
cp .dev.vars.example .dev.vars        # Worker variables and secrets
cp .env.example .env                  # optional: PUBLIC_* build-time keys
npm run db:migrate:local              # builds once, then creates the tables in the local D1 (.wrangler/state)

npm run dev                           # Astro dev server on http://localhost:4321 (runs in workerd, local D1)
npm run preview                       # production build served by `wrangler dev --local` on http://localhost:8787
npm run check && npm run lint         # astro check (TypeScript) and ESLint
npm test                              # unit tests, including npm run lastmod:check
npm run lastmod                       # after changing a page: refresh src/data/lastmod.json, commit it
```

(`npm run preview` is local only.)
`npm run preview` is the closest to production: the same Worker, the static asset routing from
`wrangler.jsonc`, a local D1 database and the variables from `.dev.vars`. Stop it before running
another build.

Useful local checks:

```sh
curl -I -H 'Accept-Language: en' http://localhost:8787/          # 200 Czech: no language redirect
curl -I http://localhost:8787/o-nas/                              # 308 → /o-nas
curl -I http://localhost:8787/ai-skoleni/odeslano                 # 301 → /  (a removed page)
curl -I http://localhost:8787/en/ai-training                      # 301 → /en
curl -I http://localhost:8787/index.html                          # 308 → /
npx wrangler d1 execute sivak-ai --local --command "SELECT * FROM enquiries"
# the hourly retention cron, by hand:
curl -X POST -H 'Content-Type: application/json' -d '{"cron":"0 * * * *"}' \
  'http://localhost:8787/cdn-cgi/local/explorer/api/local/scheduled?worker=sivak-ai'
```

To try the enquiry API with Turnstile locally, use Cloudflare's test secret
`TURNSTILE_SECRET_KEY=1x0000000000000000000000000000000AA` in `.dev.vars`.

## Environment variables and secrets

Build-time (public, inlined into the static pages; set in `.env` locally and as **build variables**
in Workers Builds):

| Name | Purpose |
| --- | --- |
| `PUBLIC_TURNSTILE_SITE_KEY` | Site key of the sivak.ai Turnstile widget, rendered in the enquiry dialog. Empty in a build = the dialog shows the e-mail address instead of the form. Locally / preview only: the visible test key `1x00000000000000000000AA`. |

`PUBLIC_GOOGLE_ADS_CONVERSION_LABEL` belonged to the removed form and is read by nothing.

Runtime (Worker). Non-secret values are in `wrangler.jsonc` → `vars`; secrets are set with
`wrangler secret put NAME` (locally in `.dev.vars`):

| Name | Kind | Purpose |
| --- | --- | --- |
| `SITE_ENV` | var | `production` (wrangler.jsonc), `preview` (env.preview) or `development` (.dev.vars). Anything else counts as production. |
| `ENQUIRY_NOTIFY_TO` | var | Comma-separated recipients, default `mirek@sivak.ai,matous@sivak.ai` |
| `ENQUIRY_FROM_EMAIL` | var | Sender, `web@sivak.ai` (sivak.ai is onboarded for Email Sending); shown as "sivak.ai – poptávky" |
| `NOTIFY_DISABLED` | var | `1` = kill switch: never send, log only |
| `TURNSTILE_SECRET_KEY` | secret | Turnstile server-side verification; required in production (no test keys). The preview has the public test secret in `env.preview.vars`. |
| `IP_HASH_SALT` | secret | HMAC-SHA256 key for the IP hash (rate limit, `ip_hash` column), e.g. `openssl rand -hex 32`. Required in production **and preview**; only `development` may run without it (no rate limit, `ip_hash` NULL). |
| `DB` | D1 binding | Enquiries and rate limit; required (without it the API answers 503) |
| `EMAIL` | send_email binding | Cloudflare Email Service, production only; restricted to `mirek@sivak.ai` and `matous@sivak.ai` |

## Cookie consent

Every page (they all use `src/layouts/Document.astro`) has the cookie banner (`src/components/CookieConsent.astro`, logic in
`src/components/cookie-consent.ts`, shared values and texts in `src/lib/consent.ts`), with **Google
Consent Mode v2**:

- The first thing in `<head>` is an inline script: it defines `gtag`, sets `ad_storage`,
  `analytics_storage`, `ad_user_data` and `ad_personalization` to `denied` (`wait_for_update: 500`,
  `ads_data_redaction`) and, if there is a current stored choice, applies it with `gtag('consent',
  'update', …)` — all before the `gtag('config', …)` calls at the end of `<body>`. gtag.js itself is
  loaded after the page (window load, then idle time), off the critical path; the queued calls keep their
  order, so Consent Mode stays "advanced" (cookieless pings while denied). Denied, the Google tags set no
  cookies.
- Banner: "Přijmout" / "Odmítnout" (same size and style) and "Nastavení" with the one optional toggle
  Analytické (`analytics_storage`); the ad consent types (`ad_storage`, `ad_user_data`,
  `ad_personalization`) stay denied, there is no marketing purpose.
  Nezbytné always on, nothing pre-ticked. English on `/en`. Fixed to the viewport bottom (no layout
  shift), non-modal; when reopened from the footer, focus moves into it and back to the link afterwards;
  Escape closes the settings and never counts as a choice.
- The choice is stored in `localStorage` (`sivak-ai-consent`: `{ v, at, analytics }`) for
  **6 months**; expired, or `COOKIE_CONSENT_VERSION` changed (bump it when purposes or texts change), the
  banner asks again and any `_ga*` / `_gcl_*` cookies are deleted.
- Footer link "Nastavení cookies" / "Cookie settings" (plus a button in the privacy policy) reopens the banner. Withdrawing sets the consent types back to denied and deletes `_ga`,
  `_ga_*` host-only and on every parent domain (`www.sivak.ai`, `.sivak.ai`). `_gcl_*` cookies an earlier
  visit may have left are deleted whatever the choice.
- No Google Ads and no marketing cookies: the banner and the privacy policy name Google Analytics only
  (`COOKIE_CONSENT_VERSION` 2026-11-17 asked every visitor again when the marketing purpose was removed).
- Without JavaScript there is no banner and no footer link, and no Google tag runs either.

## Performance

- CSS is inlined into every page (`build.inlineStylesheets: "always"`), so no stylesheet blocks the
  first paint (about 10 kB gzipped per page).
- Only the two Archivo files are preloaded (`archivo-latin-wdth-normal`, `archivo-latin-ext-wdth-normal`).
- Hero text slides in without fading, so it is painted at once and is the LCP element; the cookie bar
  opens after the first paint, in two short paragraphs, so it never is.

## The enquiry API

**Every call to action opens the enquiry dialog** (`src/components/site/EnquiryButton.astro` →
`EnquiryDialog.astro`, one per page in `Shell.astro`; script `src/components/enquiry-dialog.ts`, Turnstile
loaded on first opening by `src/components/turnstile.ts`). Fields: name, e-mail, message (required),
company (optional), the area ("Oblast": AI řešení / Software na míru / Bezpečnost / Zatím nevím, preset by the
button's `data-enquiry-area`, optional), the acknowledgement checkbox; hidden: `lang`, `consent_version`, the
honeypot `website`, and `cta` / `cta_place` / `page` (the button's label, where it is, the page path). The server
stores them as `source` = `lang:page?area=…#place:label`, e.g. `cs:/bezpecnost?area=security#hero:Domluvit
bezpečnostní prověrku` (`enquirySource` in `src/lib/enquiry/fields.ts`; query with `LIKE`, e.g.
`source LIKE '%?area=software#%'`). A page without the field (an old cached one) stores `cs:/#hero:…` as before,
so the area needs no migration; the notification e-mail names it. No migration: `note` holds the
message, `company` is `''` when not given (NOT NULL since 0001), `phone` / `participants` are NULL.
The dialog is a native modal `<dialog>` with an explicit Tab trap, Escape and backdrop close, focus
returned to the opener. Genuine contact links (people, footer, vCards, privacy contact) stay `mailto:`.

`POST /api/poptavka` (`src/lib/server/enquiry.ts`), in this order. The sender gets "přijali" (200 or
the 303) **only once the row is stored in D1**; every refusal is an error asking to try again later.

1. **Configuration**, before the body is read: no `DB` binding → 503 (every mode). Production and
   preview also refuse with 503 without `IP_HASH_SALT`; production without `TURNSTILE_SECRET_KEY` or with
   a Turnstile test secret. Each refusal logs a `config error`.
2. **Body size**: at most 32 KiB, counted while reading the stream (a missing or false `Content-Length`
   doesn't help) → 413.
3. **Rate limit**: at most 5 submissions per IP hash in 10 minutes, in D1 table `enquiry_attempts`. One
   conditional `INSERT … SELECT … WHERE (SELECT COUNT(*) …) < 5` admits or refuses (`meta.changes`), so
   parallel requests can't overshoot; the same batch deletes attempts older than 23 hours. If D1 fails
   here: 503 in production and preview, let through (warning) in development. The IP is never stored,
   only `HMAC-SHA256(IP_HASH_SALT, ip)`, truncated to 32 hex characters. Without the key (development
   only) there is no rate limit and `ip_hash` is NULL.
4. **Parsing**, then the **honeypot** (`website` field): filled → answered as success, nothing stored
   (the one deliberate exception, for bots).
5. **Validation** (`src/lib/enquiry/fields.ts`, the same code the browser runs): name, e-mail,
   message (10–2000 characters) and the checkbox required; company optional (2–150 when given).
6. **Turnstile** siteverify. Without `TURNSTILE_SECRET_KEY` the check is skipped with a logged warning
   outside production only. Cloudflare's test keys (`1x00000000000000000000AA` /
   `1x0000000000000000000000000000000AA`) work in development and preview and are refused in production.
7. **D1** insert with the checkbox time and wording version (`CONSENT_VERSION`), `utm_*`, `gclid`,
   landing URL, user agent and IP hash; `source` as above (no mode suffix: preview and development
   have databases of their own). Insert fails → 503 "zkuste to znovu".
8. **Notification** (after the response, `waitUntil`): see below. Its failure doesn't change the answer:
   the enquiry is stored in D1.

The checkbox ("Beru na vědomí…") acknowledges the privacy policy; it is not a GDPR consent, the legal
basis is art. 6(1)(b). The column is still called `consent`; `consent_text_version` stores the wording
version **the page submitted** in the hidden field `consent_version` (`2026-10-27-v2` since the change from
"Souhlasím…"). The server accepts only `SUPPORTED_CONSENT_VERSIONS` (`fields.ts`); anything else, or no
field (an old cached page), gets **409** "Formulář se mezitím změnil. Obnovte prosím stránku…". When the wording changes: bump `CONSENT_VERSION`, add it to the list, and
drop the old one once no old pages can be around.

**Logs** carry the enquiry id, a reason and error class/code only: never names, company, e-mail, phone,
note, IP, user agent, the e-mail subject or body, nor provider response bodies (`src/lib/server/log.ts`).

A JSON request (the dialog) gets a JSON answer; a plain form post gets a short HTML page. Campaign
parameters and, when missing, the page path come from the `Referer`.

Same-origin is enforced by Astro's `security.checkOrigin` (cross-site form posts get 403).

### E-mail notification

`src/lib/server/notify.ts` sends through **Cloudflare Email Service**, the only channel: the `EMAIL`
`send_email` binding, `env.EMAIL.send({ from: { email: "web@sivak.ai", name: "sivak.ai – poptávky" },
to, replyTo, subject, text, html })` (typed by `SendEmail` in `@cloudflare/workers-types`).

- sivak.ai is onboarded for Email Sending (return path `cf-bounce.sivak.ai`, DKIM selector `cf-bounce`,
  quota 200 a day). No destination-address verification and no Email Routing are needed; MX stays on
  Google Workspace.
- Recipients come from `ENQUIRY_NOTIFY_TO`; the binding's `allowed_destination_addresses` limits it to
  `mirek@sivak.ai` and `matous@sivak.ai` anyway. Reply-To is the enquirer's address, so a reply goes
  straight to them.
- Subject: `Poptávka z webu: <button label> – <name>[, <company>]`, `[EN]` for the English site. The body
  lists name, e-mail, company (if given), message, button, page, language, campaign and the stored source.
- A name or company starting with `TEST` gets `[TEST] ` in front of the subject. The first line of the
  e-mail names the host the form was sent from (workers.dev before the cutover).
- User input is HTML-escaped in the HTML part; line breaks are stripped from the subject.
- Nothing is sent outside production (`SITE_ENV=development` or `preview`; the preview has no binding
  either), when `NOTIFY_DISABLED=1`, without the binding, or while `ENQUIRY_FROM_EMAIL`/`ENQUIRY_NOTIFY_TO`
  are empty. A failure is logged with the enquiry id and the Email Service error code
  (e.g. `E_RATE_LIMIT_EXCEEDED`) and never changes the visitor's answer: the enquiry is already in D1.

### Retention and deletion

What `/ochrana-osobnich-udaju` promises, and what does it:

| Data | Kept | How |
| --- | --- | --- |
| `enquiry_attempts` (IP hash + time) | ≤ 24 hours | deleted after 23 h on every submission and by the hourly cron |
| `enquiries` rows | 24 months | the hourly cron deletes rows with `created_at` older than 24 months (`pruneEnquiries`) |
| Notification e-mails in the mirek@/matous@ mailboxes | 24 months | **by hand**: delete enquiry e-mails older than 24 months (e.g. a monthly mailbox search for "Poptávka z webu" or "Poptávka AI školení" older than 24 months) |
| Anything that became a contract | as the contract and the law require | copy what's needed into the contract records before the 24 months run out |

A data subject's request (access or erasure), by e-mail address, on the database in question:

```sh
npx wrangler d1 execute sivak-ai --remote -c wrangler.jsonc --command "SELECT * FROM enquiries WHERE email = 'jan@example.com'"
npx wrangler d1 execute sivak-ai --remote -c wrangler.jsonc --command "DELETE FROM enquiries WHERE email = 'jan@example.com'"
```

and delete the matching notification e-mails from both mailboxes.

## Deploy and cutover from Vercel

### Current state (27 October 2026)

- The sivak.ai zone is active on Cloudflare DNS (Free plan). The apex `A 76.76.21.21` and
  `www CNAME cname.vercel-dns.com` (both DNS-only) **still point to Vercel**, which keeps serving
  www.sivak.ai. MX is Google Workspace; Email Routing (inbound) is off and stays off.
- The production Worker **`sivak-ai` runs on workers.dev only**, https://sivak-ai.onfire4yhwh.workers.dev
  (`workers_dev: true`, no routes, no custom domain). Everything there is **noindex** (see below).
- D1 `sivak-ai` (`73a4d2d1-d42a-4b19-a853-463ee16dc1dd`, WEUR) has migrations **0001 and 0002** applied.
- **Email Sending is live**: sivak.ai is onboarded (status ready, return path `cf-bounce.sivak.ai`, DKIM
  selector `cf-bounce`, 200 e-mails a day). The `EMAIL` binding sends from `web@sivak.ai` to
  `mirek@sivak.ai` and `matous@sivak.ai` (`allowed_destination_addresses`); no destination verification
  or Email Routing is involved.
- **Turnstile**: one widget for `sivak.ai`, `www.sivak.ai` and `sivak-ai.onfire4yhwh.workers.dev`; its
  secret is the Worker secret `TURNSTILE_SECRET_KEY`, checked by the enquiry API. The enquiry dialog shows the
  widget; its site key is the build variable `PUBLIC_TURNSTILE_SITE_KEY`.
- Secrets on `sivak-ai`: `TURNSTILE_SECRET_KEY`, `IP_HASH_SALT`. (`ADMIN_USER` / `ADMIN_PASSWORD`, if still set
  from the removed admin, are unused and can be deleted.)
- Google Ads: not used; no page loads an Ads tag.

Deploying is `npm run deploy` (build + `wrangler deploy`), or Workers Builds (build command
`npm run build`, deploy command `npx wrangler deploy`, `NODE_VERSION=24`).

### noindex on workers.dev, keyed on the hostname

Before the cutover nothing on `*.workers.dev` may be indexed, and after it sivak.ai must be indexed
normally, without a config change. Two parts, both matching only `*.workers.dev`:

- **Static files** (served without the Worker): `public/_headers` has the absolute-URL rule
  `https://:worker.:account.workers.dev/*` → `X-Robots-Tag: noindex, nofollow`. Workers static assets
  support absolute URLs with host placeholders in `_headers`
  ([docs](https://developers.cloudflare.com/workers/static-assets/headers/)); the rule cannot match
  sivak.ai or www.sivak.ai, so no extra request goes through the Worker.
- **Worker responses** (`_headers` doesn't apply to them): `src/worker.ts` adds the same header when
  the hostname ends in `.workers.dev`, puts a robots meta tag into HTML, and answers `/robots.txt`
  (now in `run_worker_first`) with `Disallow: /`. On any other host robots.txt is the normal one.

Verify:

```sh
curl -sI https://sivak-ai.onfire4yhwh.workers.dev/o-nas | grep -i x-robots-tag        # noindex, nofollow
curl -sI https://sivak-ai.onfire4yhwh.workers.dev/og/cs.png | grep -i x-robots-tag    # noindex, nofollow
curl -s  https://sivak-ai.onfire4yhwh.workers.dev/robots.txt                          # Disallow: /
# locally, after `npm run preview`: the same with -H 'Host: sivak-ai.onfire4yhwh.workers.dev' on
# http://localhost:8787, and no X-Robots-Tag with -H 'Host: www.sivak.ai'
```

### Remaining cutover steps (not done; each needs Mirek's OK)

1. **Custom domains**: Worker `sivak-ai` → Settings → Domains & Routes → add the Custom Domains
   `sivak.ai` and `www.sivak.ai`. Cloudflare replaces the Vercel `A`/`CNAME` records with the Worker and
   issues certificates; MX and the e-mail records are untouched. Then redirect the apex to `www` to match
   the canonical URLs (Rules → Redirect Rules → filter `http.host eq "sivak.ai"`, dynamic target
   `concat("https://www.sivak.ai", http.request.uri.path)`, 301, preserve query string). Check `/`, `/en`,
   the 301 from `/ai-skoleni` and `/en/ai-training` to the home page, and that
   robots.txt and the pages carry **no** noindex on www.sivak.ai.
2. **Vercel**: remove `sivak.ai` and `www.sivak.ai` from the Vercel project's domains and disconnect its
   Git integration; delete the project once all is well.
3. **Merge**: squash-merge PR #1 (`astro-cloudflare` → `main`) so `main` gets one commit for the
   migration rather than the branch's working history.

Rollback before step 2: delete the two Custom Domains and recreate `A sivak.ai 76.76.21.21` and
`CNAME www cname.vercel-dns.com` (DNS-only).

The privacy policy (`src/pages/ochrana-osobnich-udaju.astro`) states the Google Analytics retention
without a number ("podle nastavení služby"); once the actual setting is documented and the policy is
checked, state the period and drop the page's `noindex`.

### Database changes

Never edit an applied migration: schema changes go into a new `migrations/000N_*.sql`, applied to
each database. Current: `0001_enquiries.sql`, `0002_admin_auth_failures.sql`. 0002 is a leftover of the
admin (`/admin/poptavky`), which was removed on 27 October 2026: it is applied and stays, the table
`admin_auth_failures` is no longer used by anything.

Enquiries are read in D1 (and arrive by e-mail); there is no admin page:

```sh
npx wrangler d1 execute sivak-ai --remote -c wrangler.jsonc --command "SELECT * FROM enquiries ORDER BY id DESC LIMIT 20"
```

| Database | Command |
| --- | --- |
| local copy (`.wrangler/state`) | `npm run db:migrate:local` |
| production `sivak-ai` | `npm run db:migrate:remote` (= `wrangler d1 migrations apply sivak-ai --remote -c wrangler.jsonc`) |

`-c wrangler.jsonc` makes wrangler read the source config rather than the one the last build generated.

## Notes

- `design/og/*.html` are the sources of the share images in `public/og/` (see `design/og/README.md`).
- GA4 runs on every page as on the Next.js site, but only after consent (see "Cookie consent").
