// @ts-check
import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import { satteri } from "@astrojs/markdown-satteri";

// Content pages are prerendered to static HTML and served from Cloudflare's asset store.
// Only the enquiry API (POST /api/poptavka) runs on the Worker (`export const prerender = false`).
// The language redirect on "/" lives in src/worker.ts, in front of the static assets.

export default defineConfig({
  site: "https://www.sivak.ai",
  output: "static",
  // "/en" and "/o-nas", never "/en/": pages are written as en.html, o-nas.html…
  trailingSlash: "never",
  // CSS inline in every page: no render-blocking stylesheet request (about 10 kB gzipped per page)
  build: { format: "file", inlineStylesheets: "always" },
  adapter: cloudflare({ imageService: "passthrough" }),
  // No Astro sessions: they would provision a KV namespace the site does not need
  session: false,
  markdown: {
    // Keep the copy exactly as written: no curly-quote rewriting
    processor: satteri({ features: { smartPunctuation: false } }),
  },
  devToolbar: { enabled: false },
  // Hover prefetch for browsers without the Speculation Rules API (Safari, Firefox); Chromium prerenders the
  // same links instead (src/lib/navigation.ts). Astro only fetches same-origin pages other than the current
  // one; the vCard links opt out with data-astro-prefetch="false".
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
});
