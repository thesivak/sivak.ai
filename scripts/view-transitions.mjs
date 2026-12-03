// Every view-transition-name a built page can use, for the uniqueness check (scripts/verify-seo.mjs,
// tests/site.test.mjs): two elements with one name in a document make the browser skip the transition.
// Three sources: the inlined CSS (a rule's selector counted against the markup), style="…" attributes and
// data-vt-name (the pillar headings, named for one navigation at a time by src/lib/navigation.ts; counted
// as if all were named at once, which is stricter than any real navigation).
// The CSS side understands class selectors only (".top", ".a.b"); any other selector with a name fails loudly.

const NAME_VALUE = /view-transition-name\s*:\s*([^;}\s!]+)/g;

/** The markup without scripts and styles: their text is not elements. */
const markupOf = (html) => html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/g, "");

/** @returns {{ name: string, source: string }[]} one entry per element that can carry a name */
export function viewTransitionNames(html) {
  const found = [];
  const markup = markupOf(html);
  const classLists = [...markup.matchAll(/<[a-z][\w-]*\b[^>]*?\sclass="([^"]*)"/g)].map((m) => new Set(m[1].split(/\s+/).filter(Boolean)));
  const css = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join("\n").replace(/\/\*[\s\S]*?\*\//g, "");
  for (const [, selectors, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    for (const [, value] of body.matchAll(NAME_VALUE)) {
      if (value === "none") continue;
      if (!/^[a-z][\w-]*$/i.test(value) || value === "auto" || value === "root") throw new Error(`unsupported view-transition-name value "${value}"`);
      for (const selector of selectors.split(",").map((s) => s.trim())) {
        if (!/^(\.[\w-]+)+$/.test(selector)) throw new Error(`unsupported selector "${selector}" for view-transition-name ${value}`);
        const classes = selector.slice(1).split(".");
        const count = classLists.filter((list) => classes.every((c) => list.has(c))).length;
        for (let i = 0; i < count; i++) found.push({ name: value, source: `css ${selector}` });
      }
    }
  }
  for (const [, style] of markup.matchAll(/\sstyle="([^"]*)"/g)) {
    for (const [, value] of style.matchAll(NAME_VALUE)) if (value !== "none") found.push({ name: value, source: "style attribute" });
  }
  for (const [, value] of markup.matchAll(/\sdata-vt-name="([^"]*)"/g)) found.push({ name: value, source: "data-vt-name" });
  return found;
}

/** Names used more than once in the page */
export function duplicateNames(html) {
  const counts = new Map();
  for (const { name } of viewTransitionNames(html)) counts.set(name, (counts.get(name) ?? 0) + 1);
  return [...counts].filter(([, n]) => n > 1).map(([name]) => name);
}
