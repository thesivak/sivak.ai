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
const { PEOPLE } = await bundle("src/lib/site.ts");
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
// 45 minutes only as the length of the introductory call
FORBIDDEN.push([/\d+\s*[–-]\s*\d+\s*(?:týdn|weeks?)|\b\d+\s+(?:objednáv\p{L}*|orders?|hodin\p{L}*|hours?|min(?:ut\p{L}*)?)(?!\p{L})|\b\d+ z \d+\b|\b\d+ of \d+\b|\b\d+\s+(?:kritéri|criteria)/iu, "invented figures"]);
FORBIDDEN.push([/45\s?-?\s?minut\p{L}*(?!\p{L})(?!\s+(?:úvodn|introductory))/iu, "45 minutes other than the introductory call"]);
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
  assert.doesNotMatch(outsideFounder, /dvacet let|\b20 let|twenty years|\b20 years/iu);
  // The founder section keeps the three names Mirek asked for in both languages, and nothing else of that kind
  for (const section of [founder, founderEn]) {
    const text = section.text.join(" ");
    for (const name of ["Zapfloor", "Phrase", "Manboxeo"]) assert.ok(text.includes(name), name);
  }
  // The English sentence about Zapfloor matches the Czech one
  assert.match(founder.text[1], /^Jako Senior AI Engineer jsem vytvářel platformu Zapfloor, která patří ke špičce mezi softwary pro office management\./u);
  assert.match(founderEn.text[1], /^As a Senior AI Engineer, I built the Zapfloor platform, which ranks among the leading office management software\./u);
});

test("training: no mention anywhere on the public site, the privacy policy in both languages included", () => {
  assert.doesNotMatch(everything, /školen|skolen|školic|\btrainings?\b/iu);
  for (const file of ["src/pages/ochrana-osobnich-udaju.astro", "src/pages/en/privacy.astro"]) {
    // The visible text only (the page's code comments are not published)
    const html = read(file).split("const html = `")[1].split("`;")[0];
    assert.doesNotMatch(html, /školen|skolen|školic|\btrainings?\b|počet účastníků|number of participants/iu, file);
  }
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

test("sample deliverables are labelled as illustrations, never as a client's real output", () => {
  for (const [site, label] of [[cs, "Ilustrační ukázka"], [en, "Illustrative example"]]) {
    // Every sheet is drawn by Sheet.astro with this note next to its caption
    assert.equal(site.shared.sample, label);
    for (const service of site.services) assert.match(service.sheet.caption, site === cs ? /^Ukázka/u : /^Example/u, service.path);
  }
  for (const page of [...Object.values(pages), ...Object.values(pagesEn)]) {
    if (page.sheet) assert.match(page.sheet.caption, /^(?:Ukázka|Example)/u, page.path);
  }
  assert.match(read("src/components/site/Sheet.astro"), /<figcaption>\{sheet\.caption\}<span>\{note\}<\/span><\/figcaption>/u);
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

test("the regexes for invented figures catch what they should, and only that", () => {
  const figures = FORBIDDEN.find(([, why]) => why === "invented figures")[0];
  const minutes = FORBIDDEN.find(([, why]) => why === "45 minutes other than the introductory call")[0];
  for (const text of ["Pilot trvá 4–8 týdnů", "roughly 4-8 weeks", "Při 20 objednávkách denně", "zhruba 9 hodin práce", "13 min", "Prošlo 6 z 6", "6 of 6 passed", "6 criteria reviewed"]) assert.match(text, figures, text);
  for (const text of ["uchováváme ji 24 měsíců", "Verze 4.12", "F-03 Agent", "NIS2"]) assert.doesNotMatch(text, figures, text);
  for (const text of ["45minutový hovor a jednostránkový odhad", "In a 45-minute call", "V 45minutovém hovoru"]) assert.match(text, minutes, text);
  for (const text of ["45minutový úvodní hovor", "V 45minutovém úvodním hovoru", "A 45-minute introductory call"]) assert.doesNotMatch(text, minutes, text);
});
