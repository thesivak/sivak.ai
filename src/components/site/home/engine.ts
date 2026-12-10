// The home page's scroll engine: one requestAnimationFrame loop for the whole page. Each scroll-driven part
// subscribes with onFrame or drive(), reads its own position and writes styles straight onto its elements; nothing
// goes through a framework and no CSS transition sits on a property the loop writes. No smooth-scrolling library:
// the page scrolls natively (the site keeps `scroll-behavior: smooth` for in-page links only).
// Reduced motion keeps the mappings (the visitor drives them with the scrollbar), the ambient loops stop.

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Where v sits between a and b, clamped to 0–1: the unit every beat is written in */
export const range = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
export const smoothstep = (t: number) => t * t * (3 - 2 * t);
export const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/** Pointer effects only where there is a real hovering pointer */
export const finePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

type Frame = (time: number) => void;
const subscribers = new Set<Frame>();
let raf = 0;

const loop = (time: number) => {
  subscribers.forEach((fn) => fn(time));
  raf = requestAnimationFrame(loop);
};

/** Start the loop once; later calls do nothing */
export function startScroll() {
  if (!raf) raf = requestAnimationFrame(loop);
}

export function onFrame(fn: Frame) {
  subscribers.add(fn);
  return () => subscribers.delete(fn);
}

/** Progress through a tall section whose child is position: sticky: 0 when the section's top meets the pin's top,
    1 when the pinned child is about to leave. `offset` is the sticky top (the header's height). */
export function pinProgress(el: HTMLElement, offset = 0) {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight;
  const travel = Math.max(1, rect.height - (vh - offset));
  return { p: clamp((offset - rect.top) / travel), rect, vh };
}

/** Run render(p) for one pinned section, only while it is on screen and only when its progress moved. */
export function drive(section: HTMLElement, render: (p: number) => void, offset: () => number = () => 0) {
  let last = -1;
  let force = true;
  window.addEventListener("resize", () => (force = true));
  return onFrame(() => {
    const { p, rect, vh } = pinProgress(section, offset());
    if (rect.bottom < 0 || rect.top > vh) return;
    if (!force && Math.abs(p - last) < 0.00005) return;
    force = false;
    last = p;
    render(p);
  });
}

/** [data-reveal] elements get .is-in the first time they are seen. They are hidden only under html.js (CSS), and a
    fallback shows everything if the observer never fires. */
export function watchReveals(root: ParentNode = document) {
  const targets = [...root.querySelectorAll<HTMLElement>("[data-reveal]")];
  const showAll = () => targets.forEach((el) => el.classList.add("is-in"));
  if (!("IntersectionObserver" in window)) return showAll();
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  targets.forEach((el) => io.observe(el));
}
