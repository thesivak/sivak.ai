import type { Locale } from "./config";

/** Home page sections that exist in both languages (src/site/{cs,en}.ts), by their id in each. */
export const SECTION_IDS: readonly Record<Locale, string>[] = [
  { cs: "co-delame", en: "what-we-do" },
  { cs: "proc-sivak-ai", en: "why-sivak-ai" },
  { cs: "postup", en: "process" },
  { cs: "kdo-za-co", en: "who-does-what" },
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
  { cs: "co-nedelame", en: "what-we-dont-do" },
  { cs: "bezpecnostni-proverka", en: "security-review" },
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
  { cs: "z-praxe", en: "case-study" },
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
const MOVED: { ids: Record<Locale, string>; page: Record<Locale, string> }[] = [
  { ids: { cs: "co-agent-udela", en: "what-an-agent-does" }, page: { cs: "/ai-reseni", en: "/en/ai-solutions" } },
  { ids: { cs: "pro-koho", en: "who-we-work-for" }, page: { cs: "/ai-reseni", en: "/en/ai-solutions" } },
  { ids: { cs: "sluzby", en: "services" }, page: { cs: "/ai-reseni", en: "/en/ai-solutions" } },
  { ids: { cs: "z-praxe", en: "case-study" }, page: { cs: "/ai-reseni", en: "/en/ai-solutions" } },
  { ids: { cs: "co-nedelame", en: "what-we-dont-do" }, page: { cs: "/jak-pracujeme", en: "/en/how-we-work" } },
];
/** For each home page: a moved section's id, in either language, → its new place in this language. */
export const MOVED_SECTIONS: Record<Locale, Record<string, string>> = {
  cs: Object.fromEntries(MOVED.flatMap(({ ids, page }) => [ids.cs, ids.en].map((id) => [id, `${page.cs}#${ids.cs}`]))),
  en: Object.fromEntries(MOVED.flatMap(({ ids, page }) => [ids.cs, ids.en].map((id) => [id, `${page.en}#${ids.en}`]))),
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
  const pair = [...SECTION_IDS, ...PAGE_SECTION_IDS].find((pair) => pair.cs === id || pair.en === id);
  if (pair) return `#${pair[lang]}`;
  return SHARED_SECTION_IDS.includes(id) ? `#${id}` : "";
}
