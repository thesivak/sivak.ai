/* global URL */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { build } from 'esbuild';

const bundle = async (entry) => {
  const out = await build({ entryPoints: [entry], bundle: true, write: false, format: 'esm', platform: 'neutral' });
  return import(`data:text/javascript,${encodeURIComponent(out.outputFiles[0].text)}`);
};
const { SECTION_IDS, PAGE_SECTION_IDS, SHARED_SECTION_IDS, UNPAIRED_SECTION_IDS, MOVED_SECTIONS, LEGACY_SERVICE_ANCHORS, sectionHashIn } = await bundle('src/i18n/sections.ts');
const contentPages = { cs: (await bundle('src/site/pages.ts')).pages, en: (await bundle('src/site/pages-en.ts')).pagesEn };
const sites = { cs: (await bundle('src/site/cs.ts')).cs, en: (await bundle('src/site/en.ts')).en };
// The sections the home page really has (src/components/site/Home.astro renders exactly these ids)
const HOME_KEYS = ['paths', 'why', 'process', 'questions', 'contact'];
const homeSections = (lang) => {
  const h = sites[lang].home;
  return HOME_KEYS.map(key => h[key].id);
};

for (const lang of ['cs', 'en']) {
  const other = lang === 'cs' ? 'en' : 'cs';
  test(`${lang}: every home page section is paired with the other language or listed as unpaired`, () => {
    const paired = SECTION_IDS.map(pair => pair[lang]);
    const unpaired = UNPAIRED_SECTION_IDS[lang];
    assert.equal(new Set([...paired, ...unpaired]).size, paired.length + unpaired.length);
    assert.deepEqual([...paired, ...unpaired].toSorted(), homeSections(lang).toSorted());
    // Home.astro gives each of them an element
    const template = readFileSync(new URL('../src/components/site/Home.astro', import.meta.url), 'utf8');
    for (const key of HOME_KEYS) assert.match(template, new RegExp(`id=\\{h\\.${key}\\.id\\}`), key);
    // The hero's second link is how we work, the same page as in the menu
    assert.equal(sites[lang].home.hero.secondary.href, lang === 'cs' ? '/jak-pracujeme' : '/en/how-we-work');
    assert.ok(sites[lang].menu.main.some(link => link.href === sites[lang].home.hero.secondary.href));
  });
  test(`${lang}: maps every section from either language, including encoded fragments`, () => {
    for (const pair of SECTION_IDS) for (const source of ['cs', 'en']) {
      assert.equal(sectionHashIn(`#${pair[source]}`, lang), `#${pair[lang]}`);
      assert.equal(sectionHashIn('#' + [...pair[source]].map(c => '%' + c.charCodeAt(0).toString(16)).join(''), lang), `#${pair[lang]}`);
    }
    // An id both languages share stays; an unknown or malformed fragment is dropped, not carried to a page without it
    for (const id of SHARED_SECTION_IDS) assert.equal(sectionHashIn(`#${id}`, lang), `#${id}`);
    for (const hash of ['', '#', '#unknown', '#%invalid', '#section-3']) assert.equal(sectionHashIn(hash, lang), '');
  });
  // Regression: "Pro koho" then "English" led to /en#pro-koho, a section the English page does not have
  test(`${lang}: the language switch drops a section the ${lang} page does not have`, () => {
    for (const id of homeSections(other)) {
      const hash = sectionHashIn(`#${id}`, lang);
      assert.ok(hash === '' || homeSections(lang).includes(hash.slice(1)), `#${id} → "${hash}"`);
    }
    for (const id of UNPAIRED_SECTION_IDS[other]) {
      assert.equal(sectionHashIn(`#${id}`, lang), '');
      assert.equal(sectionHashIn('#' + encodeURIComponent(id), lang), '');
    }
    // Its own sections stay
    for (const id of UNPAIRED_SECTION_IDS[lang]) assert.equal(sectionHashIn(`#${id}`, lang), `#${id}`);
  });
}
// The home page sections that moved to the AI page and to how we work (December 2026): an old link is sent on
test('sections that left the home page: an old link in either language goes on to their new place', () => {
  const ai = sites.cs.services.find(service => service.key === 'ai');
  const aiEn = sites.en.services.find(service => service.key === 'ai');
  assert.equal(MOVED_SECTIONS.cs['pro-koho'], '/ai-reseni#pro-koho');
  assert.equal(MOVED_SECTIONS.cs['who-we-work-for'], '/ai-reseni#pro-koho');
  assert.equal(MOVED_SECTIONS.en['pro-koho'], '/en/ai-solutions#who-we-work-for');
  assert.equal(MOVED_SECTIONS.cs['co-nedelame'], '/jak-pracujeme#zasady');
  assert.equal(MOVED_SECTIONS.en['what-we-dont-do'], '/en/how-we-work#principles');
  for (const lang of ['cs', 'en']) {
    for (const target of Object.values(MOVED_SECTIONS[lang])) {
      const [path, id] = target.split('#');
      // The target section exists on that page
      const service = sites[lang].services.find(item => item.path === path);
      const page = Object.values(contentPages[lang]).find(item => item.path === path);
      const ids = service ? service.blocks.map(block => block.id) : page.sections.map(section => section.id);
      assert.ok(ids.includes(id), target);
      // …and is no longer on the home page
      assert.ok(!homeSections(lang).includes(id), id);
    }
  }
  assert.ok(ai.blocks.some(block => block.id === 'co-agent-udela') && aiEn.blocks.some(block => block.id === 'what-an-agent-does'));
  // The header builds the language link with sectionHashIn
  assert.match(readFileSync(new URL('../src/components/site/Header.astro', import.meta.url), 'utf8'), /link\.href = base \+ sectionHashIn\(window\.location\.hash, lang\)/);
});

// The service pages: every section with an id has its twin's id in the other language, in the same place
test('service pages in both languages: their sections map to their twin, both ways', () => {
  sites.cs.services.forEach((service, i) => {
    const twin = sites.en.services[i];
    const ids = {
      cs: [service.voices.id, service.offers.id, ...service.blocks.map(block => block.id)],
      en: [twin.voices.id, twin.offers.id, ...twin.blocks.map(block => block.id)],
    };
    assert.equal(ids.cs.length, ids.en.length, service.path);
    // Every section has an id, and the language switch keeps the reader's place, both ways
    ids.cs.forEach((id, j) => {
      assert.ok(id && ids.en[j], `${service.path}: section ${j} has an id in both languages`);
      assert.equal(sectionHashIn(`#${id}`, 'en'), `#${ids.en[j]}`, `${service.path}: #${id} → en`);
      assert.equal(sectionHashIn(`#${ids.en[j]}`, 'cs'), `#${id}`, `${twin.path}: #${ids.en[j]} → cs`);
    });
  });
});

// Regression: /jak-pracujeme#faze then "English" led to /en/how-we-work#faze, an anchor that page does not have
test('content pages in both languages: every section maps to its twin, both ways', () => {
  const keys = Object.keys(contentPages.en);
  assert.ok(keys.length > 0);
  for (const key of keys) {
    const ids = { cs: contentPages.cs[key].sections.map(section => section.id), en: contentPages.en[key].sections.map(section => section.id) };
    assert.equal(ids.cs.length, ids.en.length, key);
    assert.ok([...ids.cs, ...ids.en].every(Boolean), `${key}: every section has an id`);
    ids.cs.forEach((id, i) => {
      assert.equal(sectionHashIn(`#${id}`, 'en'), `#${ids.en[i]}`, `${key}: #${id} → en`);
      assert.equal(sectionHashIn(`#${ids.en[i]}`, 'cs'), `#${id}`, `${key}: #${ids.en[i]} → cs`);
      assert.equal(sectionHashIn(`#${id}`, 'cs'), `#${id}`);
      assert.equal(sectionHashIn(`#${ids.en[i]}`, 'en'), `#${ids.en[i]}`);
    });
    // The contact section at the end of the page (ContentPage.astro gives it the home page's contact id)
    assert.equal(sectionHashIn(`#${sites.cs.home.contact.id}`, 'en'), `#${sites.en.home.contact.id}`);
    assert.equal(sectionHashIn(`#${sites.en.home.contact.id}`, 'cs'), `#${sites.cs.home.contact.id}`);
  }
  assert.equal(sectionHashIn('#faze', 'en'), '#phases');
  assert.equal(sectionHashIn('#phases', 'cs'), '#faze');
  assert.equal(sectionHashIn('#zasady', 'en'), '#principles');
  assert.equal(sectionHashIn('#principles', 'cs'), '#zasady');
  assert.equal(sectionHashIn('#tri-cesty', 'en'), '#three-paths');
  assert.equal(sectionHashIn('#three-paths', 'cs'), '#tri-cesty');
  // The ids renamed in December 2026 still lead to their section, in either language
  assert.equal(sectionHashIn('#bezpecnostni-proverka', 'en'), '#three-paths');
  assert.equal(sectionHashIn('#security-review', 'cs'), '#tri-cesty');
  assert.equal(sectionHashIn('#case-study', 'cs'), '#z-praxe');
  assert.equal(sectionHashIn('#case-study', 'en'), '#in-practice');
  assert.match(readFileSync(new URL('../src/components/site/ContentPage.astro', import.meta.url), 'utf8'), /RENAMED_SECTION_IDS/);
  // No id is paired twice, and no shared id is also one side of a pair
  const all = [...SECTION_IDS, ...PAGE_SECTION_IDS].flatMap(pair => [pair.cs, pair.en]);
  assert.equal(new Set(all).size, all.length);
  assert.ok(SHARED_SECTION_IDS.every(id => !all.includes(id)));
  // The sections of a Czech-only page have no twin: the fragment is dropped
  for (const id of ['co-slychame', 'startovni-nabidky', 'kde-mizi-penize', 'jak-to-funguje']) assert.equal(sectionHashIn(`#${id}`, 'en'), '');
  // About us and how we measure results have twins since December 2026
  assert.equal(sectionHashIn('#zakladatel', 'en'), '#founder');
  assert.equal(sectionHashIn('#softwarova-firma', 'en'), '#illustrative-scenario');
  // How we protect your data
  assert.equal(sectionHashIn('#pristupy', 'en'), '#access');
  assert.equal(sectionHashIn('#where-data-lives', 'cs'), '#kde-bezi-data');
});

// Exercise the actual inline homepage script without a browser or network.
const { runInNewContext } = await import('node:vm');
const homepage = readFileSync(new URL('../src/components/site/Home.astro', import.meta.url), 'utf8');
const inline = homepage.match(/<script is:inline[^>]*>([\s\S]*?)<\/script>/)[1];
for (const lang of ['cs', 'en']) test(`${lang}: homepage normalizes on load and hashchange without adding history`, () => {
  const source = lang === 'cs' ? 'en' : 'cs';
  const location = { hash: `#${SECTION_IDS[0][source]}`, pathname: lang === 'cs' ? '/' : '/en', search: '?ref=test' };
  const events = {};
  const scrolled = [];
  const replacements = [];
  const history = { state: { retained: true }, replaceState: (state, title, url) => {
    replacements.push({ state, url });
    location.hash = url.slice(url.indexOf('#'));
  } };
  runInNewContext(inline, {
    sectionIds: SECTION_IDS, movedSections: MOVED_SECTIONS[lang], lang, location, history,
    document: { getElementById: id => SECTION_IDS.some(pair => pair[lang] === id) || id === 'main' ? { scrollIntoView: () => scrolled.push(id) } : null },
    window: { addEventListener: (event, callback) => { events[event] = callback; } },
  });
  assert.equal(location.hash, `#${SECTION_IDS[0][lang]}`);
  assert.equal(replacements[0].url, location.pathname + location.search + location.hash);
  assert.equal(replacements[0].state, history.state);
  for (const pair of SECTION_IDS.slice(1)) {
    location.hash = `#${pair[source]}`;
    events.hashchange();
    assert.equal(location.hash, `#${pair[lang]}`);
  }
  assert.deepEqual(scrolled, SECTION_IDS.map(pair => pair[lang]));
  for (const hash of [`#${SECTION_IDS[0][lang]}`, '#main', '#unknown', '#%invalid', '']) {
    location.hash = hash;
    events.hashchange();
    assert.equal(location.hash, hash);
  }
  assert.equal(replacements.length, SECTION_IDS.length);
  // A section that moved to another page: the page is replaced (no history entry), the query string kept
  const replaced = [];
  location.replace = (url) => replaced.push(url);
  location.hash = lang === 'cs' ? '#pro-koho' : '#who-we-work-for';
  events.hashchange();
  assert.deepEqual(replaced, [lang === 'cs' ? '/ai-reseni?ref=test#pro-koho' : '/en/ai-solutions?ref=test#who-we-work-for']);
});

// The heading ids the service pages had before December 2026: each lands on a section that exists, in both languages
test('service pages: old heading links (#offers-title, #block-N-title) land on the section that holds them now', () => {
  for (const lang of ['cs', 'en']) {
    for (const service of sites[lang].services) {
      const ids = [service.voices.id, service.offers.id, ...service.blocks.map(block => block.id)];
      const map = LEGACY_SERVICE_ANCHORS[service.key];
      assert.ok(map['offers-title'] && map['block-0-title'], service.path);
      for (const [old, target] of Object.entries(map)) {
        assert.ok(ids.includes(target[lang]), `${service.path}#${old} → #${target[lang]}`);
        assert.ok(!ids.includes(old), `${old} is no longer an id on ${service.path}`);
      }
    }
  }
  // The page runs it
  const template = readFileSync(new URL('../src/components/site/ServicePage.astro', import.meta.url), 'utf8');
  assert.match(template, /define:vars=\{\{ legacy \}\}/);
  assert.match(template, /history\.replaceState\(history\.state, "", location\.pathname \+ location\.search \+ "#" \+ legacy\[id\]\)/);
});
