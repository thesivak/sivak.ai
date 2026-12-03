// Navigation between pages: instant (prerendered on intent) and with a short view transition. The site stays
// multi-page on purpose (no client router): every page loads on its own, with its own scripts, Turnstile
// and analytics. Document.astro puts all three snippets into every page; the CSS is in site.css.

/**
 * Speculation Rules (Chromium): a page is prerendered when the visitor shows intent to open it. `moderate`:
 * a 200 ms hover or pointerdown on desktop, viewport heuristics on mobile. Only this site's own HTML pages:
 * no /api/* (the enquiry endpoint), no file (".vcf" contact cards and anything else with an extension; the
 * pages themselves have none), no query string, no link to this page's own sections, nothing that opens
 * elsewhere or downloads, and not the language switch, whose click stores the choice the other page reads
 * (language-hint.ts). Other origins, mailto: and tel: never match "/*".
 * Browsers without the API get Astro's hover prefetch instead (astro.config.mjs, the same opt-out attribute).
 * Google Analytics is prerender-aware: gtag.js holds the page_view until the page is shown.
 */
export const SPECULATION_RULES = {
  prerender: [
    {
      where: {
        and: [
          { href_matches: "/*" },
          { not: { href_matches: "/api/*" } },
          { not: { href_matches: "/*.*" } },
          { not: { selector_matches: "[href*='?'], [href^='#'], [target], [download], [data-lang-switch], [data-astro-prefetch='false']" } },
        ],
      },
      eagerness: "moderate",
    },
  ],
};

/**
 * A choice made on this page (cookies, the language suggestion closed) is read by every page when it loads.
 * A page prerendered before the choice would show the banner again or run analytics on the old consent, so
 * the choice cancels those prerenders: removing the rules cancels what they started, and put back on the next
 * task they only act on a new hover, which prerenders the page with the choice in place.
 */
export const SPECULATION_REFRESH_SNIPPET = `
      document.addEventListener('click', function (e) {
        var target = e.target;
        if (!target || !target.closest || !target.closest('[data-cc="accept"], [data-cc="reject"], [data-cc="save"], [data-hint-close]')) return;
        document.querySelectorAll('script[type="speculationrules"]').forEach(function (rules) {
          var parent = rules.parentNode, next = rules.nextSibling;
          rules.remove();
          setTimeout(function () { parent.insertBefore(rules, next); }, 0);
        });
      });
    `;

/**
 * The pillar morph. Each pillar's heading carries `data-vt-name="pillar-<service key>"`: the service page's
 * <h1>, and the rows that link to the pillar (home page, "other services"). A name is given only for the
 * navigation in progress, and only to a heading that is on screen: the <h1> of the page left or arrived on,
 * and the row whose link leads to the other page. So the clicked row grows into the next page's title (and
 * back), while rows elsewhere on the page never fly in from off screen. A page names each pillar once at
 * most, so view-transition-name stays unique. With the mobile menu or the enquiry dialog open there is no
 * transition at all. In a <head> script so that `pagereveal` is caught before the first frame.
 */
export const PAGE_TRANSITION_SNIPPET = `
      (function () {
        function path(url) { try { return new URL(url, location.href).pathname; } catch (e) { return null; } }
        function onScreen(el) { var r = el.getBoundingClientRect(); return r.height > 0 && r.bottom > 0 && r.top < innerHeight; }
        function clear() { document.querySelectorAll('[data-vt-name]').forEach(function (el) { el.style.viewTransitionName = ''; }); }
        function name(other) {
          clear();
          var target = path(other);
          document.querySelectorAll('[data-vt-name]').forEach(function (el) {
            var link = el.querySelector('a[href]');
            if ((link ? path(link.href) === target : true) && onScreen(el)) el.style.viewTransitionName = el.getAttribute('data-vt-name');
          });
        }
        addEventListener('pageswap', function (e) {
          if (!e.viewTransition) return;
          if (document.querySelector('.top.is-open, .enq[open]')) { e.viewTransition.skipTransition(); return; }
          if (e.activation && e.activation.entry) name(e.activation.entry.url);
        });
        addEventListener('pagereveal', function (e) {
          clear();
          var from = e.viewTransition && window.navigation && navigation.activation && navigation.activation.from;
          if (!from || !from.url) return;
          name(from.url);
          e.viewTransition.finished.finally(clear);
        });
      })();
    `;
