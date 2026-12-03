/* global Request, URL, URLPattern */
// Run with `npm test`. The 2026 redesign: the home page and the three service pages (src/site/{cs,en}.ts),
// their twins, the redirects from the service pages of the earlier site, and the content rules.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { build } from "esbuild";

const root = fileURLToPath(new URL("..", import.meta.url));
const bundle = async (entry) => {
  const out = await build({ entryPoints: [`${root}${entry}`], bundle: true, write: false, format: "esm", platform: "neutral", alias: { "@": `${root}src` } });
  return import(`data:text/javascript,${encodeURIComponent(out.outputFiles[0].text)}`);
};
const { TWIN_PAGES, SITEMAP_PAGES, MOVED_PAGES, CZECH_ONLY_PAGES, NOINDEX_PAGES, pageIn } = await bundle("src/i18n/pages.ts");
const { pages } = await bundle("src/site/pages.ts");
const { pagesEn } = await bundle("src/site/pages-en.ts");
const { canonicalRedirect } = await bundle("src/lib/routing.ts");
const { cs } = await bundle("src/site/cs.ts");
const { en } = await bundle("src/site/en.ts");
const read = (path) => readFileSync(`${root}${path}`, "utf8");

test("the three services are twins and in the sitemap, the home page first", () => {
  assert.equal(SITEMAP_PAGES[0], "/");
  assert.deepEqual(cs.services.map((s) => s.key), ["ai", "software", "security"]);
  assert.deepEqual(en.services.map((s) => s.key), ["ai", "software", "security"]);
  cs.services.forEach((service, i) => {
    const twin = en.services[i];
    assert.ok(TWIN_PAGES.some((pair) => pair.cs === service.path && pair.en === twin.path), service.path);
    assert.equal(pageIn(service.path, "en"), twin.path);
    assert.equal(pageIn(twin.path, "cs"), service.path);
    assert.ok(read(`src/pages${service.path}.astro`).includes(`service="${service.key}"`));
    assert.ok(read(`src/pages${twin.path}.astro`).includes(`service="${twin.key}"`));
  });
});

test("service pages of the earlier site redirect to their replacements", () => {
  const list = read("wrangler.jsonc").match(/"run_worker_first":\s*\[([^\]]*)\]/)[1];
  for (const [from, to] of Object.entries(MOVED_PAGES)) {
    assert.ok(SITEMAP_PAGES.includes(to), `${to} is a page`);
    assert.ok(!SITEMAP_PAGES.includes(from), `${from} is gone from the sitemap`);
    assert.ok(list.includes(`"${from}"`), `the Worker runs first on ${from}`);
    const res = canonicalRedirect(new Request(`https://www.sivak.ai${from}`));
    assert.equal(res?.status, 308);
    assert.equal(res.headers.get("location"), to);
  }
  // One hop, with the trailing slash and the language parameter handled on the way
  const res = canonicalRedirect(new Request("https://www.sivak.ai/ai-bezpecnost/?lang=en"));
  assert.equal(res.headers.get("location"), "/en/security");
  assert.equal(canonicalRedirect(new Request("https://www.sivak.ai/bezpecnost")), null);
});

const RULES = /Zapfloor|certif|dotac|subsid|\bgrants?\b|české firmy|Czech companies|Miroslav|\+420/iu;
// Every amount of money in the copy, e.g. "80 000 Kč": none is allowed, a company's turnover included
const pricesIn = (copy) => [...new Set([...copy.matchAll(/\b\d[\d\s.,]*\s*(?:Kč|CZK|EUR|USD)|[€$]\s*\d+/giu)].map((m) => m[0].replace(/\s+/g, " ")))];

for (const [lang, site] of [["cs", cs], ["en", en]]) {
  test(`${lang}: copy follows the content rules`, () => {
    const copy = JSON.stringify(site);
    // No client names, certificates or subsidies
    assert.doesNotMatch(copy, RULES);
    // No prices anywhere on the site
    assert.deepEqual(pricesIn(copy), []);
    assert.doesNotMatch(copy, /střední a velké|medium and large/iu);
    // AI training is not offered: no mention of it and no link to its removed pages
    assert.doesNotMatch(copy, /školen|skolen|školic|\btrainings?\b/iu);
    for (const page of [site.home, ...site.services]) {
      assert.ok(page.metadata.title.length <= 60, `${page.metadata.title} (${page.metadata.title.length})`);
      const length = page.metadata.description.length;
      assert.ok(length >= 120 && length <= 160, `${page.metadata.description} (${length})`);
    }
    for (const service of site.services) assert.ok(service.questions.length >= 3 && service.offers.items.length >= 4, service.path);
  });
}

test("the home page share images are 1200 × 630 PNGs", () => {
  for (const lang of ["cs", "en"]) {
    const png = readFileSync(`${root}public/og/${lang}.png`);
    assert.equal(png.subarray(1, 4).toString(), "PNG");
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
  }
  assert.match(read("src/components/site/Shell.astro"), /\/og\/\$\{lang\}\.png\?v=5/);
  // The images are screenshots of design/og (see its README): they carry the approved slogan
  assert.match(read("design/og/og-cs.html"), /<h1>AI, software a kyberbezpečnost\.<br>Pod jednou střechou\.<\/h1>/u);
  assert.match(read("design/og/og-en.html"), /<h1>AI, software and cybersecurity\.<br>Under one roof\.<\/h1>/u);
});

test("the content pages: routes, sitemap, navigation and content rules", () => {
  const list = Object.entries(pages);
  // Czech only, except the ones with an English twin under the same key (src/site/pages-en.ts)
  const twinned = Object.keys(pagesEn).map((key) => pages[key].path);
  assert.deepEqual(list.map(([, page]) => page.path).sort(), [...CZECH_ONLY_PAGES, ...twinned].sort());
  const menu = [...cs.menu.main, ...cs.menu.footerServices, ...cs.menu.footerCompany].map((link) => link.href);
  const ai = cs.services.find((service) => service.key === "ai");
  for (const [key, page] of list) {
    assert.ok(SITEMAP_PAGES.includes(page.path), page.path);
    assert.equal(pageIn(page.path, "en"), pagesEn[key]?.path, `${page.path}: its English twin, or none`);
    assert.ok(read(`src/pages${page.path}.astro`).includes(`page="${key}"`), page.path);
    // Each page is in the menu or the footer; the industry pages stand behind the AI pillar, whose page lists them
    assert.ok(menu.includes(page.path), `${page.path} is in the menu or the footer`);
    const item = cs.menu.main.find((link) => link.href === page.path || link.covers?.includes(page.path));
    if (item && item.href !== page.path) assert.ok(ai.blocks.find((block) => block.id === "pro-koho").items.some((row) => row.href === page.path), `${page.path} is on the AI page`);
    assert.ok(page.metadata.title.length <= 60, `${page.metadata.title} (${page.metadata.title.length})`);
    const length = page.metadata.description.length;
    assert.ok(length >= 120 && length <= 160, `${page.metadata.description} (${length})`);
    assert.ok(page.cta.length >= 1 && page.contact.cta.length >= 1, page.path);
  }
  // Every internal link of the Czech site leads to a page that exists (the privacy policy is a draft outside the sitemap)
  const copy = JSON.stringify([cs, pages]);
  const internal = [...copy.matchAll(/"href":"(\/[^"#]*)/g)].map((m) => m[1]);
  for (const href of [...menu, ...internal]) assert.ok(SITEMAP_PAGES.includes(href.split("#")[0]) || href === "/ochrana-osobnich-udaju", href);
  // The founder section on /o-nas names Zapfloor (at Mirek's request); no other copy does
  const { about, ...others } = pages;
  assert.doesNotMatch(JSON.stringify([others, { ...about, sections: about.sections.filter((section) => section.kind !== "founder") }]), RULES);
  assert.deepEqual(pricesIn(JSON.stringify(pages)), []);
});

// December 2026: three equal pillars instead of an AI site with two more services attached
for (const [lang, site] of [["cs", cs], ["en", en]]) {
  test(`${lang}: three equal pillars in the main menu and on the home page`, () => {
    const keys = ["ai", "software", "security"];
    // The main menu starts with the three pillars, in order
    assert.deepEqual(site.menu.main.slice(0, 3).map((link) => link.href), site.services.map((service) => service.path));
    // The home page: right under the hero, one entry per pillar with the client's problem and three points
    const { paths, hero } = site.home;
    assert.deepEqual(Object.keys(paths.items), keys);
    for (const key of keys) {
      assert.ok(paths.items[key].text.length > 80, key);
      assert.equal(paths.items[key].points.length, 3, key);
    }
    // The heading names all three pillars, not one only, and stays short
    assert.equal(hero.title.length, 2);
    // The approved slogan, both sentences word for word
    assert.deepEqual(hero.title, lang === "cs" ? ["AI, software a kyberbezpečnost.", "Pod jednou střechou."] : ["AI, software and cybersecurity.", "Under one roof."]);
    assert.ok(hero.title.join(" ").length <= 55, hero.title.join(" "));
    // The home page is a signpost: the samples are on the pillar pages, not here
    assert.ok(!("samples" in site.home));
    assert.equal(site.shared.sample, lang === "cs" ? "Ilustrační ukázka" : "Illustrative example");
    // The roles say what a role does, never how many people there are
    assert.match(site.home.roles.lead, lang === "cs" ? /ne kolik nás je/u : /not how many of us there are/u);
    assert.equal(site.home.roles.items.length, 4);
    assert.equal(site.home.process.steps.length, 4);
    assert.ok(site.home.questions.items.length >= 5);
  });

  test(`${lang}: each pillar page stands on its own, with its area preset in the enquiry`, () => {
    for (const service of site.services) {
      // Its own heading, call to action and sample, typical situations right under the hero, an FAQ
      assert.ok(service.title.length >= 30 && service.lead.length >= 100, service.path);
      assert.equal(service.cta.area, service.key, service.path);
      assert.ok(service.sheet.caption && service.sheet.rows.length >= 4, service.path);
      assert.ok(service.voices.items.length >= 3);
      for (const item of service.voices.items) assert.match(item, lang === "cs" ? /^„.+“$/u : /^“.+”$/u);
      assert.match(service.voices.lead, lang === "cs" ? /Nejsou to citace konkrétních klientů/u : /not quotes from specific clients/u);
      assert.ok(service.questions.length >= 5, service.path);
      // The page's route renders this service
      assert.ok(read(`src/pages${service.path}.astro`).includes(`service="${service.key}"`));
    }
    const [ai, software, security] = site.services;
    // AI: what an agent does (moved from the home page), the starter offers, the industries, the case
    assert.ok(ai.blocks.some((block) => block.kind === "gain"));
    assert.ok(ai.blocks.some((block) => block.kind === "work"));
    // Software: AI is optional, not the heading
    assert.doesNotMatch(software.title, /\bAI\b/u);
    assert.ok(software.questions.some((item) => (lang === "cs" ? /Musí software obsahovat AI/u : /Does the software need AI/u).test(item.q)));
    // Security: what the client gets, how findings are handled, a link to how we protect your data
    assert.ok(security.blocks.some((block) => block.kind === "points" && block.link?.href === (lang === "cs" ? "/duvera" : "/en/trust")));
    assert.doesNotMatch(JSON.stringify(security), /Druhé vstupní dveře|Another way to start/u);
  });
}

test("how we protect your data: a twin page in the sitemap, with an FAQ and only what the site already backs", () => {
  assert.ok(TWIN_PAGES.some((pair) => pair.cs === "/duvera" && pair.en === "/en/trust"));
  for (const page of [pages.trust, pagesEn.trust]) {
    assert.ok(SITEMAP_PAGES.includes(page.path));
    const questions = page.sections.find((section) => section.kind === "questions");
    assert.ok(questions.items.length >= 3, page.path);
    // No certificate, standard or provider is claimed
    assert.doesNotMatch(JSON.stringify(page), /\bISO\b|27001|SOC ?2/u);
    assert.doesNotMatch(JSON.stringify(page), /certif|pojištění|insurance/iu);
  }
  assert.ok(read("src/pages/duvera.astro").includes('page="trust"'));
  assert.ok(read("src/pages/en/trust.astro").includes('page="trust" lang="en"'));
  // Linked from the footer of both languages
  assert.ok(cs.menu.footerCompany.some((link) => link.href === "/duvera"));
  assert.ok(en.menu.footerCompany.some((link) => link.href === "/en/trust"));
});

test("the English content pages: route, twin, metadata, links and content rules", () => {
  for (const [key, page] of Object.entries(pagesEn)) {
    assert.equal(pageIn(page.path, "cs"), pages[key].path);
    assert.ok(SITEMAP_PAGES.includes(page.path), page.path);
    const route = read(`src/pages${page.path}.astro`);
    assert.ok(route.includes(`page="${key}"`) && route.includes('lang="en"'), page.path);
    assert.ok(page.metadata.title.length <= 60, `${page.metadata.title} (${page.metadata.title.length})`);
    const length = page.metadata.description.length;
    assert.ok(length >= 120 && length <= 160, `${page.metadata.description} (${length})`);
    assert.ok(page.cta.length >= 1 && page.contact.cta.length >= 1, page.path);
  }
  // Every internal link of the English site leads to an English page that exists
  const copy = JSON.stringify([en, pagesEn]);
  const internal = [...copy.matchAll(/"href":"(\/[^"#]*)/g)].map((m) => m[1]);
  assert.ok(internal.length > 0);
  for (const href of internal) assert.ok(TWIN_PAGES.some((pair) => pair.en === href), href);
  // Zapfloor is named in the founder section of /en/about only, as on /o-nas
  const { about, ...others } = pagesEn;
  assert.doesNotMatch(JSON.stringify([others, { ...about, sections: about.sections.filter((section) => section.kind !== "founder") }]), RULES);
  assert.deepEqual(pricesIn(JSON.stringify(pagesEn)), []);
  assert.doesNotMatch(JSON.stringify(pagesEn), /\btrainings?\b/iu);
});

// Nothing unfinished goes public: no "[doplnit …]", TODO, "[X]" or other stand-in text, no unconfirmed promise,
// guarantee or result, and no preview tag, in the copy of either language
test("no placeholders and no unconfirmed values in the copy", () => {
  const copy = JSON.stringify([cs, en, pages, pagesEn]);
  assert.doesNotMatch(copy, /doplnit|TODO|placeholder|lorem|\[[^\]"]*\]/iu);
  // "Ukázka oprávnění agenta" is a real caption; the preview tag was in capitals
  assert.doesNotMatch(copy, /UKÁZKA|"preview"/u);
  assert.doesNotMatch(copy, /záruk|\bguarantee\b|do 6 týdnů|within 6 weeks/iu);
  for (const site of [cs, en]) for (const key of ["promise", "result", "guarantee"]) assert.ok(!(key in site.home) && !(key in site.home.hero), key);
  assert.deepEqual(pages.results.sections.map((section) => section.id), ["softwarova-firma", "co-merime", "obory"]);
  for (const file of ["src/styles/site.css", "src/components/site/Home.astro", "src/components/site/ContentPage.astro", "src/pages/ochrana-osobnich-udaju.astro"]) {
    assert.doesNotMatch(read(file), /preview-tag|UKÁZKA|DOPLNIT/u, file);
  }
});

test("what we do not do, the named method and the typical situations are in the copy", () => {
  // What we do not do, on how we work, in both languages; the ladder of the AI page has four phases from zero
  for (const [site, page] of [[cs, pages.process], [en, pagesEn.process]]) {
    assert.ok(page.sections.some((section) => section.id === (site === cs ? "co-nedelame" : "what-we-dont-do") && section.items.length === 4));
    const ai = site.services.find((service) => service.key === "ai");
    assert.equal(ai.steps.items.length, 4);
    assert.equal(ai.steps.from, 0);
    // How we work starts with the process shared by the three areas
    assert.equal(page.sections[0].kind, "steps");
    assert.deepEqual(page.sections[0].items, site.home.process.steps);
  }
  // Typical situations in a client's words on the three industry pages, in quotes and with no names
  for (const page of [pages.manufacturing, pages.software, pages.commerce]) {
    const voices = page.sections.find((section) => section.kind === "voices");
    assert.ok(voices.items.length >= 3 && voices.items.length <= 4, page.path);
    for (const item of voices.items) assert.match(item, /^„.+“$/u);
    assert.match(voices.lead, /Nejsou to citace konkrétních klientů/u);
  }
});

test("positioning: by problem, not by industry", () => {
  const { home, footer } = cs;
  // The hero, the page's metadata and the footer speak to every mid-sized company, not to manufacturing only
  assert.doesNotMatch(JSON.stringify([home.hero, home.metadata, footer]), /výrob/iu);
  // The size of the companies we work for is never stated (Mirek, 2 December 2026)
  assert.doesNotMatch(JSON.stringify([cs, en, pages, pagesEn]), /středně velk|středních firem|mid-sized|medium-sized|vaší velikosti|your size/iu);
  // The AI page lists the three industry pages; the AI menu item stands for them too
  const industries = [pages.manufacturing, pages.software, pages.commerce].map((page) => page.path);
  const ai = cs.services.find((service) => service.key === "ai");
  assert.deepEqual(ai.blocks.find((block) => block.id === "pro-koho").items.map((item) => item.href), industries);
  assert.deepEqual(cs.menu.main[0], { href: "/ai-reseni", label: "AI řešení", covers: industries });
  // The starter offers on the AI page lead to more than one industry
  const starters = ai.blocks.find((block) => block.id === "sluzby");
  assert.ok(new Set(starters.items.map((item) => item.href.split("#")[0])).size >= 3);
  for (const item of starters.items) assert.ok(item.points.length >= 3, item.title);
  // No company size, no headcount range, no turnover anywhere; who decides is said
  const copy = JSON.stringify([cs, pages]);
  assert.doesNotMatch(copy, /\bobrat|\bmil\.|mld\./iu);
  assert.doesNotMatch(JSON.stringify([cs, en, pages, pagesEn]), /20\s*(?:až|–|-|to)\s*500/u);
  for (const path of industries) {
    const page = Object.values(pages).find((item) => item.path === path);
    assert.equal(page.area, "ai", path);
    assert.match(JSON.stringify(page), /firmy[^"]*, kde rozhoduje majitel nebo vedení/u, path);
    // Each industry page links to the other two, to how we work and to the results
    const links = JSON.stringify(page);
    for (const href of [...industries.filter((other) => other !== path), "/jak-pracujeme", "/vysledky"]) assert.ok(links.includes(`"href":"${href}"`), `${path} → ${href}`);
  }
});

// What an agent does instead of people, on one routine (moved from the home page to the AI page), with no security talk in it
for (const [lang, site, word] of [["cs", cs, /ilustrační/iu], ["en", en, /illustrative/iu]]) {
  test(`${lang}: the AI page shows what an agent does instead of people, without invented figures`, () => {
    const gain = site.services.find((service) => service.key === "ai").blocks.find((block) => block.kind === "gain");
    assert.ok(!("gain" in site.home) && !("system" in site.home), "the home page is a signpost now");
    assert.doesNotMatch(JSON.stringify(gain), /bezpečn|útok|zaútoč|security|attack/iu);
    // No figures at all (December 2026): who does which step, the scale in words, the real numbers from the client
    assert.doesNotMatch(JSON.stringify(gain), /\d/u);
    assert.match(gain.tag, word);
    assert.match(gain.note, word);
    assert.match(gain.scale, lang === "cs" ? /Konkrétní čísla spočítáme z vašich objemů/u : /We calculate the real figures from your volumes/u);
    // The agent takes over steps, a person still confirms: the last step stays with a person
    assert.ok(gain.steps.length >= 4);
    assert.ok(gain.steps.filter((step) => step.withAgent === "agent").length >= 3);
    assert.equal(gain.steps.at(-1).withAgent, "person");
    assert.equal(gain.more.items.length, 4);
    for (const item of gain.more.items) assert.ok(item.agent && item.person, item.area);
    // The template draws no minutes and no totals any more
    assert.doesNotMatch(read("src/components/site/AgentGain.astro"), /gain-min|gain-total|minutes\(/u);
  });
}

test("about: the founder section with his photo replaces the closing prose", () => {
  const founder = pages.about.sections.at(-1);
  assert.equal(founder.kind, "founder");
  assert.equal(founder.title, "Kdo za tím stojí");
  assert.equal(founder.label, "Zakladatel");
  assert.equal(founder.photo.alt, "Mirek Sivák, zakladatel sivak.ai");
  // The caption in two lines: his name, then the role (no comma between them)
  assert.deepEqual(founder.photo.caption, { name: "Mirek Sivák", role: "Zakladatel sivak.ai" });
  assert.match(read("src/components/site/Section.astro"), /<span class="founder-caption-name">\{section\.photo\.caption\.name\}<\/span>\s*<span class="founder-caption-role">\{section\.photo\.caption\.role\}<\/span>/u);
  assert.deepEqual(founder.link, { href: "https://www.linkedin.com/in/mireksivak/", label: "Mirek Sivák na LinkedInu" });
  assert.ok(!pages.about.sections.some((section) => section.title === "Kdo to píše"));
  assert.doesNotMatch(JSON.stringify(founder), /CEO/u);
  // The LinkedIn link opens in a new tab
  assert.match(read("src/components/site/Section.astro"), /href=\{section\.link\.href\} target="_blank" rel="noopener noreferrer"/u);
  // The text is his own, under his exact name, and the photo is lazy-loaded with its size
  assert.match(founder.text[0], /^Jmenuji se Mirek Sivák /u);
  assert.match(read("src/components/site/Section.astro"), /<img src=\{section\.photo\.fallback\} width=\{section\.photo\.width\} height=\{section\.photo\.height\} alt=\{section\.photo\.alt\} loading="lazy"/u);
  // ContentPage adds his Person node when the page has the section
  assert.match(read("src/components/site/ContentPage.astro"), /founder \? \[founderJsonLd\(page\.path, founder\.photo\.fallback\)\]/u);
  // Zapfloor is the one name the content rules allow, and only here
  assert.match(founder.text.join(" "), /Zapfloor/u);
  assert.doesNotMatch(JSON.stringify(founder), new RegExp(RULES.source.replace("Zapfloor|", ""), RULES.flags));
  // Both files are in public/, 800 × 1000 (4:5)
  for (const path of [founder.photo.src, founder.photo.fallback]) assert.ok(readFileSync(`${root}public${path}`).length > 0, path);
  assert.deepEqual([founder.photo.width, founder.photo.height], [800, 1000]);
  const jpg = readFileSync(`${root}public${founder.photo.fallback}`);
  const sof = jpg.findIndex((byte, i) => byte === 0xff && (jpg[i + 1] === 0xc0 || jpg[i + 1] === 0xc2));
  assert.deepEqual([jpg.readUInt16BE(sof + 7), jpg.readUInt16BE(sof + 5)], [800, 1000]);
  assert.equal(readFileSync(`${root}public${founder.photo.src}`).subarray(8, 12).toString(), "WEBP");
});

test("about: the founder's Person node says Founder, never Founder & CEO", async () => {
  const { founderJsonLd } = await bundle("src/lib/site.ts");
  const person = founderJsonLd("/o-nas", "/about/mirek-sivak.jpg");
  assert.equal(person["@type"], "Person");
  assert.equal(person.name, "Mirek Sivák");
  assert.equal(person.jobTitle, "Founder");
  assert.equal(person.worksFor["@id"], "https://www.sivak.ai/#organization");
  assert.equal(person.image, "https://www.sivak.ai/about/mirek-sivak.jpg");
  assert.deepEqual(person.sameAs, ["https://www.linkedin.com/in/mireksivak/"]);
});

test("English twins of about us, how we measure results and the privacy policy", () => {
  // Pairs, the language switch and the sitemap; the draft privacy policy stays out of the sitemap (noindex)
  for (const [cs, en] of [["/o-nas", "/en/about"], ["/vysledky", "/en/results"], ["/ochrana-osobnich-udaju", "/en/privacy"]]) {
    assert.equal(pageIn(cs, "en"), en);
    assert.equal(pageIn(en, "cs"), cs);
    assert.ok(!CZECH_ONLY_PAGES.includes(cs), cs);
  }
  assert.deepEqual(NOINDEX_PAGES, ["/ochrana-osobnich-udaju", "/en/privacy"]);
  for (const path of ["/en/about", "/en/results", "/o-nas", "/vysledky"]) assert.ok(SITEMAP_PAGES.includes(path), path);
  for (const path of NOINDEX_PAGES) assert.ok(!SITEMAP_PAGES.includes(path), path);
  assert.deepEqual(CZECH_ONLY_PAGES, ["/ai-pro-vyrobni-firmy", "/ai-pro-softwarove-firmy", "/ai-pro-obchod-a-eshopy"]);
  // Routes
  assert.ok(read("src/pages/en/about.astro").includes('page="about" lang="en"'));
  assert.ok(read("src/pages/en/results.astro").includes('page="results" lang="en"'));
  const privacy = read("src/pages/en/privacy.astro");
  assert.match(privacy, /lang="en"[\s\S]*robots="noindex"/u);
  assert.match(privacy, /<h1 class="h2">Privacy policy<\/h1>/u);
  assert.match(read("src/pages/ochrana-osobnich-udaju.astro"), /hreflang: "en", href: `\$\{SITE_URL\}\$\{PRIVACY_POLICY_URL_EN\}`/u);
  // Headings
  assert.equal(pagesEn.about.title, "Companies don't need another system. They need less work.");
  assert.equal(pagesEn.results.title, "We measure the result against the baseline");
  // The same sections as the Czech pages, in the same order
  assert.equal(pagesEn.about.sections.length, pages.about.sections.length);
  assert.equal(pagesEn.results.sections.length, pages.results.sections.length);
  // English navigation and footer
  assert.ok(en.menu.main.some((link) => link.href === "/en/about" && link.label === "About us"));
  assert.ok(!en.menu.main.some((link) => link.href === "/en#contact"));
  for (const href of ["/en/results", "/en/about", "/en/trust"]) assert.ok(en.menu.footerCompany.some((link) => link.href === href), href);
  assert.equal(en.footer.privacy, "Privacy policy");
  assert.match(read("src/components/site/Footer.astro"), /href=\{privacyPolicyPath\(lang\)\}/u);
  assert.match(read("src/components/site/EnquiryDialog.astro"), /href=\{privacyPolicyPath\(lang\)\}/u);
  assert.match(read("src/components/CookieConsent.astro"), /href=\{privacyPolicyPath\(lang\)\}/u);
});

test("en/about: the founder section, as on /o-nas", () => {
  const founder = pagesEn.about.sections.at(-1);
  const czech = pages.about.sections.at(-1);
  assert.equal(founder.kind, "founder");
  assert.equal(founder.id, "founder");
  assert.equal(founder.label, "Founder");
  assert.equal(founder.title, "Who is behind it");
  assert.equal(founder.photo.alt, "Mirek Sivák, founder of sivak.ai");
  assert.deepEqual(founder.photo.caption, { name: "Mirek Sivák", role: "Founder, sivak.ai" });
  assert.deepEqual({ ...founder.photo, alt: "", caption: "" }, { ...czech.photo, alt: "", caption: "" });
  assert.deepEqual(founder.link, { href: "https://www.linkedin.com/in/mireksivak/", label: "Mirek Sivák on LinkedIn" });
  assert.equal(founder.text.length, czech.text.length);
  assert.match(founder.text[0], /^I'm Mirek Sivák, /u);
  assert.doesNotMatch(JSON.stringify(founder), /CEO/u);
});

test("the founder is one Person node: /o-nas, /en/about and the organisation point at the same @id", async () => {
  const { founderJsonLd } = await bundle("src/lib/site.ts");
  assert.equal(founderJsonLd("/o-nas", "/about/mirek-sivak.jpg")["@id"], "https://www.sivak.ai/o-nas#founder");
  const en = founderJsonLd("/en/about", "/about/mirek-sivak.jpg");
  assert.equal(en["@id"], "https://www.sivak.ai/o-nas#founder");
  assert.equal(en.url, "https://www.sivak.ai/en/about");
  assert.equal(en.jobTitle, "Founder");
});

test("page transitions: native cross-document view transitions, only without reduced motion, no client router", () => {
  const css = read("src/styles/site.css");
  // Every page that loads the stylesheet opts in, so both sides of a navigation do
  const block = css.match(/@media \(prefers-reduced-motion: no-preference\) \{([\s\S]*?)\n\}/)?.[1] ?? "";
  assert.match(block, /@view-transition \{ navigation: auto; \}/);
  // Only that one opt-in, never outside the reduced-motion guard
  assert.equal(css.match(/@view-transition\b/g).length, 1);
  // About 250 ms, easing out, for the crossfade and every named group
  assert.match(block, /::view-transition-group\(\*\),\s*::view-transition-old\(\*\),\s*::view-transition-new\(\*\) \{ animation-duration: \.25s; animation-timing-function: cubic-bezier\(\.25, 1, \.5, 1\); \}/);
  // The header stays put; with the mobile menu open it is not named (the menu would morph into the next header)
  assert.match(block, /\.top \{ view-transition-name: site-header; \}/);
  assert.match(block, /\.top\.is-open \{ view-transition-name: none; \}/);
  // Every view-transition-name in the stylesheet sits inside the guard
  assert.equal(css.match(/view-transition-name/g).length, block.match(/view-transition-name/g).length);
  // Multi-page on purpose: Astro's client router would re-run inline scripts, Turnstile and analytics differently
  for (const file of ["src/components/site/Shell.astro", "src/pages/404.astro", "src/pages/ochrana-osobnich-udaju.astro", "src/pages/en/privacy.astro"]) {
    assert.match(read(file), /import "@\/styles\/site\.css";/, file);
    assert.doesNotMatch(read(file), /ClientRouter|ViewTransitions/, file);
  }
  assert.doesNotMatch(read("src/layouts/Document.astro"), /ClientRouter|ViewTransitions|astro:transitions/);
});

test("page transitions: the pillar heading is named from the service key, never the visible text", () => {
  const home = read("src/components/site/Home.astro");
  const service = read("src/components/site/ServicePage.astro");
  const row = '<h3 class="index-name" data-vt-name={`pillar-${service.key}`}><a href={service.path}>{service.name}</a></h3>';
  // The home page's three rows, and the service page's "other services" rows (the two pillars other than its own)
  assert.equal(home.split(row).length - 1, 1);
  assert.equal(service.split(row).length - 1, 1);
  assert.match(service, /const others = t\.services\.filter\(\(service\) => service\.key !== page\.key\);/);
  // The service page's title carries its own pillar's name
  assert.ok(service.includes('<h1 class="display display-2" id="hero-title" data-vt-name={`pillar-${page.key}`}>{page.title}</h1>'));
  // One name per pillar, the same in both languages, never "root"
  for (const site of [cs, en]) {
    const names = site.services.map((s) => `pillar-${s.key}`);
    assert.deepEqual(names, ["pillar-ai", "pillar-software", "pillar-security"]);
    assert.equal(new Set(names).size, names.length);
  }
  // The names are given only while a navigation runs; no element in the mobile menu or the dialog is named
  for (const file of ["src/components/site/Header.astro", "src/components/site/EnquiryDialog.astro"]) {
    assert.doesNotMatch(read(file), /view-transition|data-vt-name/, file);
  }
});

// The navigation snippets are plain scripts: run them against a minimal stand-in for the page
const BASE_URL = "https://www.sivak.ai/ai-reseni";
const runSnippet = (code, globals) => {
  const context = { URL, setTimeout: (fn) => fn(), ...globals };
  context.window = context;
  vm.runInNewContext(code, context);
  return context;
};
const element = ({ name, href, top = 200, height = 40 } = {}) => ({
  style: {},
  getAttribute: (attr) => (attr === "data-vt-name" ? name : null),
  querySelector: () => (href ? { href: new URL(href, BASE_URL).href } : null),
  getBoundingClientRect: () => ({ top, bottom: top + height, height }),
});
function pageWithHeadings({ headings, overlay = false, from = "https://www.sivak.ai/" }) {
  const handlers = {};
  const header = { getBoundingClientRect: () => ({ top: 0, bottom: 72, height: 72 }) };
  runSnippet(PAGE_TRANSITION_SNIPPET_CODE, {
    location: new URL(BASE_URL),
    innerHeight: 900,
    navigation: { activation: { from: { url: from } } },
    addEventListener: (type, fn) => (handlers[type] = fn),
    document: {
      querySelector: (selector) => (selector === ".top.is-open, .enq[open]" ? (overlay ? {} : null) : selector === ".top" ? header : null),
      querySelectorAll: () => headings,
    },
  });
  const transition = () => {
    const t = { skipped: false, skipTransition: () => (t.skipped = true), finished: new Promise(() => {}) };
    return t;
  };
  return { handlers, transition };
}
const { PAGE_TRANSITION_SNIPPET: PAGE_TRANSITION_SNIPPET_CODE } = await bundle("src/lib/navigation.ts");

test("page transitions: names only on screen and for this navigation, none with the menu or the dialog open", () => {
  // Arriving on /ai-reseni from the home page: its <h1> is named, the "other services" rows (links elsewhere) are not
  {
    const h1 = element({ name: "pillar-ai", top: 120 });
    const row = element({ name: "pillar-software", href: "/vyvoj-softwaru", top: 300 });
    const { handlers, transition } = pageWithHeadings({ headings: [h1, row] });
    const t = transition();
    handlers.pagereveal({ viewTransition: t });
    assert.equal(t.skipped, false);
    assert.equal(h1.style.viewTransitionName, "pillar-ai");
    assert.equal(row.style.viewTransitionName, "");
  }
  // Leaving the home page for /ai-reseni: only the row linking there, and only while it is visible below the header
  for (const [top, expected] of [[300, "pillar-ai"], [10, ""], [-200, ""], [1200, ""]]) {
    const row = element({ name: "pillar-ai", href: "/ai-reseni", top });
    const other = element({ name: "pillar-security", href: "/bezpecnost", top: 400 });
    const { handlers, transition } = pageWithHeadings({ headings: [row, other] });
    handlers.pageswap({ viewTransition: transition(), activation: { entry: { url: "https://www.sivak.ai/ai-reseni" } } });
    assert.equal(row.style.viewTransitionName, expected, `row at ${top}px (header ends at 72px)`);
    assert.equal(other.style.viewTransitionName, "");
  }
  // The mobile menu or the enquiry dialog open, on the page left (pageswap) or on a page restored from the
  // back/forward cache (pagereveal): no transition and no names
  for (const type of ["pageswap", "pagereveal"]) {
    const h1 = element({ name: "pillar-ai", top: 120 });
    const row = element({ name: "pillar-ai", href: "/ai-reseni", top: 300 });
    const { handlers, transition } = pageWithHeadings({ headings: [h1, row], overlay: true, from: "https://www.sivak.ai/ai-reseni" });
    const t = transition();
    handlers[type]({ viewTransition: t, activation: { entry: { url: "https://www.sivak.ai/ai-reseni" } } });
    assert.equal(t.skipped, true, type);
    assert.equal(h1.style.viewTransitionName ?? "", "", type);
    assert.equal(row.style.viewTransitionName ?? "", "", type);
  }
  // Every name is cleared before another is set, and after the transition
  assert.match(PAGE_TRANSITION_SNIPPET_CODE, /function name\(other\) \{\s*clear\(\);/);
  assert.match(PAGE_TRANSITION_SNIPPET_CODE, /e\.viewTransition\.finished\.finally\(clear\)/);
  // A classic script in <head>: pagereveal fires before the first frame, before any module script runs
  const doc = read("src/layouts/Document.astro");
  const head = doc.slice(doc.indexOf("<head>"), doc.indexOf("</head>"));
  assert.ok(head.includes("<script is:inline set:html={PAGE_TRANSITION_SNIPPET} />"));
});

// Links on the site and the ones it must never preload: [href, attributes]
const PAGE_LINKS = [...cs.services, ...en.services].map((s) => [s.path]).concat([["/"], ["/en"], ["/o-nas"], ["/en/about"], ["/ochrana-osobnich-udaju"], ["/ai-reseni#mantinely"], ["/ai-pro-softwarove-firmy#startovni-nabidky"], ["https://www.sivak.ai/duvera"]]);
const NOT_PAGE_LINKS = [["/api"], ["/api/"], ["/api/poptavka"], ["/matous-cep.vcf"], ["/mirek-sivak.vcf"], ["/og/cs.png"], ["/?lang=en"], ["/ai-reseni?utm_source=x"], ["#main"], ["mailto:mirek@sivak.ai"], ["tel:+420731504378"], ["https://www.linkedin.com/in/mireksivak/"], ["https://evil.example/ai-reseni"], ["/o-nas", "target"], ["/matous-cep.vcf", "download"], ["/en", "data-lang-switch"], ["/vysledky", "data-astro-prefetch=false"]];

// URLPattern is global from Node 24 (.nvmrc)
test("instant navigation: speculation rules prerender this site's pages on intent, nothing else", { skip: typeof URLPattern !== "function" && "needs URLPattern (Node 24)" }, async () => {
  const { SPECULATION_RULES } = await bundle("src/lib/navigation.ts");
  const doc = read("src/layouts/Document.astro");
  const head = doc.slice(doc.indexOf("<head>"), doc.indexOf("</head>"));
  assert.ok(head.includes('<script type="speculationrules" is:inline set:html={JSON.stringify(SPECULATION_RULES)} />'));
  assert.equal(SPECULATION_RULES.prerender.length, 1);
  assert.deepEqual(Object.keys(SPECULATION_RULES), ["prerender"]);
  const [rule] = SPECULATION_RULES.prerender;
  assert.equal(rule.eagerness, "moderate");
  // The browser's test for each link, rebuilt from the rule: URL patterns against the page's base URL, and the
  // excluded links' attributes
  const [include, ...not] = rule.where.and;
  const selector = not.find((c) => c.not.selector_matches).not.selector_matches;
  for (const part of ["[href*='?']", "[href^='#']", "[target]", "[download]", "[data-lang-switch]", "[data-astro-prefetch='false']"]) assert.ok(selector.includes(part), part);
  const patterns = not.filter((c) => c.not.href_matches).map((c) => new URLPattern(c.not.href_matches, BASE_URL));
  const matches = (href, attrs = "") => {
    const url = new URL(href, BASE_URL).href;
    const excludedByAttribute = selector.split(",").map((s) => s.trim()).some((s) => {
      if (s === "[href*='?']") return href.includes("?");
      if (s === "[href^='#']") return href.startsWith("#");
      return attrs.replace("=false", "='false'").includes(s.slice(1, -1));
    });
    return new URLPattern(include.href_matches, BASE_URL).test(url) && !patterns.some((p) => p.test(url)) && !excludedByAttribute;
  };
  for (const [href, attrs] of PAGE_LINKS) assert.ok(matches(href, attrs), href);
  for (const [href, attrs] of NOT_PAGE_LINKS) assert.ok(!matches(href, attrs), `${href} ${attrs ?? ""}`);
  // Only paths under /api, not pages that merely start with the letters
  assert.ok(new URLPattern("/api{/*}?", BASE_URL).test("https://www.sivak.ai/api") && !new URLPattern("/api{/*}?", BASE_URL).test("https://www.sivak.ai/apis"));
});

test("instant navigation: a cookie choice or a closed language hint replaces the rules with a fresh script", async () => {
  const { SPECULATION_REFRESH_SNIPPET } = await bundle("src/lib/navigation.ts");
  assert.ok(read("src/layouts/Document.astro").includes("<script is:inline set:html={SPECULATION_REFRESH_SNIPPET} />"));
  for (const [clicked, refreshed] of [['[data-cc="accept"]', true], ['[data-cc="reject"]', true], ['[data-cc="save"]', true], ["[data-hint-close]", true], ['[data-cc="settings"]', false]]) {
    const head = { children: [], insertBefore(node, ref) { this.children.splice(ref ? this.children.indexOf(ref) : this.children.length, 0, node); node.parentNode = this; } };
    const json = '{"prerender":[]}';
    const original = { type: "speculationrules", textContent: json, remove() { head.children.splice(head.children.indexOf(this), 1); this.parentNode = null; } };
    const after = { tag: "next" };
    head.children.push(original, after);
    original.parentNode = head;
    original.nextSibling = after;
    after.parentNode = head;
    let onClick;
    runSnippet(SPECULATION_REFRESH_SNIPPET, {
      document: {
        addEventListener: (type, fn) => (onClick = fn),
        querySelectorAll: () => head.children.filter((c) => c.type === "speculationrules"),
        createElement: () => ({}),
      },
    });
    onClick({ target: { closest: (selector) => (selector.split(", ").includes(clicked) ? {} : null) } });
    const rules = head.children.filter((c) => c.type === "speculationrules");
    assert.equal(rules.length, 1, clicked);
    // A new element (the browser ignores a rules script it has already processed), with the same rules, in the same place
    assert.equal(rules[0] !== original, refreshed, clicked);
    assert.equal(rules[0].textContent, json);
    assert.equal(head.children.indexOf(rules[0]), 0);
  }
});

test("instant navigation: Astro's hover prefetch only without speculation rules, only for the same links", () => {
  const config = read("astro.config.mjs");
  assert.match(config, /prefetch: \{ prefetchAll: false, defaultStrategy: "hover" \},/);
  assert.doesNotMatch(config, /prefetch: false|prefetchAll: true|clientPrerender/);
  const doc = read("src/layouts/Document.astro");
  // A classic script at the end of <body>, before Astro's prefetch module reads the links
  assert.ok(doc.slice(doc.indexOf("<body>")).includes("<script is:inline set:html={PREFETCH_FALLBACK_SNIPPET} />"));
  const anchor = ([href, attrs]) => {
    const map = new Map([["href", href]]);
    if (attrs) map.set(attrs.split("=")[0], attrs.split("=")[1] ?? "");
    return { map, getAttribute: (n) => map.get(n) ?? null, hasAttribute: (n) => map.has(n), setAttribute: (n, v) => map.set(n, v) };
  };
  return bundle("src/lib/navigation.ts").then(({ PREFETCH_FALLBACK_SNIPPET }) => {
    for (const supports of [false, true]) {
      const pages = PAGE_LINKS.map(anchor);
      const others = NOT_PAGE_LINKS.map(anchor);
      runSnippet(PREFETCH_FALLBACK_SNIPPET, {
        location: new URL(BASE_URL),
        HTMLScriptElement: { supports: (type) => supports && type === "speculationrules" },
        document: { querySelectorAll: () => [...pages, ...others] },
      });
      // Safari / Firefox: every page link is marked for the default (hover) strategy; Chromium: nothing is
      for (const a of pages) assert.equal(a.map.get("data-astro-prefetch"), supports ? undefined : "", `${a.map.get("href")} (supports: ${supports})`);
      for (const a of others) assert.notEqual(a.map.get("data-astro-prefetch"), "", `${a.map.get("href")} (supports: ${supports})`);
    }
  });
});

test("analytics, consent and the enquiry dialog are untouched by the navigation work", () => {
  const doc = read("src/layouts/Document.astro");
  // gtag.js is prerender-aware (it holds the page_view until activation): the delayed loader stays as it was
  assert.ok(doc.includes(`const GTAG_SNIPPET = \`
      gtag('js', new Date());
      gtag('config', '\${GA_MEASUREMENT_ID}');
      (function () {
        function load() {
          var s = document.createElement('script');
          s.async = true;
          s.src = 'https://www.googletagmanager.com/gtag/js?id=\${GA_MEASUREMENT_ID}';
          document.head.appendChild(s);
        }
        function idle() { 'requestIdleCallback' in window ? requestIdleCallback(load, { timeout: 3000 }) : setTimeout(load, 1500); }
        document.readyState === 'complete' ? idle() : addEventListener('load', idle, { once: true });
      })();
    \`;`));
  assert.doesNotMatch(doc, /prerendering/);
});

const dist = `${root}dist/client`;
test("built pages: one speculationrules script each, every view-transition-name unique within its page", { skip: !existsSync(dist) && "run `npm run build` first" }, async () => {
  const { viewTransitionNames, duplicateNames } = await import(`${root}scripts/view-transitions.mjs`);
  // The check itself catches a duplicate, from any of its sources
  assert.deepEqual(duplicateNames('<style>.top{view-transition-name:site-header}</style><header class="top"></header><div style="view-transition-name: site-header"></div>'), ["site-header"]);
  assert.deepEqual(duplicateNames('<h3 data-vt-name="pillar-ai"></h3><h1 data-vt-name="pillar-ai"></h1>'), ["pillar-ai"]);
  assert.throws(() => viewTransitionNames("<style>main > h1{view-transition-name:x}</style>"), /unsupported selector/);
  const files = readdirSync(dist, { recursive: true }).filter((file) => file.endsWith(".html"));
  assert.ok(files.length >= 20, `${files.length} pages`);
  for (const file of files) {
    const html = readFileSync(`${dist}/${file}`, "utf8");
    assert.equal(html.match(/<script type="speculationrules">/g)?.length, 1, file);
    assert.deepEqual(duplicateNames(html), [], file);
  }
});
