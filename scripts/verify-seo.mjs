/* global process, console, URL */
// `npm run verify:seo`: checks the built site in dist/client (run `npm run build` first): JSON-LD,
// sitemap lastmod, hreflang of the service pages, the removed pages (no file, no link, no mention),
// no "agents running" badge, the three pillars (menu, home page, headings, the enquiry's preset area), the
// founder section on /o-nas, the content rules on every built page (FORBIDDEN) and the page transitions
// (speculation rules, the view transition CSS, every view-transition-name unique within its page).
// Exits 1 when a check fails.
// `npm run verify:release` (--release): the same, plus every built page, the privacy policy included, is
// searched for stand-in text (the content checks above cover the sitemap pages only).
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { duplicateNames, viewTransitionNames } from "./view-transitions.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = `${root}dist/client`;
const SITE = "https://www.sivak.ai";
const NBSP = " ";
const RELEASE = process.argv.includes("--release");

let failures = 0;
const ok = (cond, msg) => {
  console.log(`${cond ? "PASS" : "FAIL"}  ${msg}`);
  if (!cond) failures++;
};
const html = (path) => readFileSync(`${dist}/${path === "/" ? "index" : path.slice(1)}.html`, "utf8");
const jsonLd = (h) => [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
const canonical = (h) => h.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
const visible = (h) =>
  h
    .slice(h.indexOf("<body"))
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, NBSP);

console.log("== JSON-LD");
const PAGES = {
  "/ai-reseni": "/",
  "/vyvoj-softwaru": "/",
  "/bezpecnost": "/",
  "/en/ai-solutions": "/en",
  "/en/software-development": "/en",
  "/en/security": "/en",
  "/ai-pro-vyrobni-firmy": "/",
  "/ai-pro-softwarove-firmy": "/",
  "/ai-pro-obchod-a-eshopy": "/",
  "/jak-pracujeme": "/",
  "/en/how-we-work": "/en",
  "/duvera": "/",
  "/en/trust": "/en",
  "/vysledky": "/",
  "/o-nas": "/",
  "/en/results": "/en",
  "/en/about": "/en",
};
// Czech only (src/site/pages.ts)
// The industry pages: reached from the home page's "Pro koho" section, which the main menu links to
const INDUSTRY = ["/ai-pro-vyrobni-firmy", "/ai-pro-softwarove-firmy", "/ai-pro-obchod-a-eshopy"];
const CZECH_ONLY = [...INDUSTRY];
// Removed without a replacement: the Worker answers them with a 301 to the home page (src/lib/routing.ts)
const REMOVED = ["/ai-skoleni", "/en/ai-training"];
for (const [path, home] of Object.entries(PAGES)) {
  const h = html(path);
  let blocks = [];
  try {
    blocks = jsonLd(h);
  } catch (e) {
    ok(false, `${path} JSON-LD parses (${e.message})`);
  }
  const bc = blocks.find((b) => b["@type"] === "BreadcrumbList");
  ok(bc, `${path}: ${blocks.length} blocks (${blocks.map((b) => b["@type"]).join(", ")}), has BreadcrumbList`);
  if (!bc) continue;
  const items = bc.itemListElement ?? [];
  ok(items.length >= 2 && items.every((it, i) => it["@type"] === "ListItem" && it.position === i + 1), `${path} ListItem positions ${items.map((i) => i.position).join(",")}`);
  ok(items[0]?.name === (home === "/" ? "Domů" : "Home") && items[0]?.item === canonical(html(home)), `${path} item 1 = ${items[0]?.name} ${items[0]?.item}`);
  ok(items.at(-1)?.item === canonical(h), `${path} last item = page canonical ${canonical(h)}`);
  ok(items.every((it) => it.item?.startsWith(`${SITE}/`) || it.item === SITE), `${path} breadcrumb URLs on ${SITE}`);
}

console.log("== sitemap lastmod");
const sitemap = readFileSync(`${dist}/sitemap.xml`, "utf8");
const manifest = JSON.parse(readFileSync(`${root}src/data/lastmod.json`, "utf8"));
const urls = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, u]) => ({
  loc: u.match(/<loc>(.*?)<\/loc>/)[1],
  lastmod: u.match(/<lastmod>(.*?)<\/lastmod>/)?.[1],
  alternates: [...u.matchAll(/hreflang="[^"]+" href="([^"]+)"/g)].map((m) => m[1]),
}));
for (const u of urls) {
  const path = new URL(u.loc).pathname;
  ok(u.lastmod && u.lastmod === manifest[path], `${u.lastmod ?? "(none)"}  ${u.loc} (manifest ${manifest[path] ?? "missing"})`);
}
ok(urls.length === Object.keys(manifest).length, `sitemap has ${urls.length} URLs, manifest ${Object.keys(manifest).length}`);

console.log("== removed pages");
const headAlternates = (h) =>
  Object.fromEntries([...h.slice(0, h.indexOf("</head>")).matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]));
// The language switch (header and footer) on each page points at the other one
const switches = (h) => [...h.matchAll(/<a [^>]*data-lang-switch="[^"]+"[^>]*>/g)].map((m) => m[0].match(/href="([^"]+)"/)?.[1]);
const meta = (h, attr, name) => h.match(new RegExp(`<meta ${attr}="${name}" content="([^"]+)"`))?.[1];
const builtHtml = readdirSync(dist, { recursive: true }).filter((file) => file.endsWith(".html")).map((file) => file.replaceAll("\\", "/"));

console.log("== home page URL");
// One address for the Czech home page everywhere: canonical, hreflang, og:url, JSON-LD, breadcrumbs and the sitemap
{
  const h = html("/");
  const en = html("/en");
  const alternates = (page) => [...page.slice(0, page.indexOf("</head>")).matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]);
  ok(canonical(h) === `${SITE}/` && meta(h, "property", "og:url") === `${SITE}/`, `/: canonical and og:url are ${SITE}/ (${canonical(h)}, ${meta(h, "property", "og:url")})`);
  ok(JSON.stringify(alternates(h)) === JSON.stringify([["cs", `${SITE}/`], ["en", `${SITE}/en`], ["x-default", `${SITE}/`]]) && JSON.stringify(alternates(en)) === JSON.stringify(alternates(h)), "/ and /en: hreflang cs and x-default point at the home page with its slash");
  ok(canonical(en) === `${SITE}/en`, `/en: canonical ${canonical(en)}`);
  const everyBuilt = builtHtml.map((file) => readFileSync(`${dist}/${file}`, "utf8"));
  ok(everyBuilt.every((page) => !/"https:\/\/www\.sivak\.ai"(?!\/)|href="https:\/\/www\.sivak\.ai"|content="https:\/\/www\.sivak\.ai"/.test(page)), `no page names ${SITE} without the slash (canonical, hreflang, og:url, JSON-LD)`);
}

for (const path of REMOVED) {
  const stem = path.slice(1);
  ok(!builtHtml.some((file) => file === `${stem}.html` || file.startsWith(`${stem}/`)), `${path}: no page is built (the Worker redirects it)`);
  ok(!sitemap.includes(`${SITE}${path}`), `${path} is not in the sitemap`);
}
// No link to them and no mention of the offer in any built page: HTML, meta tags and JSON-LD included
const REMOVED_RE = /školen|skolen|školic|\btrainings?\b|"Course"/i;
for (const file of builtHtml) {
  const raw = readFileSync(`${dist}/${file}`, "utf8");
  // No exception anywhere, the privacy policy in both languages included (its sentence on the former form is gone)
  ok(!REMOVED_RE.test(raw) && REMOVED.every((path) => !raw.includes(`"${path}`)), `${file}: no link to a removed page, no mention of it`);
}
ok(!existsSync(`${dist}/og/ai-skoleni.png`) && !existsSync(`${dist}/og/en-ai-training.png`), "the removed pages' share images are gone");

console.log("== no price, no agents badge");
const PRICE_RE = /35[\s\u00a0]?000|Kč/;
for (const path of ["/", "/en"]) {
  const raw = html(path);
  ok(!PRICE_RE.test(raw), `${path} has no price (HTML incl. JSON-LD and meta)`);
  ok(!/agentů v provozu|agents running|console-live/.test(raw), `${path} has no "agents running" badge`);
}

console.log("== content rules");
const all = ["/", "/en", ...Object.keys(PAGES)].map((p) => [p, visible(html(p))]);
ok(all.every(([, t]) => !/dotac|subsid/i.test(t)), "no dotace/subsidies");
ok(all.every(([, t]) => !/pilotní agent/i.test(t)), 'no "pilotní agent"');
ok(/Mirek Sivák/.test(visible(html("/"))) && /Mirek Sivák/.test(visible(html("/en"))) && all.every(([, t]) => !/Mirek Sivak\b|Miroslav|Miroslava/.test(t)), 'name is "Mirek Sivák"');

console.log("== service pages");
const SERVICE_TWINS = [["/ai-reseni", "/en/ai-solutions"], ["/vyvoj-softwaru", "/en/software-development"], ["/bezpecnost", "/en/security"]];
// A content page in both languages (src/site/pages.ts, pages-en.ts): the same checks, without Service data
// Content twins without an FAQ section, so without FAQPage data
const NO_FAQ = ["/vysledky", "/en/results", "/o-nas", "/en/about"];
const CONTENT_TWINS = [["/jak-pracujeme", "/en/how-we-work"], ["/duvera", "/en/trust"], ["/vysledky", "/en/results"], ["/o-nas", "/en/about"]];
for (const [cz, eng] of [...SERVICE_TWINS, ...CONTENT_TWINS]) {
  const isService = SERVICE_TWINS.some((pair) => pair[0] === cz);
  const alternates = { cs: `${SITE}${cz}`, en: `${SITE}${eng}`, "x-default": `${SITE}${cz}` };
  for (const [path, twin, lang] of [[cz, eng, "cs"], [eng, cz, "en"]]) {
    const h = html(path);
    ok(canonical(h) === `${SITE}${path}`, `${path} canonical`);
    ok(JSON.stringify(headAlternates(h)) === JSON.stringify(alternates), `${path} hreflang`);
    ok(switches(h).length >= 2 && switches(h).every((href) => href === twin), `${path} language switch`);
    ok((!isService || jsonLd(h).some((b) => b["@type"] === "Service")) && (NO_FAQ.includes(path) || jsonLd(h).some((b) => b["@type"] === "FAQPage" && b.mainEntity.length >= 3)), `${path} ${isService ? "Service and " : ""}FAQ data`);
    // How we work is in the main menu; how we protect your data in the footer
    const inMenu = /how-we-work|jak-pracujeme|o-nas|en\/about/.test(path);
    if (!isService) ok((inMenu ? new RegExp(`href="${path}"[^>]*aria-current="page"`).test(h) : h.slice(h.indexOf('class="foot"')).includes(`href="${path}"`)) && new RegExp(`<html lang="${lang}"`).test(h), `${path} is ${inMenu ? "marked in the main menu" : "in the footer"}, lang ${lang}`);
    ok(meta(h, "property", "og:image") === `${SITE}/og/${lang}.png?v=5` && meta(h, "name", "twitter:image") === `${SITE}/og/${lang}.png?v=5`, `${path} share image`);
    ok(h.includes("mailto:"), `${path} has the contact`);
  }
}

console.log("== Czech-only pages");
for (const path of CZECH_ONLY) {
  const h = html(path);
  ok(canonical(h) === `${SITE}${path}`, `${path} canonical`);
  ok(Object.keys(headAlternates(h)).length === 0, `${path} has no hreflang (Czech only)`);
  ok(switches(h).length >= 2 && switches(h).every((href) => href === "/en"), `${path} language switch → /en`);
  ok([...h.matchAll(/<a [^>]*data-lang-switch="[^"]+"[^>]*>/g)].every((m) => m[0].includes("data-lang-home")), `${path} language switch drops the #section`);
  const loc = urls.find((u) => u.loc === `${SITE}${path}`);
  ok(loc && loc.alternates.length === 0, `sitemap has ${path}, no alternates`);
  ok(/<html lang="cs"/.test(h) && meta(h, "property", "og:image") === `${SITE}/og/cs.png?v=5`, `${path} lang cs, share image`);
  ok(h.includes("mailto:"), `${path} has the contact`);
  if (INDUSTRY.includes(path)) {
    ok(/href="\/ai-reseni"[^>]*aria-current="true"/.test(h), `${path}: "AI řešení" is marked in the main menu`);
    ok(/<button[^>]*data-enquiry-place="header"[^>]*data-enquiry-area="ai"/.test(h), `${path}: the header's button presets AI`);
    ok(INDUSTRY.every((other) => other === path || h.includes(`href="${other}"`)) && h.includes('href="/jak-pracujeme"') && h.includes('href="/vysledky"'), `${path} links to the other industry pages, /jak-pracujeme and /vysledky`);
    ok(!/\d[\d\s\u00a0.,]*(?:mil\.|mld\.)|\bobrat/i.test(visible(h)), `${path} states no turnover`);
  } else if (path === "/o-nas") ok(new RegExp(`href="${path}"[^>]*aria-current="page"`).test(h), `${path} is marked in the main menu`);
  else ok(new RegExp(`href="${path}"`).test(h.slice(h.indexOf('class="foot"'))), `${path} is in the footer`);
}
// The links themselves: the header's script, inlined in the page, names the attribute in a selector
ok(["/", "/bezpecnost", "/en"].every((p) => [...html(p).matchAll(/<a [^>]*data-lang-switch="[^"]+"[^>]*>/g)].every((m) => !m[0].includes("data-lang-home"))), "twin pages: the language switch keeps the #section");
const enHome = html("/en");
const home = html("/");
ok([...CZECH_ONLY, "/jak-pracujeme", "/duvera"].every((p) => home.includes(`href="${p}"`)), "home links to every Czech-only page, /jak-pracujeme and /duvera");
ok(enHome.includes('href="/en/how-we-work"') && enHome.includes('href="/en/trust"') && CZECH_ONLY.every((p) => !enHome.includes(`href="${p}"`)), "English home links to /en/how-we-work and /en/trust and to no Czech-only page");
const aiPage = html("/ai-reseni");
const industries = aiPage.slice(aiPage.indexOf('id="pro-koho"'), aiPage.indexOf("</section>", aiPage.indexOf('id="pro-koho"')));
ok(aiPage.includes('id="pro-koho"') && INDUSTRY.every((p) => industries.includes(`href="${p}"`)), '/ai-reseni: the "AI podle oboru" section links to the three industry pages');
ok(!/výrobní/i.test(visible(home.slice(home.indexOf('class="hero"'), home.indexOf("</section>", home.indexOf('class="hero"'))))), "home hero: not for manufacturing companies only");

console.log("== three pillars");
const copy = await loadCopy();
const section = (h, id) => h.slice(h.indexOf(`id="${id}"`), h.indexOf("</section>", h.indexOf(`id="${id}"`)));
const h1 = (h) => [...h.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => visible(`<body>${m[1]}`).replace(/&#39;/g, "'").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim());
const NB = /\u00a0/g;
for (const [site, homePath] of [[copy.cs, "/"], [copy.en, "/en"]]) {
  const h = html(homePath);
  // The main menu: the three pillars first, in order
  const nav = h.slice(h.indexOf('class="top-links"'), h.indexOf("</ul>", h.indexOf('class="top-links"')));
  const navHrefs = [...nav.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  ok(JSON.stringify(navHrefs.slice(0, 3)) === JSON.stringify(site.services.map((service) => service.path)), `${homePath}: the main menu starts with the three pillars (${navHrefs.slice(0, 3).join(", ")})`);
  // One H1: the approved slogan, word for word
  const heading = h1(h);
  const SLOGAN = homePath === "/" ? "AI, software a kyberbezpečnost. Pod jednou střechou." : "AI, software and cybersecurity. Under one roof.";
  ok(heading.length === 1 && heading[0].replace(NB, " ") === SLOGAN, `${homePath}: H1 "${heading[0]}"`);
  // Right under the hero, the three entries link to the three pillar pages
  const entries = section(h, site.home.paths.id);
  ok(h.indexOf(`id="${site.home.paths.id}"`) < h.indexOf(`id="${site.home.why.id}"`) && site.services.every((service) => entries.includes(`href="${service.path}"`)), `${homePath}: the three entries under the hero link to the pillar pages`);
  // No sample sheets on the home page (each pillar page has its own, labelled as an illustration)
  ok(!h.includes('<figure class="sheet">'), `${homePath}: no sample sheets on the home page`);
  // The hero's and the header's buttons open the dialog with "not sure yet"
  ok(/<button[^>]*data-enquiry-place="hero"[^>]*data-enquiry-area="unsure"/.test(h) && /<button[^>]*data-enquiry-place="header"[^>]*data-enquiry-area="unsure"/.test(h), `${homePath}: the hero's and the header's buttons preset "not sure yet"`);
  for (const service of site.services) {
    const page = html(service.path);
    const title = h1(page);
    ok(title.length === 1 && title[0].replace(NB, " ") === service.title.replace(NB, " "), `${service.path}: H1 "${title[0]}"`);
    // Every call to action on the page presets this pillar: hero, header, contact
    const buttons = [...page.matchAll(/<button[^>]*data-enquiry-open[^>]*>/g)].map((m) => m[0]);
    ok(buttons.length >= 3 && buttons.every((button) => button.includes(`data-enquiry-area="${service.key}"`)), `${service.path}: all ${buttons.length} calls to action preset "${service.key}"`);
    ok(new RegExp(`href="${service.path}"[^>]*aria-current="page"`).test(page), `${service.path} is marked in the main menu`);
  }
  // The dialog's area field with the four choices, wherever the form is built (without a Turnstile site key the
  // dialog shows the e-mail address instead of the form)
  const form = h.includes("data-enquiry-form");
  const options = [...(h.match(/<select id="enq-area" name="area"[\s\S]*?<\/select>/)?.[0] ?? "").matchAll(/<option value="([^"]+)"/g)].map((m) => m[1]);
  // A release build must have the form (a Turnstile site key); a local build may show the e-mail fallback
  // …and a real site key: Cloudflare's public test keys (1x…AA, 2x…AB, 3x…FF and the like) pass a local build but
  // the production API refuses their tokens (src/lib/server/enquiry.ts)
  if (RELEASE && homePath === "/") {
    const keys = [...new Set(builtHtml.flatMap((file) => [...readFileSync(`${dist}/${file}`, "utf8").matchAll(/data-turnstile-sitekey="([^"]*)"/g)].map((m) => m[1])))];
    ok(keys.length > 0 && keys.every((key) => !/^[123]x0{20}[A-Z]{2}$/.test(key)), `release: the Turnstile site key is not a public test key (${keys.join(", ") || "none"})`);
  }
  if (RELEASE && homePath === "/") ok(builtHtml.filter((file) => !["404.html", "ochrana-osobnich-udaju.html", "en/privacy.html"].includes(file)).every((file) => readFileSync(`${dist}/${file}`, "utf8").includes("data-enquiry-form")), "release: every page's dialog has the form (PUBLIC_TURNSTILE_SITE_KEY set)");
  ok((!RELEASE || form) && (!form || JSON.stringify(options) === '["ai","software","security","unsure"]'), `${homePath}: the dialog's area field (${form ? options.join(", ") : "form not built: no Turnstile site key"})`);
}

console.log("== the founder on /o-nas and /en/about");
{
  const about = html("/o-nas");
  ok(meta(about, "name", "description")?.includes("Mirek Sivák"), `/o-nas: the meta description names "Mirek Sivák" (${meta(about, "name", "description")})`);
  const founder = section(about, "zakladatel");
  ok(/<source type="image\/webp" srcset="\/about\/mirek-sivak\.webp"/.test(founder) && /<img src="\/about\/mirek-sivak\.jpg" width="800" height="1000" alt="Mirek Sivák, zakladatel sivak\.ai"/.test(founder), "/o-nas: the founder's photo (WebP, JPG fallback, 800 × 1000, alt)");
  ok(/href="https:\/\/www\.linkedin\.com\/in\/mireksivak\/" target="_blank" rel="noopener noreferrer"/.test(founder), "/o-nas: the link to his LinkedIn profile, in a new tab");
  ok(/Jmenuji se Mirek Sivák/.test(visible(`<body>${founder}`)) && /Kdo za tím stojí/.test(founder), "/o-nas: the section's heading and text");
  const person = jsonLd(about).find((b) => b["@type"] === "Person");
  ok(person?.name === "Mirek Sivák" && person.jobTitle === "Founder" && person.sameAs?.[0] === "https://www.linkedin.com/in/mireksivak/" && person.image === `${SITE}/about/mirek-sivak.jpg` && person.worksFor?.["@id"] === `${SITE}/#organization`, "/o-nas: the Person JSON-LD node (Founder, LinkedIn, photo, works for the organisation)");
  const aboutEn = html("/en/about");
  ok(meta(aboutEn, "name", "description")?.includes("Mirek Sivák"), `/en/about: the meta description names "Mirek Sivák"`);
  const founderEn = section(aboutEn, "founder");
  ok(/<source type="image\/webp" srcset="\/about\/mirek-sivak\.webp"/.test(founderEn) && /<img src="\/about\/mirek-sivak\.jpg" width="800" height="1000" alt="Mirek Sivák, founder of sivak\.ai"/.test(founderEn), "/en/about: the founder's photo (WebP, JPG fallback, 800 × 1000, alt)");
  ok(/href="https:\/\/www\.linkedin\.com\/in\/mireksivak\/" target="_blank" rel="noopener noreferrer"/.test(founderEn) && /I&#39;m Mirek Sivák|I'm Mirek Sivák/.test(founderEn) && /Who is behind it/.test(founderEn), "/en/about: heading, text and LinkedIn link");
  const personEn = jsonLd(aboutEn).find((b) => b["@type"] === "Person");
  ok(personEn?.["@id"] === person?.["@id"] && personEn.jobTitle === "Founder" && personEn.url === `${SITE}/en/about`, "/en/about: the same Person node as /o-nas");
  ok(h1(aboutEn)[0] === "Companies don't need another system. They need less work." && h1(html("/en/results"))[0] === "We measure the result against the baseline", "/en/about and /en/results: H1");
}

console.log("== the privacy policy in both languages");
{
  for (const [path, file, lang] of [["/ochrana-osobnich-udaju", "ochrana-osobnich-udaju", "cs"], ["/en/privacy", "en/privacy", "en"]]) {
    const h = readFileSync(`${dist}/${file}.html`, "utf8");
    ok(canonical(h) === `${SITE}${path}` && /<meta name="robots" content="noindex"/.test(h) && new RegExp(`<html lang="${lang}"`).test(h), `${path}: canonical, noindex, lang ${lang}`);
    ok(JSON.stringify(headAlternates(h)) === JSON.stringify({ cs: `${SITE}/ochrana-osobnich-udaju`, en: `${SITE}/en/privacy`, "x-default": `${SITE}/ochrana-osobnich-udaju` }), `${path}: hreflang cs/en/x-default`);
    ok(!sitemap.includes(`${SITE}${path}<`), `${path}: not in the sitemap (a draft, noindex)`);
  }
  // Every page links the privacy policy of its own language
  ok(html("/en").includes('href="/en/privacy"') && html("/en/about").includes('href="/en/privacy"') && html("/").includes('href="/ochrana-osobnich-udaju"'), "the footer links the privacy policy in the page's language");
  ok(builtHtml.every((file) => !/in Czech\)/.test(readFileSync(`${dist}/${file}`, "utf8"))), 'no "(in Czech)" link labels left');
}

// No prices and no amounts of money on the site
ok([...new Set(["/", "/en", ...Object.keys(PAGES)])].every((p) => !/\d[\d\s\u00a0.,]*(?:Kč|CZK|EUR)/.test(visible(html(p)))), "no price on any page");
ok([...new Set(["/", "/en", ...Object.keys(PAGES)])].every((p) => !/doplnit|TODO|\[[^\]]*\]/i.test(visible(html(p)))), "no placeholder text on any page");
if (RELEASE) {
  const unfinished = builtHtml.filter((file) => ((text) => /doplnit|TODO|\[[^\]]*\]/i.test(text) || /UKÁZKA/.test(text))(visible(readFileSync(`${dist}/${file}`, "utf8"))));
  ok(unfinished.length === 0, `no stand-in text or preview tag on any built page (${unfinished.join(", ") || "none"})`);
}
const everyPage = [...new Set(["/", "/en", ...Object.keys(PAGES)])].map((p) => html(p));
// One phone number on the site: Matouš Čep's, on his contact card (Mirek's request, December 2026); Mirek's card has none
const MATOUS_PHONE_LINK = '<a href="tel:+420731504378"><span class="sr-only">';
const MATOUS_PHONE_TEXT = "</span>+420 731 504 378</a>";
const cards = (h) => [...h.matchAll(/<li><h3 class="h3">([^<]+)<\/h3>[\s\S]*?<\/ul><\/li>/g)];
const withoutMatousPhone = (h) =>
  cards(h).reduce((page, [card, name]) => (name === "Matouš Čep" ? page.replace(card, card.replace(/<a href="tel:\+420731504378">[\s\S]*?<\/a>/, "")) : page), h);
ok(everyPage.every((h) => !/dotac|subsid|Miroslav/i.test(h)), "no dotace or Miroslav in any page's HTML");
ok(everyPage.every((h) => !/\+420|tel:/i.test(withoutMatousPhone(h))), "no phone number in any page's HTML but Matouš Čep's on his card");
const pagesWithCards = everyPage.filter((h) => cards(h).length > 0);
ok(
  pagesWithCards.length > 0 &&
    pagesWithCards.every((h) =>
      cards(h).every(([card, name]) => (name === "Matouš Čep" ? card.includes(MATOUS_PHONE_LINK) && card.includes(MATOUS_PHONE_TEXT) : !card.includes("tel:"))),
    ),
  `Matouš Čep's card links +420 731 504 378 on all ${pagesWithCards.length} pages with the contact cards, the other card no phone`,
);

console.log("== forbidden on every built page");
// What the public website must never say (tests/public-copy.test.mjs checks the same in the copy). Every
// built page, the privacy policy and the 404 page included, in its HTML: text, meta tags and JSON-LD.
const FORBIDDEN = [
  [/Founder\s*&(?:amp;)?\s*CEO|\bCEO\b/u, "Founder & CEO"],
  [/placeholder|\bTODO\b|\[doplnit|lorem ipsum|OVĚŘIT|DOPLNIT/u, "stand-in text"],
  [/dotac|subsid/iu, "subsidies"],
  [/garantovan|guaranteed|reakční dob|response times?\b|(?<!\p{L})SLA(?!\p{L})/iu, "guaranteed response times, SLAs"],
  [/certifik|certific|ISO\s*27001/iu, "certificates"],
  [/Matouš|(?<!\p{L})Čep(?!\p{L})|zf-factory/u, "people named outside the contact cards, zf-factory"],
  [/náš bezpečnostní tým|our security team|v jednom týmu|in one team/iu, "the team's size or make-up"],
  [/20\s*(?:až|–|-|to)\s*500/u, "the 20–500 headcount range"],
  [/středně velk|středních firem|mid-sized|medium-sized|vaší velikosti|your size/iu, "the size of the companies we work for"],
  [/\d[\d\s\u00a0.,]*(?:Kč|CZK|EUR)\b|€\s*\d/u, "prices"],
  // Price terms without an amount: free, fixed price, deductions, fees (the client gets them in the proposal)
  [/zdarma|bezplatn|pevn\p{L}* cen|(?<!\p{L})cen(?:a|u|ou)(?!\p{L})|odečt|odečí|odpoč|poplat|(?<!\p{L})placen|\bfree\b|fixed[- ]price|\bfees?\b|deduct|\bpricing\b|\bprice (?:of|you)\b/iu, "price terms"],
  // Invented figures (December 2026): no delivery ranges in weeks, no counts of orders, hours or minutes, no "6 of 6";
  // 30 minutes only as the length of the introductory call (it was 45 until December 2026, now 30 everywhere)
  [/\d+\s*[–-]\s*\d+\s*(?:týdn|weeks?)|\b\d+\s+(?:objednáv\p{L}*|orders?|hodin\p{L}*|hours?|min(?:ut\p{L}*)?)(?!\p{L})|\b\d+ z \d+\b|\b\d+ of \d+\b|\b\d+\s+(?:kritéri|criteria)/iu, "invented figures"],
  [/(?<!\d)30\s?-?\s?minut\p{L}*(?!\p{L})(?!\s+(?:úvodn|introductory))/iu, "30 minutes other than the introductory call"],
  [/(?<!\d)45\s?-?\s?minut\p{L}*/iu, "45 minutes (the introductory call takes 30)"],
  // Training is not offered: no mention anywhere, the privacy policy included
  [/školen|skolen|školic|\btrainings?\b/iu, "training"],
  // Case studies: the site shows illustrative scenarios
  [/případov\p{L}* studi|case stud/iu, "case studies"],
  // Promises the work cannot guarantee: no disruption, "we stand behind", "before an attacker does"
  [/nenaruš|bez narušení|no disruption|without disrupting|doesn't disrupt|ručíme|stand behind|dřív než (?:skutečný )?útočník|before (?:a real )?attacker does|nikdo nezneuž|no one can (?:misuse|exploit)|nikdy neopust|neopustí (?:firmu|síť|vaši)|firmu neopustí|never leaves?|hledáme dřív, než je najde/iu, "absolute promises"],
];
// The contact cards (ContactBlock.astro) and the organisation's contactPoint may name the account manager, exactly so
const CONTACT_NAMES = ["Matouš Čep"];
const exemptContacts = (h) =>
  h
    .replace(/<ul class="people">[\s\S]*?<\/section>/g, (block) => CONTACT_NAMES.reduce((text, name) => text.replaceAll(`<h3 class="h3">${name}</h3>`, ""), block))
    .replace(/"contactPoint":\{[^}]*\}/g, (node) => CONTACT_NAMES.reduce((text, name) => text.replaceAll(`"name":"${name}"`, ""), node));
// Mirek's former projects and his years of experience: the founder section of /o-nas (#zakladatel) only
const FOUNDER_ONLY = /Zapfloor|Phrase|Manboxeo|dvacet let|\b20 let|twenty years|\b20 years|pět let|\b5 let|five years|\b5 years/iu;
// The company speaks as "we"; the first person singular only in the founder section (tests/public-copy.test.mjs → singular)
const SINGULAR_CS = /(?<!\p{L})(?:prodávám|(?:ne)?začínám|(?:ne)?dělám|vedu|navrhuj[iu]|provozuj[iu]|pracuj[iu]|vyvíjím|spočítám|řeknu|přijdu|(?:ne)?věřím|(?:ne)?předám|(?:po)?stavím|nabízím|pomůžu|pomohu|(?:ne)?jsem|abych|jmenuji|můžu|mohu|chci|budu)(?!\p{L})/iu;
const SINGULAR_EN = /\bI(?:'m|&#39;m|'ve|&#39;ve|'ll|'d| am| sell| start| don't| don&#39;t| won't| won&#39;t| work| tell| would| will| build| built| lead| have| founded| design| run| offer)\b/u;
/** The first singular form in the text, or null */
const singular = (text) => text.match(SINGULAR_CS)?.[0] ?? text.match(SINGULAR_EN)?.[0] ?? null;
const founderSection = /<section[^>]*id="zakladatel"[\s\S]*?<\/section>/;
const founderSectionEn = /<section[^>]*id="founder"[\s\S]*?<\/section>/;
for (const file of builtHtml) {
  const raw = readFileSync(`${dist}/${file}`, "utf8");
  // The page's text without the scripts that do not render (the inline JSON-LD stays: it is published)
  const text = raw.replace(/<script(?![^>]*application\/ld\+json)\b[^>]*>[\s\S]*?<\/script>/g, "").replace(/<style\b[^>]*>[\s\S]*?<\/style>/g, "");
  // Everything is checked; only the exact contact name in its card and contactPoint is let through
  const checked = exemptContacts(text);
  // The privacy policy states real periods and limits (24 hours, submissions per 10 minutes): not invented figures
  const rules = ["ochrana-osobnich-udaju.html", "en/privacy.html"].includes(file) ? FORBIDDEN.filter(([, why]) => why !== "invented figures") : FORBIDDEN;
  const hits = rules.filter(([rule]) => rule.test(checked)).map(([, why]) => why);
  // Former projects and years: the whole published page, only #zakladatel on /o-nas left out
  const rest = file === "o-nas.html" ? text.replace(founderSection, "") : file === "en/about.html" ? text.replace(founderSectionEn, "") : text;
  // Names in the head (title, description, og/twitter) are spelled "Mirek Sivák", never declined
  const head = raw.slice(0, raw.indexOf("</head>"));
  if ([...head.matchAll(/Mir\p{L}+ Siv\p{L}+/gu)].some((m) => m[0] !== "Mirek Sivák")) hits.push('a name in the head other than exactly "Mirek Sivák"');
  if (FOUNDER_ONLY.test(rest)) hits.push("Zapfloor / Phrase / Manboxeo / years outside the founder section of /o-nas and /en/about");
  if (singular(rest)) hits.push(`the first person singular outside the founder section ("${singular(rest)}")`);
  ok(hits.length === 0, `${file}: nothing forbidden${hits.length ? ` (${hits.join("; ")})` : ""}`);
}
ok(FOUNDER_ONLY.test(html("/o-nas").match(founderSection)?.[0] ?? "") && FOUNDER_ONLY.test(html("/en/about").match(founderSectionEn)?.[0] ?? ""), "/o-nas and /en/about: the founder section keeps the names Mirek asked for");
// The vCards next to the pages: no title the company cannot back up
for (const file of readdirSync(dist).filter((name) => name.endsWith(".vcf"))) {
  ok(!/Founder\s*&\s*CEO|\bCEO\b/.test(readFileSync(`${dist}/${file}`, "utf8")), `${file}: no "Founder & CEO"`);
}

console.log("== page transitions and speculation rules");
{
  const out = await build({ entryPoints: [`${root}src/lib/navigation.ts`], bundle: true, write: false, format: "esm", platform: "neutral" });
  const { SPECULATION_RULES } = await import(`data:text/javascript,${encodeURIComponent(out.outputFiles[0].text)}`);
  const CSS = ["@view-transition{navigation:auto}", ".top{view-transition-name:site-header}", ".top.is-open{view-transition-name:none}", "animation-duration:.25s"];
  const copy = await loadCopy();
  let names = 0;
  const duplicates = [];
  for (const file of builtHtml) {
    const raw = readFileSync(`${dist}/${file}`, "utf8");
    const rules = [...raw.matchAll(/<script type="speculationrules">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
    ok(rules.length === 1 && rules[0] === JSON.stringify(SPECULATION_RULES), `${file}: one speculationrules script, the rules of src/lib/navigation.ts`);
    const guard = raw.match(/@media \(prefers-reduced-motion:no-preference\)\{([\s\S]*?\})\}/)?.[1] ?? "";
    ok(CSS.every((rule) => guard.includes(rule)) && (raw.match(/@view-transition/g) ?? []).length === 1, `${file}: the inlined CSS opts in to view transitions inside the reduced-motion guard only`);
    const found = viewTransitionNames(raw);
    names += found.length;
    const dup = duplicateNames(raw);
    if (dup.length) duplicates.push(`${file}: ${dup.join(", ")}`);
    ok(dup.length === 0, `${file}: ${found.length} view-transition-names, all unique (${found.map((f) => f.name).join(", ")})`);
  }
  ok(duplicates.length === 0, `view-transition-name: ${builtHtml.length} pages, ${names} names, ${duplicates.length} duplicates${duplicates.length ? ` (${duplicates.join("; ")})` : ""}`);
  // The pillar morph: a home row and the "other services" rows carry the name of the pillar they link to, and a
  // service page's <h1> the name of its own pillar (from the service key, never the visible text)
  const row = (h, name) => h.match(new RegExp(`<h3 class="index-name" data-vt-name="${name}"><a href="([^"]+)"`))?.[1];
  for (const lang of ["cs", "en"]) {
    const services = copy[lang].services;
    const home = html(lang === "cs" ? "/" : "/en");
    ok(services.every((s) => row(home, `pillar-${s.key}`) === s.path), `${lang} home: the three rows are pillar-${services.map((s) => s.key).join(" / pillar-")}, each linking to its page`);
    for (const service of services) {
      const page = html(service.path);
      const h1 = page.match(/<h1 [^>]*id="hero-title"[^>]*>/)?.[0] ?? "";
      const others = services.filter((s) => s.key !== service.key);
      ok(h1.includes(`data-vt-name="pillar-${service.key}"`) && others.every((s) => row(page, `pillar-${s.key}`) === s.path), `${service.path}: <h1> pillar-${service.key}, other services ${others.map((s) => `pillar-${s.key} → ${s.path}`).join(", ")}`);
    }
  }
}

console.log(failures ? `\n${failures} FAILED` : "\nALL CHECKS PASSED");
process.exit(failures ? 1 : 0);

/** The copy of both languages (src/site/{cs,en}.ts), bundled like scripts/gen-lastmod.mjs bundles the pages. */
async function loadCopy() {
  const load = async (entry) => {
    const out = await build({ entryPoints: [`${root}${entry}`], bundle: true, write: false, format: "esm", platform: "neutral", alias: { "@": `${root}src` } });
    return import(`data:text/javascript,${encodeURIComponent(out.outputFiles[0].text)}`);
  };
  const { getSite } = await load("src/site/index.ts");
  // getSite applies the Czech no-break spaces, as the pages show them
  return { cs: getSite("cs"), en: getSite("en") };
}
