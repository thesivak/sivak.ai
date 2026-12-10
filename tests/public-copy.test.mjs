/* global URL */
// Run with `npm test`. What the public website must never say, checked on every piece of copy that reaches a
// page (src/site/*, the contact card in src/lib/site.ts, the enquiry dialog, the vCards). The website is public
// and speaks as a company, so it claims nothing that cannot be backed up. The same rules run on the built
// HTML in `npm run verify:seo` (scripts/verify-seo.mjs → FORBIDDEN).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = fileURLToPath(new URL("..", import.meta.url));
const bundle = async (entry) => {
  const out = await build({ entryPoints: [`${root}${entry}`], bundle: true, write: false, format: "esm", platform: "neutral", alias: { "@": `${root}src` } });
  return import(`data:text/javascript,${encodeURIComponent(out.outputFiles[0].text)}`);
};
const { cs } = await bundle("src/site/cs.ts");
const { en } = await bundle("src/site/en.ts");
const { pages } = await bundle("src/site/pages.ts");
const { pagesEn } = await bundle("src/site/pages-en.ts");
const { PEOPLE, telHref } = await bundle("src/lib/site.ts");
const read = (path) => readFileSync(`${root}${path}`, "utf8");

// The founder section on /o-nas is the one place that may name his former projects and his years of experience
const { about, ...otherPages } = pages;
const { about: aboutEn, ...otherPagesEn } = pagesEn;
const founder = about.sections.find((section) => section.kind === "founder");
const founderEn = aboutEn.sections.find((section) => section.kind === "founder");
const withoutFounder = (page) => ({ ...page, sections: page.sections.filter((section) => section.kind !== "founder") });
const aboutWithoutFounder = withoutFounder(about);
// The contact cards (PEOPLE) are the one place that names people besides the founder section
const everything = JSON.stringify([cs, en, pages, pagesEn]);
const outsideFounder = JSON.stringify([cs, en, otherPages, aboutWithoutFounder, otherPagesEn, withoutFounder(aboutEn), PEOPLE]);

// The company speaks in the first person plural (December 2026): "Prodáváme výsledek", "We sell a result". Only the
// founder section, his own introduction, speaks for him alone ("Jmenuji se…", "Každý projekt vedu osobně…").
// Typical first person singular forms of the company voice; a customer's own words ("What do I get…?", "Zatím
// nevím") are not on the list, nor are ordinary words such as "nám", "sám" or "sama".
// Czech in any case; English case-sensitive, so that the Czech conjunction "i" is not taken for "I"
const SINGULAR_CS = /(?<!\p{L})(?:prodávám|(?:ne)?začínám|(?:ne)?dělám|vedu|navrhuj[iu]|provozuj[iu]|pracuj[iu]|vyvíjím|spočítám|řeknu|přijdu|(?:ne)?věřím|(?:ne)?předám|(?:po)?stavím|nabízím|pomůžu|pomohu|(?:ne)?jsem|abych|jmenuji|můžu|mohu|chci|budu)(?!\p{L})/iu;
const SINGULAR_EN = /\bI(?:'m|'ve|'ll|'d| am| sell| start| don't| won't| work| tell| would| will| build| built| lead| have| founded| design| run| offer)\b/u;
/** The first singular form in the text, or null */
const singular = (text) => text.match(SINGULAR_CS)?.[0] ?? text.match(SINGULAR_EN)?.[0] ?? null;

/** Each rule: what it forbids and why. Shared in spirit with scripts/verify-seo.mjs (FORBIDDEN). */
const FORBIDDEN = [
  [/Founder\s*&\s*CEO|\bCEO\b/u, "a title the company cannot back up (the role is Zakladatel / Founder)"],
  [/placeholder|\bTODO\b|\[doplnit|lorem ipsum/iu, "stand-in text"],
  // In capitals: the editorial marks of the proposals ("ověřit" itself is an ordinary word)
  [/OVĚŘIT|DOPLNIT|UKÁZKA/u, "editorial marks"],
  [/dotac|subsid|\bgrants?\b/iu, "subsidies"],
  [/garantovan|guaranteed|reakční dob|response times?\b/iu, "guaranteed response times"],
  // Case-sensitive, and with letter lookarounds: JavaScript's \b treats "í" in "čísla" as a boundary
  [/(?<!\p{L})SLA(?!\p{L})/u, "SLAs"],
  [/certifik|certific|ISO\s*27001/iu, "certificates"],
  [/školen|skolen|školic|\btrainings?\b/iu, "training, which is not offered"],
  [/Matouš|(?<!\p{L})Čep(?!\p{L})|zf-factory/u, "people named in the copy (they belong on the contact cards only), or the client zf-factory by name"],
  [/náš bezpečnostní tým|our security team|v jednom týmu|in one team|specializovaný tým|specialist team/iu, "claims about the team's size or make-up"],
  [/agentů v provozu|agents running/iu, "a count of agents in operation"],
  // Lower case: "F-03 Agent…" is the title of a sample finding
  [/\d+\s*(?:projekt|klient|client|project|lidí|people|agent|zaměstnan|employee)/u, "counts of projects, clients, people or agents"],
  [/20\s*(?:až|–|-|to)\s*500/u, "the 20–500 headcount range as a claim about clients"],
  [/středně velk|středních firem|mid-sized|medium-sized|vaší velikosti|your size/iu, "the size of the companies we work for (never stated)"],
];
// Price terms without an amount: free, fixed price, deductions, fees. "ceny" / "price list" of a client's
// own business (an invoice's prices, a supplier's price list) are not ours and stay allowed.
FORBIDDEN.push([/zdarma|bezplatn|pevn\p{L}* cen|(?<!\p{L})cen(?:a|u|ou)(?!\p{L})|odečt|odečí|odpoč|poplat|(?<!\p{L})placen|\bfree\b|fixed[- ]price|\bfees?\b|deduct|\bpricing\b|\bprice (?:of|you)\b/iu, "price terms (free, fixed price, deductions, fees)"]);
// "Kolik to stojí?" / "How much does it cost?" stays as a question; its answer names no price, no price term
// Case studies: the site shows illustrative scenarios, never a "case study"
FORBIDDEN.push([/případov\p{L}* studi|case stud/iu, "case studies"]);
// Invented figures (December 2026): no delivery ranges in weeks, no counts of orders, hours or minutes, no "6 of 6";
// 30 minutes only as the length of the introductory call (December 2026: it was 45, now 30 everywhere)
FORBIDDEN.push([/\d+\s*[–-]\s*\d+\s*(?:týdn|weeks?)|\b\d+\s+(?:objednáv\p{L}*|orders?|hodin\p{L}*|hours?|min(?:ut\p{L}*)?)(?!\p{L})|\b\d+ z \d+\b|\b\d+ of \d+\b|\b\d+\s+(?:kritéri|criteria)/iu, "invented figures"]);
FORBIDDEN.push([/(?<!\d)30\s?-?\s?minut\p{L}*(?!\p{L})(?!\s+(?:úvodn|introductory))/iu, "30 minutes other than the introductory call"]);
FORBIDDEN.push([/(?<!\d)45\s?-?\s?minut\p{L}*/iu, "45 minutes (the introductory call takes 30)"]);
// Promises the work cannot guarantee
FORBIDDEN.push([/nenaruš|bez narušení|no disruption|without disrupting|doesn't disrupt|ručíme|stand behind|dřív než (?:skutečný )?útočník|before (?:a real )?attacker does|nikdo nezneuž|no one can (?:misuse|exploit)|nikdy neopust|neopustí (?:firmu|síť|vaši)|firmu neopustí|never leaves?|hledáme dřív, než je najde/iu, "absolute promises (no disruption, we stand behind, before an attacker does)"]);
// Every amount of money, e.g. "80 000 Kč" or "€ 500"
const PRICE = /\b\d[\d\s.,]*\s*(?:Kč|CZK|EUR|USD)|[€$]\s*\d+/iu;

test("the copy says nothing the company cannot back up", () => {
  for (const [rule, why] of FORBIDDEN) assert.doesNotMatch(everything, rule, why);
  assert.doesNotMatch(everything, PRICE, "prices");
});

test("former projects and years of experience: only in the founder section on /o-nas and /en/about", () => {
  assert.doesNotMatch(outsideFounder, /Zapfloor|Phrase|Manboxeo/u);
  // His twenty years in software and five years with AI are his own, in his bio
  assert.doesNotMatch(outsideFounder, /dvacet let|\b20 let|twenty years|\b20 years|pět let|\b5 let|five years|\b5 years/iu);
  // The founder section keeps the three names Mirek asked for in both languages, and nothing else of that kind
  for (const section of [founder, founderEn]) {
    const text = section.text.join(" ");
    for (const name of ["Zapfloor", "Phrase", "Manboxeo"]) assert.ok(text.includes(name), name);
  }
  // The second paragraph word for word as Mirek wrote it, the English as faithful as the Czech (not "I built")
  assert.equal(
    founder.text[1],
    "Jako Senior AI Engineer jsem také vytvářel platformu Zapfloor, která patří ke špičce mezi softwary pro office management. S AI a jazykovými modely pracuji posledních pět let, ještě z doby před ChatGPT, a poslední roky navrhuji a provozuji AI agentní systémy pro nadnárodní firmy, například pro technickou podporu nebo automatizované testování.",
  );
  assert.equal(
    founderEn.text[1],
    "As a Senior AI Engineer, I also worked on building the Zapfloor platform, which ranks among the leading office management software. I have been working with AI and language models for the past five years, since before ChatGPT, and in recent years I have designed and run agentic AI systems for multinational companies, for example for technical support and automated testing.",
  );
  assert.doesNotMatch(founderEn.text.join(" "), /I built/u);
});

test("the company speaks as we: no first person singular outside the founder section, in either language", () => {
  assert.equal(singular(outsideFounder), null);
  // The privacy policy too, its visible text
  for (const file of ["src/pages/ochrana-osobnich-udaju.astro", "src/pages/en/privacy.astro"]) {
    assert.equal(singular(read(file).split("const html = `")[1].split("`;")[0]), null, file);
  }
  // The examples Mirek pointed out
  assert.equal(about.sections.find((section) => section.id === "vysledek").title, "Prodáváme výsledek");
  assert.ok(about.sections.find((section) => section.id === "vysledek").text.includes("Proto nezačínáme u technologie. Začínáme u práce, která firmě zbytečně žere lidi a peníze."));
  assert.equal(aboutEn.sections.find((section) => section.id === "result").title, "We sell a result");
  // The founder section stays his own, in the singular
  assert.match(founder.text[0], /^Jmenuji se Mirek Sivák /u);
  assert.match(founder.text[2], /^Každý projekt vedu osobně/u);
  assert.match(founderEn.text[2], /^I lead every project personally/u);
  assert.ok(singular(founder.text.join(" ")) && singular(founderEn.text.join(" ")));
});

test("the singular-voice rule catches the company speaking as I, and only that", () => {
  for (const text of ["Prodávám výsledek", "Proto nezačínám u technologie.", "Začínám u práce", "spočítám, kdy se to vrátí", "Nevěřím AI", "Agenta vám nepředám", "Každý projekt vedu osobně", "I sell a result", "I don't start with the technology", "I'm Mirek", "I won't hand you the agent"]) assert.ok(singular(text), text);
  for (const text of ["Prodáváme výsledek", "nezačínáme", "Napište nám", "Odpovídá agent zákazníkům sám?", "Zatím nevím", "What do I get from the diagnostics?", "AI agents", "Jsme tu", "vedoucí", "pracujeme", "budoucí", "i v izolovaném prostředí", "Wi-Fi"]) assert.equal(singular(text), null, text);
});

test("training: no mention anywhere on the public site, the privacy policy in both languages included", () => {
  assert.doesNotMatch(everything, /školen|skolen|školic|\btrainings?\b/iu);
  for (const file of ["src/pages/ochrana-osobnich-udaju.astro", "src/pages/en/privacy.astro"]) {
    // The visible text only (the page's code comments are not published)
    const html = read(file).split("const html = `")[1].split("`;")[0];
    assert.doesNotMatch(html, /školen|skolen|školic|\btrainings?\b|počet účastníků|number of participants/iu, file);
  }
});

test("the Czech enquiry button says „Napište nám“ (December 2026), never „Napsat nám“; English stays „Contact us“", () => {
  assert.match(JSON.stringify([cs, pages]), /"label":"Napište nám"/u);
  assert.doesNotMatch(everything, /Napsat\s+nám/iu);
  const policy = read("src/pages/ochrana-osobnich-udaju.astro");
  assert.match(policy, /„Napište\s+nám“/u);
  assert.doesNotMatch(policy, /Napsat\s+nám/iu);
  assert.match(JSON.stringify([en, pagesEn]), /"label":"Contact us"/u);
});

test("the contact cards: Mirek Sivák by name alone and Matouš Čep, no one else", () => {
  assert.deepEqual(PEOPLE.map((person) => person.name), ["Mirek Sivák", "Matouš Čep"]);
  assert.equal(PEOPLE[0].role, undefined);
  assert.deepEqual(PEOPLE[1].role, { cs: "obchodní kontakt", en: "Key account manager" });
  // The card shows a role only when there is one
  assert.match(read("src/components/site/ContactBlock.astro"), /\{person\.role && <p class="people-role">\{person\.role\[lang\]\}<\/p>\}/u);
  for (const person of PEOPLE) assert.doesNotMatch(JSON.stringify(person), /Founder\s*&\s*CEO|\bCEO\b/u);
  // Spelled exactly so wherever the copy names him
  assert.doesNotMatch(everything, /Mirek Sivak\b|Miroslav/u);
  // His vCard says the same; no vCard on the site claims a title
  for (const file of readdirSync(`${root}public`).filter((name) => name.endsWith(".vcf"))) {
    assert.doesNotMatch(read(`public/${file}`), /Founder\s*&\s*CEO|\bCEO\b/u, file);
  }
  assert.match(read("public/mirek-sivak.vcf"), /^TITLE:Zakladatel$/mu);
});

test("the enquiry dialog and the contact block name no one in their own text and promise no response time", () => {
  for (const file of ["src/components/site/EnquiryDialog.astro", "src/components/site/ContactBlock.astro", "src/components/site/Footer.astro"]) {
    const source = read(file);
    assert.doesNotMatch(source, /Matouš|(?<!\p{L})Čep(?!\p{L})|Founder\s*&\s*CEO/u, file);
    assert.doesNotMatch(source, /do \d+ (?:hodin|dn)|within \d+ (?:hours|days)/iu, file);
  }
});

test("sample deliverables say what they are in their caption, with no \"illustrative\" disclaimer anywhere", () => {
  // Mirek, December 2026: "get rid of all ilustrační wording, everybody understands that it's illustrative".
  // Only a section id kept for links in circulation (#illustrative-scenario) may still contain the word.
  const visible = (value) => JSON.stringify(value).replace(/"id":"illustrative-scenario"/gu, "");
  for (const value of [cs, en, pages, pagesEn]) assert.doesNotMatch(visible(value), /ilustra|illustrat/iu);
  for (const file of ["src/components/site/Home.astro", "src/components/site/HeroConsole.astro", "src/components/site/Sheet.astro"]) {
    assert.doesNotMatch(read(file).replace(/\/\/.*$|\{\/\*[\s\S]*?\*\/\}/gmu, ""), /ilustra|illustrat/iu, file);
  }
  for (const site of [cs, en]) {
    assert.ok(!("sample" in site.shared) && !("photo" in site.shared));
    for (const service of site.services) assert.match(service.sheet.caption, site === cs ? /^Ukázka/u : /^Example/u, service.path);
  }
  for (const page of [...Object.values(pages), ...Object.values(pagesEn)]) {
    if (page.sheet) assert.match(page.sheet.caption, /^(?:Ukázka|Example)/u, page.path);
  }
  assert.match(read("src/components/site/Sheet.astro"), /<figcaption>\{sheet\.caption\}<\/figcaption>/u);
});

test("metadata names Mirek Sivák exactly so, and the about page's description does", () => {
  const all = [cs.home, ...cs.services, ...Object.values(pages), en.home, ...en.services, ...Object.values(pagesEn)].map((page) => page.metadata);
  for (const { title, description } of all) {
    for (const match of `${title} ${description}`.matchAll(/Mir\p{L}+ Siv\p{L}+/gu)) assert.equal(match[0], "Mirek Sivák", description);
  }
  assert.match(pages.about.metadata.description, /Mirek Sivák/u);
});

test("the vCards: Mirek Sivák and the account manager, exactly as on the contact cards", () => {
  for (const person of PEOPLE) {
    const vcard = read(`public${person.vcard}`);
    assert.match(vcard, new RegExp(`^FN:${person.name}$`, "mu"), person.vcard);
  }
});

// Matouš Čep's phone number (Mirek's request, December 2026): the only phone number on the website, on his
// contact card and in his vCard; Mirek's card and vCard have none, and the copy itself names no number
const MATOUS_PHONE = "+420 731 504 378";
test("the contact cards: Matouš Čep's phone number, on his card and in his vCard only", () => {
  assert.deepEqual(PEOPLE.map((person) => person.phone), [undefined, MATOUS_PHONE]);
  assert.equal(telHref(MATOUS_PHONE), "tel:+420731504378");
  // The card links it, labelled for screen readers
  assert.match(read("src/components/site/ContactBlock.astro"), /\{person\.phone && <li><a href=\{telHref\(person\.phone\)\}><span class="sr-only">\{t\.shared\.phoneLabel\}: <\/span>\{person\.phone\}<\/a><\/li>\}/u);
  // The copy of both languages names no phone number of its own
  assert.doesNotMatch(everything, /\+420|tel:/u);
  const matous = read("public/matous-cep.vcf");
  assert.match(matous, /\r\nTEL;TYPE=WORK,VOICE:\+420731504378\r\n/u);
  assert.equal(matous.match(/^TEL/gmu).length, 1);
  // vCard 3.0: every line ends with CRLF
  assert.doesNotMatch(matous.replaceAll("\r\n", ""), /[\r\n]/u);
  assert.doesNotMatch(read("public/mirek-sivak.vcf"), /^TEL|\+420/mu);
});

test("the regexes for invented figures catch what they should, and only that", () => {
  const figures = FORBIDDEN.find(([, why]) => why === "invented figures")[0];
  const minutes = FORBIDDEN.find(([, why]) => why === "30 minutes other than the introductory call")[0];
  const old = FORBIDDEN.find(([, why]) => why === "45 minutes (the introductory call takes 30)")[0];
  for (const text of ["Pilot trvá 4–8 týdnů", "roughly 4-8 weeks", "Při 20 objednávkách denně", "zhruba 9 hodin práce", "13 min", "Prošlo 6 z 6", "6 of 6 passed", "6 criteria reviewed"]) assert.match(text, figures, text);
  for (const text of ["uchováváme ji 24 měsíců", "Verze 4.12", "F-03 Agent", "NIS2"]) assert.doesNotMatch(text, figures, text);
  for (const text of ["30minutový hovor a jednostránkový odhad", "In a 30-minute call", "V 30minutovém hovoru"]) assert.match(text, minutes, text);
  for (const text of ["30minutový úvodní hovor", "V 30minutovém úvodním hovoru", "A 30-minute introductory call", "za 10 minut"]) assert.doesNotMatch(text, minutes, text);
  for (const text of ["45minutový úvodní hovor", "V 45minutovém úvodním hovoru", "A 45-minute introductory call", "45 minut"]) assert.match(text, old, text);
  assert.doesNotMatch("za 145minut", old);
});
