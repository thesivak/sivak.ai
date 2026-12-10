import type { Locale } from "./config";

/** Home page sections that exist in both languages (src/site/{cs,en}.ts), by their id in each. */
export const SECTION_IDS: readonly Record<Locale, string>[] = [
  { cs: "co-delame", en: "what-we-do" },
  { cs: "proc-sivak-ai", en: "why-sivak-ai" },
  { cs: "postup", en: "process" },
  { cs: "otazky", en: "faq" },
  { cs: "kontakt", en: "contact" },
];

/** Home page sections one language has and the other does not: the language switch drops their fragment.
    Every home page section is in SECTION_IDS or here (tests/section-anchors.test.mjs). */
export const UNPAIRED_SECTION_IDS: Record<Locale, readonly string[]> = {
  cs: [],
  en: [],
};

/** Sections of the other pages that exist in both languages, by their id in each: how we work and how we
    protect your data (src/site/pages.ts ↔ pages-en.ts), and the service pages (src/site/{cs,en}.ts). Their
    other sections (questions, contact, who does what) carry ids the home page has too, so SECTION_IDS
    already pairs them (tests/section-anchors.test.mjs). */
export const PAGE_SECTION_IDS: readonly Record<Locale, string>[] = [
  // How we work
  { cs: "spolecny-postup", en: "shared-process" },
  { cs: "faze", en: "phases" },
  { cs: "zasady", en: "principles" },
  { cs: "tri-cesty", en: "three-paths" },
  // About us and how we measure results
  { cs: "vysledek", en: "result" },
  { cs: "navratnost", en: "payback" },
  { cs: "clovek-rozhoduje", en: "a-person-decides" },
  { cs: "sami-napadneme", en: "we-attack-it-first" },
  { cs: "provoz-po-spusteni", en: "operation-after-launch" },
  { cs: "zakladatel", en: "founder" },
  { cs: "softwarova-firma", en: "illustrative-scenario" },
  { cs: "co-merime", en: "what-we-measure" },
  { cs: "obory", en: "industries" },
  // How we protect your data
  { cs: "pristupy", en: "access" },
  { cs: "kde-bezi-data", en: "where-data-lives" },
  { cs: "bezpecnostni-testy", en: "security-tests" },
  { cs: "podklady", en: "documents" },
  { cs: "poptavkovy-formular", en: "enquiry-form" },
  // The service pages
  { cs: "poznavate-to", en: "sound-familiar" },
  { cs: "nabidka", en: "offer" },
  { cs: "co-agent-udela", en: "what-an-agent-does" },
  { cs: "pro-koho", en: "who-we-work-for" },
  { cs: "sluzby", en: "services" },
  { cs: "z-praxe", en: "in-practice" },
  { cs: "co-dostanete", en: "what-you-get" },
  { cs: "mantinely", en: "guardrails" },
  { cs: "kde-agenti-bezi", en: "where-agents-run" },
  { cs: "jak-dodavame", en: "how-we-deliver" },
  { cs: "utoky-s-ai", en: "ai-attacks" },
  { cs: "duvernost", en: "confidentiality" },
  { cs: "regulace", en: "regulation" },
];

/** Ids that are the same in both languages: the page's main content and the fixed sections of a service
    page (src/components/site/ServicePage.astro). */
export const SHARED_SECTION_IDS: readonly string[] = ["main", "steps", "questions", "incident"];

/** Home page sections that moved to another page with the three-pillar home page (December 2026), in both
    languages: a link in circulation ("/#pro-koho", "/en#case-study") is sent on to the section's new place
    (the inline script in src/components/site/Home.astro). */
const MOVED: { ids: Record<Locale, string>; page: Record<Locale, string>; aliases?: string[] }[] = [
  { ids: { cs: "co-agent-udela", en: "what-an-agent-does" }, page: { cs: "/ai-reseni", en: "/en/ai-solutions" } },
  { ids: { cs: "pro-koho", en: "who-we-work-for" }, page: { cs: "/ai-reseni", en: "/en/ai-solutions" } },
  { ids: { cs: "sluzby", en: "services" }, page: { cs: "/ai-reseni", en: "/en/ai-solutions" } },
  { ids: { cs: "z-praxe", en: "in-practice" }, page: { cs: "/ai-reseni", en: "/en/ai-solutions" }, aliases: ["case-study"] },
  { ids: { cs: "zasady", en: "principles" }, page: { cs: "/jak-pracujeme", en: "/en/how-we-work" }, aliases: ["co-nedelame", "what-we-dont-do"] },
];
/** For each home page: a moved section's id, in either language, → its new place in this language. */
export const MOVED_SECTIONS: Record<Locale, Record<string, string>> = {
  cs: Object.fromEntries(MOVED.flatMap(({ ids, page, aliases = [] }) => [ids.cs, ids.en, ...aliases].map((id) => [id, `${page.cs}#${ids.cs}`]))),
  en: Object.fromEntries(MOVED.flatMap(({ ids, page, aliases = [] }) => [ids.cs, ids.en, ...aliases].map((id) => [id, `${page.en}#${ids.en}`]))),
};

/** The heading ids the service pages had before December 2026 (#offers-title, #block-N-title, the same in both
    languages), each → the section that holds that content now, by service and language. A link in circulation
    lands on the right section (the inline script in src/components/site/ServicePage.astro). The software page's
    "AI inside the software" block became an item of its offer. */
type Pair = Record<Locale, string>;
const OFFER: Pair = { cs: "nabidka", en: "offer" };
export const LEGACY_SERVICE_ANCHORS: Record<"ai" | "software" | "security", Record<string, Pair>> = {
  ai: {
    "offers-title": OFFER,
    "block-0-title": { cs: "kde-agenti-bezi", en: "where-agents-run" },
    "block-1-title": { cs: "mantinely", en: "guardrails" },
    "case-study": { cs: "z-praxe", en: "in-practice" },
  },
  software: {
    "offers-title": OFFER,
    "block-0-title": OFFER,
    "block-1-title": { cs: "z-praxe", en: "in-practice" },
    "case-study": { cs: "z-praxe", en: "in-practice" },
    "block-2-title": { cs: "jak-dodavame", en: "how-we-deliver" },
  },
  security: {
    "offers-title": OFFER,
    "block-0-title": { cs: "incident", en: "incident" },
    "block-1-title": { cs: "utoky-s-ai", en: "ai-attacks" },
    "block-2-title": { cs: "regulace", en: "regulation" },
  },
};

/** Section ids renamed in December 2026 (each still names its section on any page that has it): the language switch
    and the pages' inline scripts follow them to the new id. */
export const RENAMED_SECTION_IDS: Record<string, Pair> = {
  "case-study": { cs: "z-praxe", en: "in-practice" },
  "bezpecnostni-proverka": { cs: "tri-cesty", en: "three-paths" },
  "security-review": { cs: "tri-cesty", en: "three-paths" },
  "co-nedelame": { cs: "zasady", en: "principles" },
  "what-we-dont-do": { cs: "zasady", en: "principles" },
};

/** The fragment to carry to the page's version in `lang`: the section's id in that language, an id both
    languages share as it is, and nothing for anything else (a section only the other language has, an
    unknown or malformed fragment): better the top of the page than an anchor that does not exist there. */
export function sectionHashIn(hash: string, lang: Locale): string {
  let id: string;
  try {
    id = decodeURIComponent(hash.replace(/^#/, ""));
  } catch {
    return "";
  }
  const pair = [...SECTION_IDS, ...PAGE_SECTION_IDS].find((pair) => pair.cs === id || pair.en === id) ?? RENAMED_SECTION_IDS[id];
  if (pair) return `#${pair[lang]}`;
  return SHARED_SECTION_IDS.includes(id) ? `#${id}` : "";
}
