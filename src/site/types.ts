// Copy of the 2026 redesign: the home page and the three service pages, one module per language
// (en.ts, cs.ts). Typed here instead of a content collection while the design is still a proposal.
// Since December 2026 the site stands on three equal pillars (the services): the home page is a signpost
// to them, each service page stands on its own.

export type ServiceKey = "ai" | "software" | "security";
/** What the enquiry dialog's "Oblast" field is preset to: a service, or "not sure yet" (src/lib/enquiry/fields.ts → AREAS) */
export type Area = ServiceKey | "unsure";

/** A sample deliverable shown as a document: an agent's permissions, a release report, a test finding.
    Never presented as a client's real output; its caption says what it is. */
export type Sheet = {
  /** What the reader is looking at, e.g. "Example of a finding from a test report" */
  caption: string;
  title: string;
  /** Severity of a security finding; drawn in the redline colour */
  severity?: string;
  rows: [label: string, value: string][];
};

/** `link`: a page with the details, shown after the answer (the FAQPage JSON-LD keeps the answer text only) */
export type Question = { q: string; a: string; link?: Link };
export type Step = { title: string; text: string };
export type Link = { href: string; label: string };
/** A call to action: a button that opens the enquiry dialog (EnquiryButton.astro). The label is stored with the
    enquiry as its source and names it in the notification's subject; `area` presets the dialog's "Oblast" field. */
export type Cta = { label: string; area?: Area };
/** A row of an index: a named offer, what it is and what the client gets. */
export type IndexItem = { title: string; href?: string; text: string; points: string[] };

export type Block =
  | { kind: "compare"; title: string; lead: string; columns: { title: string; text: string; rows: [string, string][]; fit: string }[] }
  | { kind: "points"; title: string; lead?: string; items: { title: string; text: string }[]; link?: Link }
  | { kind: "prose"; title: string; text: string[]; link?: Link };

/** A section of a content page (src/site/pages.ts): the blocks of a service page and the home page's sections. */
export type Section = { id?: string } & (
  | Block
  /** Typical situations in the words a client would use: illustrations, never quotes of a real client */
  | { kind: "voices"; title: string; lead?: string; items: string[] }
  | { kind: "index"; title: string; lead?: string; items: IndexItem[]; link?: Link }
  | { kind: "steps"; title: string; lead?: string; from?: number; items: Step[] }
  | { kind: "work"; title: string; lead: string; columns: [string, string, string]; rows: { name: string; text: string; meta: string }[]; facts: string[]; link?: Link }
  | { kind: "questions"; title: string; items: Question[] }
  /** Who is behind the company: a portrait (4:5, WebP with a JPG fallback, both in public/) next to the text */
  | { kind: "founder"; label: string; title: string; text: string[]; photo: Photo; link?: Link }
  /** What an agent does instead of people, on one routine (AgentGain.astro); every number in it is illustrative */
  | ({ kind: "gain" } & Omit<Gain, "id">)
);

/** What an agent does instead of people, shown on one everyday routine (src/components/site/AgentGain.astro).
    An illustration with no figures: who does each step today (a person) and with an agent; `tag`, `note` and
    `scale` say so. */
export type Gain = {
  id: string;
  title: string;
  lead: string;
  /** The routine, for screen readers: the table's name */
  routine: string;
  /** Names the routine the figure shows */
  tag: string;
  /** The step, today, with an agent */
  columns: [string, string, string];
  person: string;
  agent: string;
  /** Today a person does every step; `withAgent`: who does it with an agent */
  steps: { task: string; withAgent: "agent" | "person" }[];
  /** What it adds up to over a day, in words: no invented figures */
  scale: string;
  note: string;
  /** The same split on other routines: what comes in, what the agent does, what is left to a person */
  more: { title: string; items: { area: string; input: string; agent: string; person: string }[] };
};

/** A photo served from public/: `src` is the WebP, `fallback` the same picture as a JPG; the caption in two lines,
    the name over the role */
export type Photo = { src: string; fallback: string; width: number; height: number; alt: string; caption: { name: string; role: string } };

/** A page outside the three services: the industry pages, how we work, results, about. Czech only, except
    how we work (src/site/pages-en.ts). */
export type Page = {
  path: string;
  /** Short name: navigation, breadcrumb */
  name: string;
  /** The service the page belongs to (the industry pages: AI): the header's button presets it in the dialog */
  area?: ServiceKey;
  /** The page it sits under (the industry pages: /ai-reseni): the breadcrumb, visible and in the JSON-LD */
  parent?: Link;
  metadata: { title: string; description: string };
  title: string;
  lead: string;
  sheet?: Sheet;
  cta: Cta[];
  sections: Section[];
  contact: { title: string; lead: string; cta: Cta[] };
};

export type Service = {
  key: ServiceKey;
  path: string;
  /** Short name: navigation, footer, the home page index */
  name: string;
  metadata: { title: string; description: string };
  title: string;
  lead: string;
  /** The page's call to action (hero, header, contact): opens the dialog with this service preset */
  cta: Cta;
  sheet: Sheet;
  /** The other services' pages: one row each at the bottom of this page */
  summary: string;
  /** Typical situations in a client's words, right under the hero: illustrations, never quotes */
  voices: { id: string; title: string; lead: string; items: string[] };
  offers: { id: string; title: string; lead?: string; items: { title: string; text: string; points: string[] }[] };
  /** The page's own sections, in order, between the offers and the steps (ContentPage's section kinds) */
  blocks: Section[];
  steps: { title: string; lead?: string; from?: number; items: Step[] };
  questions: Question[];
  contact: { title: string; lead: string };
};

export type Site = {
  skipLink: string;
  /** `cta`: the header's button on pages outside the services (on a service page it is the service's own cta) */
  nav: { label: string; home: string; cta: Cta; open: string; close: string };
  langSwitch: { label: string; title: string };
  /** The header and footer links. `covers`: pages the link stands for besides its own, so it is marked as
      current on them too (the AI pillar covers the Czech industry pages) */
  menu: { main: (Link & { covers?: string[] })[]; footerServices: Link[]; footerCompany: Link[] };
  home: {
    metadata: { title: string; description: string };
    hero: {
      /** One sentence per line */
      title: [string, string];
      lead: string;
      cta: Cta;
      /** The second link beside the call to action: how a project runs (the same page as in the menu) */
      secondary: Link;
      /** The decorative drawing beside the hero text (src/components/site/HeroDiagram.astro), aria-hidden: the
          labels beside its three glyphs (AI agents, custom software, cybersecurity) */
      diagram: { agent: string; software: string; security: string };
    };
    /** Right under the hero: the three pillars as equal entries, each described by the client's problem.
        The rows are the services themselves (name, path), `items` gives each its problem and points. */
    paths: { id: string; title: string; lead: string; items: Record<ServiceKey, { text: string; points: string[] }> };
    /** The hero's schematic (src/components/site/HeroConsole.astro): one request through the three pillars, the
        security review last, then live data behind a person's approval. Scrolling drives it beat by beat. */
    console: {
      ariaLabel: string;
      title: string;
      tabsLabel: string;
      /** Under the readout while the hero rests: what scrolling does */
      hint: string;
      /** The readout beside the slogan, one per beat: at rest, the three layers, the approval */
      beats: [string, string, string, string, string];
      /** The console's summary line at rest */
      summary: string;
      layers: {
        ai: { tab: string; tag: string; nodes: [string, string, string]; summary: string };
        software: { tab: string; tag: string; nodes: [string, string, string]; summary: string };
        security: { tab: string; tag: string; checks: [string, string][]; summary: string };
      };
      output: { target: string; status: string; gate: string; summary: string };
    };
    /** Under the hero: the AI page's routine (its "gain" block) drawn as a route while the visitor scrolls. */
    route: {
      title: string;
      lead: string;
      /** "Step" in the readout "Step 03 / 05" */
      step: string;
      /** The stamp on the last step, which stays with a person */
      decides: string;
    };
    /** Two sample deliverables to inspect: the software page's release report (its sheet) with what each check
        means, and a security review before go-live, marked in red. Never presented as a client's real output. */
    exhibits: {
      title: string;
      lead: string;
      release: { eyebrow: string; title: string; text: string; hint: string; done: string; details: string[]; link: Link };
      review: {
        eyebrow: string;
        title: string;
        text: string;
        hint: string;
        caption: string;
        document: string;
        /** The configuration as it was submitted; `finding` = the number of the finding that marks the row */
        rows: { label: string; value: string; finding?: number; fixed?: string }[];
        findings: { title: string; attack: string; fix: string }[];
        status: string;
        legend: string;
        link: Link;
      };
    };
    why: { id: string; title: string; lead?: string; items: { title: string; text: string }[] };
    process: { id: string; title: string; lead: string; steps: Step[]; link?: Link };
    questions: { id: string; title: string; items: Question[] };
    contact: { id: string; title: string; lead: string; cta: Cta[] };
  };
  services: Service[];
  shared: {
    /** The local time readout in the closing band */
    localTime: string;
    questionsTitle: string;
    otherServices: string;
    saveContact: string;
    emailLabel: string;
    phoneLabel: string;
  };
  footer: {
    tagline: string;
    servicesLabel: string;
    companyLabel: string;
    contactLabel: string;
    privacy: string;
    seatLabel: string;
    idLabel: string;
    registry: string;
  };
};
