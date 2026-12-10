// The home page's moving parts, all on the one loop in engine.ts.
//   Hero stage   the scrollbar drives one request through the console: AI agents, custom software, the crimson
//                security sweep, then a person's approval seal; the readout beside the slogan names the beat.
//   Route stage  the scroll moment: one order's route is drawn in navy ink from the emailed PDF through the agent's
//                steps and stops at the step a person signs off.
//   The rest     reveals, the other routines' tabs, the red-pen findings, the closing band's light and its
//                local time.
import { clamp, drive, easeOutCubic, lerp, range, reducedMotion, smoothstep, startScroll, watchReveals } from "./engine";

const header = document.querySelector<HTMLElement>("[data-site-header]");
const headerOffset = () => header?.offsetHeight ?? 0;
const SVG = "http://www.w3.org/2000/svg";
// Short windows do not pin the route; short, narrow or portrait windows and reduced motion do not pin the hero
// (home.css has the same queries)
const unpinned = window.matchMedia("(max-height: 599px)");
const unpinnedHero = window.matchMedia("(max-height: 599px), (max-width: 1079px), (orientation: portrait), (prefers-reduced-motion: reduce)");

startScroll();
watchReveals();

// ——— Hero stage: one request through three layers ———
// 0.00–0.14  rest: the whole console readable, the rider waits at the top of the bus
// 0.14–0.40  beat 1: the bus draws into AI agents, the layer lifts, a trace runs across its three chips
// 0.40–0.64  beat 2: on into custom software (AI settles with a tick), the trace ends on the browser test's check
// 0.64–0.86  beat 3: the bus turns crimson in the security layer; a scanline sweeps and locks the three checks
// 0.86–1.00  beat 4: the signal reaches the ink output rail and the approval seal is set
const BEATS = [0, 0.14, 0.4, 0.64, 0.86] as const;
/** Where each tab sends the scrollbar: the end of its beat, so the layer is seen finished */
const TAB_TARGET: Record<string, number> = { ai: 0.385, software: 0.625, security: 0.845 };

const hero = document.querySelector<HTMLElement>('[data-stage="hero"]');
const consoleEl = hero?.querySelector<HTMLElement>("[data-hero-console]");
if (hero && consoleEl) {
  const grid = hero.querySelector<HTMLElement>("[data-hero-grid]");
  const readoutBeat = hero.querySelector<HTMLElement>("[data-readout-beat]");
  const segments = [...hero.querySelectorAll<HTMLElement>(".readout-rail span")];
  const readout = hero.querySelector<HTMLElement>("[data-readout]");
  const beatNames = readoutBeat ? JSON.parse(readoutBeat.dataset.beats ?? "[]") as string[] : [];

  const stack = consoleEl.querySelector<HTMLElement>(".hc-stack")!;
  const bus = consoleEl.querySelector<SVGSVGElement>(".hc-bus")!;
  const track = bus.querySelector<SVGLineElement>(".hc-bus-track")!;
  const busInk = bus.querySelector<SVGLineElement>('[data-bus="ink"]')!;
  const busRed = bus.querySelector<SVGLineElement>('[data-bus="red"]')!;
  const busOut = bus.querySelector<SVGLineElement>('[data-bus="out"]')!;
  const busNodes = bus.querySelector<SVGGElement>("[data-bus-nodes]")!;
  const rider = bus.querySelector<SVGGElement>("[data-bus-rider]")!;
  const tabs = [...consoleEl.querySelectorAll<HTMLButtonElement>("[data-console-tab]")];
  const layers = [...consoleEl.querySelectorAll<HTMLElement>("[data-console-layer]")];
  const [layerAi, layerSw, layerSec, layerOut] = layers;
  const summary = consoleEl.querySelector<HTMLElement>("[data-console-summary]");
  const flows = [layerAi, layerSw].map((layer) => {
    const flow = layer.querySelector<HTMLElement>("[data-trace]")!;
    return { flow, trace: flow.querySelector<HTMLElement>(".hl-trace")!, chips: [...flow.querySelectorAll<HTMLElement>("[data-chip]")], at: [] as number[] };
  });
  const checksBox = layerSec.querySelector<HTMLElement>("[data-checks]")!;
  const checks = [...checksBox.querySelectorAll<HTMLElement>("[data-check]")];
  const scan = checksBox.querySelector<HTMLElement>("[data-scan]")!;
  const seal = layerOut.querySelector<HTMLElement>("[data-seal]")!;
  let checkAt: number[] = [];
  // The bus's stops, in the stack's pixels: the head of each layer, the foot of the security layer, the output
  let geo = { top: 6, ai: 0, sw: 0, sec: 0, secEnd: 0, out: 0, h: 0 };
  let beat = -1;
  let focus: string | null = null;
  let lastP = 0;
  let stamped = false;

  const measure = () => {
    const box = stack.getBoundingClientRect();
    const head = (el: HTMLElement) => el.getBoundingClientRect().top - box.top + 21;
    const sec = layerSec.getBoundingClientRect();
    const out = layerOut.getBoundingClientRect();
    geo = { top: 6, ai: head(layerAi), sw: head(layerSw), sec: head(layerSec), secEnd: sec.bottom - box.top, out: out.top - box.top + out.height / 2, h: box.height };
    bus.setAttribute("viewBox", `0 0 28 ${Math.round(geo.h)}`);
    bus.style.height = `${geo.h}px`;
    track.setAttribute("y1", String(geo.top));
    track.setAttribute("y2", geo.out.toFixed(1));
    busNodes.replaceChildren();
    for (const [y, kind] of [[geo.ai, ""], [geo.sw, ""], [geo.sec, "red"], [geo.out, "out"]] as const) {
      const dot = document.createElementNS(SVG, "circle");
      dot.setAttribute("cx", "14");
      dot.setAttribute("cy", y.toFixed(1));
      dot.setAttribute("r", "4");
      if (kind) dot.classList.add(`hc-node-${kind}`);
      busNodes.appendChild(dot);
    }
    // Where along each trace its chips sit, and where along the sweep each check sits (0–1)
    for (const f of flows) {
      const fb = f.flow.getBoundingClientRect();
      const last = f.chips.at(-1)!.getBoundingClientRect();
      const width = Math.max(1, last.right - fb.left);
      f.trace.style.width = `${width}px`;
      f.at = f.chips.map((chip) => {
        const r = chip.getBoundingClientRect();
        return clamp((r.left - fb.left + r.width * 0.5) / width);
      });
    }
    const cb = checksBox.getBoundingClientRect();
    checkAt = checks.map((check) => {
      const r = check.getBoundingClientRect();
      return clamp((r.left - cb.left + r.width * 0.6) / cb.width);
    });
    render(lastP);
  };

  const setSummary = (key: string | null) => {
    if (!summary) return;
    const layer = layers.find((item) => item.dataset.consoleLayer === key);
    summary.textContent = layer?.dataset.summary ?? summary.dataset.default ?? "";
  };

  const setBeat = (b: number) => {
    if (b === beat) return;
    beat = b;
    consoleEl.dataset.beat = String(b);
    layers.forEach((layer, i) => {
      layer.classList.toggle("is-active", i + 1 === b);
      layer.classList.toggle("is-done", i + 1 < b);
      layer.classList.toggle("is-ahead", b > 0 && i + 1 > b);
    });
    tabs.forEach((tab, i) => tab.setAttribute("aria-pressed", String(i + 1 === b)));
    if (readoutBeat) readoutBeat.textContent = beatNames[b] ?? "";
    readout?.classList.toggle("is-resting", b === 0);
    if (!focus) setSummary(b === 0 ? null : layers[b - 1].dataset.consoleLayer!);
  };

  const render = (scroll: number) => {
    lastP = scroll;
    const pinned = !unpinnedHero.matches;
    const p = pinned ? scroll : 1;
    setBeat(p >= BEATS[4] ? 4 : p >= BEATS[3] ? 3 : p >= BEATS[2] ? 2 : p >= BEATS[1] ? 1 : 0);

    // The signal on the bus: down to a layer at the start of its beat, then it holds there
    const legs: [number, number, number, number][] = [
      [0.14, 0.22, geo.top, geo.ai],
      [0.4, 0.47, geo.ai, geo.sw],
      [0.64, 0.7, geo.sw, geo.sec],
      [0.86, 0.92, geo.secEnd, geo.out],
    ];
    let y = geo.top;
    for (const [a, b, from, to] of legs) if (p >= a) y = lerp(from, to, easeOutCubic(range(p, a, b)));
    // Inside the security beat the signal carries on through the layer with the scan
    if (p >= 0.7 && p < 0.86) y = lerp(geo.sec, geo.secEnd, smoothstep(range(p, 0.7, 0.85)));
    if (p >= 0.85 && p < 0.86) y = geo.secEnd;
    busInk.setAttribute("y1", String(geo.top));
    busInk.setAttribute("y2", Math.min(y, geo.sec).toFixed(1));
    busRed.setAttribute("y1", geo.sec.toFixed(1));
    busRed.setAttribute("y2", clamp(y, geo.sec, geo.secEnd).toFixed(1));
    busRed.style.opacity = y > geo.sec + 0.5 ? "1" : "0";
    busOut.setAttribute("y1", geo.secEnd.toFixed(1));
    busOut.setAttribute("y2", Math.max(y, geo.secEnd).toFixed(1));
    busOut.style.opacity = y > geo.secEnd + 0.5 ? "1" : "0";
    rider.setAttribute("transform", `translate(14 ${y.toFixed(1)})`);
    rider.classList.toggle("is-red", y >= geo.sec - 0.5 && y <= geo.secEnd + 0.5 && p < 0.92);

    // The traces across the AI and software chips
    const traceT = [range(p, 0.21, 0.38), range(p, 0.47, 0.62)];
    flows.forEach((f, i) => {
      const t = traceT[i];
      f.trace.style.transform = `scaleX(${t.toFixed(4)})`;
      f.chips.forEach((chip, j) => chip.classList.toggle("is-lit", t > 0 && t >= f.at[j] - 0.001));
    });

    // The crimson sweep across the three security checks; each locks as the line passes it
    const sweep = range(p, 0.69, 0.84);
    scan.style.transform = `translate3d(${(sweep * 100).toFixed(2)}%, 0, 0)`;
    scan.style.opacity = sweep > 0 && sweep < 1 ? "1" : "0";
    checks.forEach((check, j) => check.classList.toggle("is-locked", p >= 0.69 && sweep >= checkAt[j]));

    // The approval seal settles in: set from a little larger, then pressed home
    const q = easeOutCubic(range(p, 0.915, 0.965));
    seal.style.transform = `scale(${lerp(1.28, 1, q).toFixed(4)}) rotate(${lerp(-5, -2, q).toFixed(2)}deg)`;
    seal.style.opacity = lerp(0.4, 1, q).toFixed(3);
    const sealed = q >= 1;
    if (sealed !== stamped) {
      stamped = sealed;
      seal.classList.toggle("is-sealed", sealed);
    }

    // The active layer lifts off the sheet for its beat and settles back once it is done
    layers.slice(0, 3).forEach((layer, i) => {
      const a = BEATS[i + 1];
      const b = BEATS[i + 2];
      const lift = pinned ? smoothstep(range(p, a, a + 0.04)) * (1 - smoothstep(range(p, b - 0.03, b))) : 0;
      layer.style.transform = `translate3d(${(lift * 6).toFixed(2)}px, ${(-lift * 4).toFixed(2)}px, 0)`;
    });

    // The readout's four segments fill with their beats; the grid drifts a little behind the instrument
    segments.forEach((segment, i) => (segment.style.transform = `scaleX(${range(p, BEATS[i + 1], i < 3 ? BEATS[i + 2] : 1).toFixed(4)})`));
    if (grid) grid.style.transform = `translate3d(0, ${(-p * 48).toFixed(2)}px, 0)`;
  };

  // A tab sends the scrollbar to the end of its beat on a pinned hero; elsewhere it focuses the layer in place
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.consoleTab!;
      if (!unpinnedHero.matches) {
        const vh = window.innerHeight;
        const offset = headerOffset();
        const travel = Math.max(1, hero.offsetHeight - (vh - offset));
        const top = hero.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: top + travel * TAB_TARGET[key], behavior: reducedMotion() ? "auto" : "smooth" });
        return;
      }
      focus = focus === key ? null : key;
      layers.forEach((layer) => layer.classList.toggle("is-focus", layer.dataset.consoleLayer === focus));
      tabs.forEach((item) => item.setAttribute("aria-pressed", String(item.dataset.consoleTab === focus)));
      consoleEl.dataset.focus = focus ?? "";
      setSummary(focus);
    });
  });
  unpinnedHero.addEventListener("change", () => {
    focus = null;
    consoleEl.dataset.focus = "";
    layers.forEach((layer) => layer.classList.remove("is-focus"));
    beat = -1;
    measure();
  });

  hero.classList.add("is-live");
  new ResizeObserver(measure).observe(stack);
  document.fonts?.ready.then(measure);
  measure();
  drive(hero, render, headerOffset);
}

// ——— Route stage: the order's route draws itself ———
const route = document.querySelector<HTMLElement>('[data-stage="route"]');
if (route) {
  const sheet = route.querySelector<HTMLElement>(".route-sheet")!;
  const svg = route.querySelector<SVGSVGElement>(".route-svg")!;
  const ghost = svg.querySelector<SVGGElement>(".route-ghost")!;
  const ink = svg.querySelector<SVGGElement>(".route-ink")!;
  const nodes = svg.querySelector<SVGGElement>(".route-nodes")!;
  const rider = svg.querySelector<SVGGElement>(".route-rider")!;
  const steps = [...route.querySelectorAll<HTMLElement>(".route-step")];
  const bars = [...route.querySelectorAll<HTMLElement>(".route-bars li")];
  const count = route.querySelector<HTMLElement>("[data-route-count]");
  const now = route.querySelector<HTMLElement>("[data-route-now]");
  const who = route.querySelector<HTMLElement>("[data-route-who]");
  // 0.06–0.84  the route draws, one leg per step; the rest holds on the person's stamp
  const WINDOW: [number, number] = [0.06, 0.84];
  let legs: SVGPathElement[] = [];
  let current = -1;
  let lastP = 0;

  // One elbow leg from the foot of a step to the head of the next, drawn like a connector on a technical drawing
  const leg = (x1: number, y1: number, x2: number, y2: number) => {
    const ym = (y1 + y2) / 2;
    const dir = Math.sign(x2 - x1) || 1;
    const r = Math.min(10, Math.abs(x2 - x1) / 2, (y2 - y1) / 2);
    if (Math.abs(x2 - x1) < 1) return `M${x1} ${y1}V${y2}`;
    return `M${x1} ${y1}V${ym - r}Q${x1} ${ym} ${x1 + dir * r} ${ym}H${x2 - dir * r}Q${x2} ${ym} ${x2} ${ym + r}V${y2}`;
  };

  const build = () => {
    const box = sheet.getBoundingClientRect();
    svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
    const anchors = steps.map((step) => {
      const r = step.getBoundingClientRect();
      const x = Math.round(r.left - box.left + r.width / 2);
      return { x, top: Math.round(r.top - box.top), bottom: Math.round(r.bottom - box.top) };
    });
    ghost.replaceChildren();
    ink.replaceChildren();
    nodes.replaceChildren();
    legs = anchors.slice(1).map((to, i) => {
      const from = anchors[i];
      const d = leg(from.x, from.bottom, to.x, to.top);
      const g = document.createElementNS(SVG, "path");
      g.setAttribute("d", d);
      ghost.appendChild(g);
      const path = document.createElementNS(SVG, "path");
      path.setAttribute("d", d);
      path.setAttribute("pathLength", "1");
      ink.appendChild(path);
      for (const [x, y] of [[from.x, from.bottom], [to.x, to.top]]) {
        const dot = document.createElementNS(SVG, "circle");
        dot.setAttribute("cx", String(x));
        dot.setAttribute("cy", String(y));
        dot.setAttribute("r", "3.5");
        nodes.appendChild(dot);
      }
      return path;
    });
    render(lastP);
  };

  const render = (scroll: number) => {
    lastP = scroll;
    const p = unpinned.matches ? 1 : scroll;
    const n = steps.length;
    const u = range(p, ...WINDOW) * (n - 1);
    const active = clamp(Math.floor(u + 0.04), 0, n - 1);
    legs.forEach((path, i) => {
      const k = clamp(u - i);
      path.style.strokeDashoffset = (1 - k).toFixed(4);
      if (i === Math.min(Math.floor(u), legs.length - 1)) {
        const point = path.getPointAtLength(path.getTotalLength() * k);
        rider.setAttribute("transform", `translate(${point.x.toFixed(1)} ${point.y.toFixed(1)})`);
      }
    });
    if (active !== current) {
      current = active;
      steps.forEach((step, i) => {
        step.classList.toggle("is-reached", i <= active);
        step.classList.toggle("is-active", i === active);
      });
      bars.forEach((bar, i) => bar.classList.toggle("is-on", i <= active));
      route.classList.toggle("is-done", active === n - 1);
      if (count) count.textContent = String(active + 1).padStart(2, "0");
      const step = steps[active];
      if (now) now.textContent = step.querySelector(".route-task")?.textContent ?? "";
      if (who) {
        who.textContent = step.querySelector(".route-who")?.textContent ?? "";
        who.dataset.who = step.dataset.who;
      }
    }
  };

  route.classList.add("is-live");
  new ResizeObserver(build).observe(sheet);
  document.fonts?.ready.then(build);
  drive(route, render, headerOffset);
}

// ——— The other routines: tabs (without script every routine is shown, one after another) ———
document.querySelectorAll<HTMLElement>("[data-tabs]").forEach((root) => {
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panels = [...root.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
  const select = (index: number, focus = false) => {
    tabs.forEach((tab, i) => {
      const on = i === index;
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      panels[i].hidden = !on;
    });
    if (focus) tabs[index].focus();
  };
  root.querySelector<HTMLElement>('[role="tablist"]')!.hidden = false;
  root.classList.add("is-tabbed");
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => select(i));
    tab.addEventListener("keydown", (e) => {
      const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (step) select((i + step + tabs.length) % tabs.length, true);
      else if (e.key === "Home") select(0, true);
      else if (e.key === "End") select(tabs.length - 1, true);
    });
  });
  select(0);
});

// ——— The red-pen review: a finding, pointed at or chosen, lights its mark on the document ———
document.querySelectorAll<HTMLElement>("[data-review]").forEach((review) => {
  const findings = [...review.querySelectorAll<HTMLButtonElement>("[data-finding]")];
  const set = (n: string) => {
    review.dataset.active = n;
    findings.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.finding === n)));
  };
  findings.forEach((button) => {
    button.addEventListener("click", () => set(review.dataset.active === button.dataset.finding ? "" : button.dataset.finding!));
    button.addEventListener("pointerenter", () => (review.dataset.hover = button.dataset.finding));
    button.addEventListener("pointerleave", () => delete review.dataset.hover);
  });
});
