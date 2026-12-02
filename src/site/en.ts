import {
  CASE,
  CONTROL,
  CTA_ENQUIRY,
  CTA_ESTIMATE,
  CTA_SECURITY,
  CTA_SOFTWARE,
  DEPLOYMENT,
  HOME_STARTERS,
  HOW_WE_WORK_PATH,
  INDUSTRIES,
  LADDER,
  LADDER_LEAD,
  METHOD,
  PROCESS,
  Q,
  ROLES,
} from "./en-offer";
import type { Section, Site } from "./types";

// English copy, the twin of cs.ts: since December 2026 the site stands on three equal pillars (AI solutions,
// custom software, cybersecurity), the home page is a signpost to them by the client's problem and every
// service page stands on its own. For mid-sized companies, not only manufacturers and not only in Czechia.
// Content rules as in cs.ts: "we", but nothing we cannot back up; no names but Mirek Sivák's on /o-nas (Czech
// only), no headcounts or client counts, no certificates, prices, guaranteed response times or SLAs, no client
// names. Sample deliverables are always labelled as illustrations. Roles describe the way we work, not a team.
// The industry pages, results and the founder's page are in Czech only; "how we work" and "how we protect
// your data" are in pages-en.ts.

const HOW_WE_WORK = { href: HOW_WE_WORK_PATH, label: "How we work: from estimate to operation" };

/** What an agent does instead of your people, shown on one routine (AgentGain.astro). Every number is illustrative. */
const GAIN: Section = {
  kind: "gain",
  id: "what-an-agent-does",
  title: "What an agent does instead of your people",
  lead: "Shown on one everyday routine: an order arrives by email as a PDF and has to end up in the ERP. The agent takes over the retyping and the looking up. Your person is left with checking and confirming.",
  routine: "An order from email to the ERP: who does which step",
  tag: "Illustrative example: one order from an email",
  columns: ["Step", "Today", "With an agent"],
  person: "Person",
  agent: "Agent",
  unit: "min",
  steps: [
    { task: "Read the email and open the order PDF", before: 3 },
    { task: "Look up the customer and their prices", before: 6 },
    { task: "Retype the items into the ERP", before: 13 },
    { task: "Check stock and the delivery date", before: 5 },
    { task: "Check and confirm the order", before: 3, after: 2 },
  ],
  total: "a person's time per order",
  scale: "At 20 orders a day, that is roughly 9 hours of work a day your people no longer do by hand. An illustrative calculation.",
  note: "The numbers are illustrative. We measure the real times in your company in the payback estimate.",
  more: {
    title: "The same split works in other routines",
    items: [
      { area: "Accounting", input: "A supplier invoice as a PDF", agent: "Matches it to the order and the goods receipt in the ERP and flags differences.", person: "Approves the booking." },
      { area: "Customer support", input: "A new customer request", agent: "Reads the customer's history, checks the data and drafts a reply.", person: "Edits and sends the reply." },
      { area: "Sales", input: "A request for a quote by email", agent: "Drafts a quote from the price list and similar past orders.", person: "Checks and sends the quote." },
      { area: "E-shop", input: "A price list from a supplier", agent: "Fills in the parameters and prepares the product pages.", person: "Publishes the pages." },
    ],
  },
};

/** Sample deliverables. They are illustrations (templates) and the page says so on each; not output from a client project. */
const SHEET_AGENT = {
  caption: "Example of an agent's permissions",
  title: "Agent: order intake",
  rows: [
    ["Inbox orders@", "Read"],
    ["ERP", "Read, draft orders"],
    ["Confirmed by", "Sales administrator"],
    ["Passwords", "Managed by the system"],
    ["Log", "Every step"],
  ] as [string, string][],
};
const SHEET_RELEASE = {
  caption: "Example of a release report",
  title: "Release 4.12",
  rows: [
    ["Spec and code changes", "6 criteria reviewed"],
    ["Test in a real browser", "6 of 6 passed"],
    ["Evidence", "Video and screenshots saved"],
    ["Code review", "Approved"],
    ["Security check", "No open findings"],
    ["Deployment", "Approved by a person"],
  ] as [string, string][],
};
const SHEET_FINDING_AI = {
  caption: "Example of a finding from a test report",
  title: "F-03 Agent follows instructions hidden in an email",
  severity: "High",
  rows: [
    ["Target", "Order intake agent, shared inbox"],
    ["Attack", "An incoming email carries hidden instructions. The agent reads them as a task."],
    ["Business impact", "Price lists and customer data from the ERP can leave the company"],
    ["Fix", "Treat email content as data, limit the agent's ERP access, approve outgoing mail"],
    ["Retest", "Passed after the fix"],
  ] as [string, string][],
};

export const en: Site = {
  skipLink: "Skip to content",
  nav: {
    label: "Main navigation",
    home: "sivak.ai, home",
    work: "Our work",
    process: "How we work",
    contact: "Contact",
    cta: CTA_ENQUIRY,
    open: "Open menu",
    close: "Close menu",
  },
  langSwitch: { label: "Česky", title: "Přepnout do češtiny" },
  // The three pillars first, as in Czech
  menu: {
    main: [
      { href: "/en/ai-solutions", label: "AI solutions" },
      { href: "/en/software-development", label: "Custom software" },
      { href: "/en/security", label: "Cybersecurity" },
      { href: HOW_WE_WORK_PATH, label: "How we work" },
      { href: "/en#contact", label: "Contact" },
    ],
    footerServices: [
      { href: "/en/ai-solutions", label: "AI solutions" },
      { href: "/en/software-development", label: "Custom software" },
      { href: "/en/security", label: "Cybersecurity" },
    ],
    footerCompany: [
      { href: HOW_WE_WORK_PATH, label: "How we work" },
      { href: "/en/trust", label: "How we protect your data" },
    ],
  },
  home: {
    metadata: {
      title: "AI solutions, custom software, cybersecurity | sivak.ai",
      description:
        "AI agents and automation, custom software development and cybersecurity for mid-sized companies. Start with whatever holds your company back the most.",
    },
    hero: {
      title: ["We build software and AI that take work off your team’s hands.", "And we test your systems before an attacker does."],
      lead: "AI agents and automation, custom software development and cybersecurity for mid-sized companies. You can start with any one of them. We agree the scope and deliverables in writing before we begin.",
      cta: CTA_ENQUIRY,
      secondary: { href: "#what-we-do", label: "Choose an area" },
    },
    paths: {
      id: "what-we-do",
      title: "What brings you here",
      lead: "Three areas, each with an offer of its own. Pick the one that matches what you are dealing with today.",
      items: {
        ai: {
          text: "Are people retyping orders, matching invoices or hunting for information across several systems? An AI agent or an automation takes that work over. Your person still makes the call.",
          points: ["AI agents on your team", "Automation between systems", "AI over company data"],
        },
        software: {
          text: "Does off-the-shelf software force you to work its way, or does the real work end up in spreadsheets? We design and build the CRM, internal system, e-shop or portal around how your people actually work.",
          points: ["CRM and internal systems", "E-shops and portals", "ERP integration and software takeover"],
        },
        security: {
          text: "Don't know how far an attacker would get, or does your bank or a major customer want proof of your security? We test applications, infrastructure and people, and rank the fixes by their impact on operations.",
          points: ["Security review", "Penetration tests", "Protection against AI-driven attacks"],
        },
      },
    },
    samples: {
      id: "samples",
      title: "What you get",
      lead: "Three templates of the deliverables you get from us. They are illustrations, not output from a client project.",
      items: {
        ai: {
          title: "An agent's permissions",
          text: "Before an agent starts work, you know what it can access and who approves what it does.",
          sheet: SHEET_AGENT,
          link: "More about AI solutions",
        },
        software: {
          title: "A release report",
          text: "For every new release you see what changed, what was tested and who approved the deployment.",
          sheet: SHEET_RELEASE,
          link: "More about custom software",
        },
        security: {
          title: "A finding from a test report",
          text: "Each finding sets out the business impact, the recommended fix and the result of the retest.",
          sheet: SHEET_FINDING_AI,
          link: "More about cybersecurity",
        },
      },
    },
    why: {
      id: "why-sivak-ai",
      title: "Why one company for all three",
      lead: "Software and AI agents both get access to your data. That is why development and security are not two separate jobs for us.",
      items: [
        {
          title: "We test what we build",
          text: "Before the software or agents we deliver go near live data, we test their security ourselves. We look for weak points before launch, not after an incident.",
        },
        {
          title: "One partner from brief to operation",
          text: "Design, development, security review and operation can all come from one company. You don't have to coordinate several suppliers.",
        },
        {
          title: "Start with what hurts",
          text: "Each area stands on its own. You can start with one problem in any of them and add another area only when it makes sense.",
        },
      ],
    },
    process: {
      id: "process",
      title: "How working with us goes",
      lead: "The same framework for AI, software and security. At the end of each step, you decide whether to go on.",
      steps: PROCESS,
      link: { href: HOW_WE_WORK_PATH, label: "How we work in each area" },
    },
    roles: {
      ...ROLES,
      link: { href: "/en/trust", label: "How we protect your data and access" },
    },
    questions: {
      id: "faq",
      title: "What companies ask before we start",
      items: [
        { q: "Can we start with just one area?", a: "Yes. Each area has an offer of its own. You can order just an AI agent, just custom software or just a security review." },
        { q: "Do you work alongside our IT team and current suppliers?", a: "Yes. We work alongside your IT team and current suppliers and hand them our documentation and findings." },
        { q: "Where will the systems and data run?", a: "In the cloud or on your own servers. AI agents can also run on your own hardware with local models that work without internet access." },
        { q: "How much does it cost?", a: "It depends on the scope. You know the price and the scope before you commit to anything. The AI payback estimate is free." },
        { q: "How do you handle our data and access?", a: "We only ask for access to what the work needs. Passwords and sensitive documents are shared in a secure way we agree on, never through the enquiry form. The details are on our page about how we protect your data." },
        { q: "Do you work with companies outside the Czech Republic?", a: "Yes. We run projects in English or Czech, and most of the collaboration works remotely." },
      ],
    },
    contact: {
      id: "contact",
      title: "How can we help?",
      lead: "Tell us in a few sentences what you are dealing with and pick an area. We will get back to you and suggest a first step.",
      cta: [CTA_ENQUIRY],
    },
  },
  services: [
    {
      key: "ai",
      path: "/en/ai-solutions",
      name: "AI solutions",
      metadata: {
        title: "AI solutions: agents and automation | sivak.ai",
        description:
          "AI agents and automation for mid-sized companies: orders, invoices, support, testing. The agent prepares, a person decides. We calculate the payback first.",
      },
      title: "AI agents that do the routine work in your systems. Under your people’s control.",
      lead: "We connect AI agents and automation to your ERP, CRM, email and older applications. The agent prepares the groundwork and flags anything unusual; your person decides. We calculate the payback before we start.",
      cta: CTA_ESTIMATE,
      summary: "AI agents and automation that do the routine work in your systems. The agent prepares, a person decides.",
      sheet: {
        caption: "Example of an agent's permissions",
        title: "Agent: invoicing",
        rows: [
          ["Inbox invoices@", "Read"],
          ["Accounting system", "Read, draft entries"],
          ["Bank", "Read"],
          ["Approved by", "Accountant"],
          ["Passwords", "Managed by the system"],
          ["Log", "Every step"],
        ],
      },
      voices: {
        id: "sound-familiar",
        title: "Sound familiar?",
        lead: "Typical situations companies come to us with. They are not quotes from specific clients.",
        items: [
          "“Orders arrive by email as PDFs, and someone spends all day typing them into the ERP.”",
          "“Our accountant checks every invoice against its order, line by line.”",
          "“Support looks up the customer’s history in three systems before writing a single word.”",
          "“We tried ChatGPT, but it never made it into a real process.”",
        ],
      },
      offers: {
        id: "offer",
        title: "What we build",
        items: [
          {
            title: "AI agents on your team",
            text: "Digital colleagues for specific jobs. They handle requests, check documents and test software.",
            points: ["Customer support", "Document checks", "Application testing"],
          },
          {
            title: "AI over your company data",
            text: "We connect AI to your ERP, CRM and spreadsheets. Ask in plain language and get answers backed by numbers.",
            points: ["Management reports", "Contract search", "Deviation alerts"],
          },
          {
            title: "Process automation",
            text: "We connect systems that don't talk to each other. Data moves on its own, with no retyping from one window to another.",
            points: ["Email to ERP", "E-shop to accounting", "CRM to invoicing"],
          },
          {
            title: "Robots for legacy software",
            text: "They operate programs with no API: older ERP systems, DOS applications and in-house systems no one wants to rewrite.",
            points: ["Works through the screen", "No changes to the system", "Day and night"],
          },
        ],
      },
      blocks: [
        GAIN,
        {
          kind: "index",
          id: "services",
          title: "Four offers we start with",
          lead: "Each one targets routine that repeats every day and can be measured. Each has a clear deliverable.",
          items: HOME_STARTERS,
          link: HOW_WE_WORK,
        },
        {
          kind: "index",
          id: "who-we-work-for",
          title: "AI by industry",
          lead: "The industry doesn't decide; how much time routine takes from your people does. These are three industries where agents take over typical routine work.",
          items: INDUSTRIES,
        },
        CONTROL,
        DEPLOYMENT,
        {
          kind: "work",
          id: "case-study",
          title: "In operation: a team of AI agents at a software company",
          lead: "For a software company, we run agents that work every day alongside the people in support, testing and development. We don't name the client.",
          columns: CASE.columns,
          rows: CASE.agents,
          facts: CASE.facts,
        },
      ],
      steps: {
        title: "From the estimate to an agent in operation",
        lead: `The four phases of the ${METHOD} method. ${LADDER_LEAD.replace("Four phases. ", "")}`,
        from: 0,
        items: LADDER,
      },
      questions: [
        Q.systems,
        Q.mistake,
        Q.price,
        Q.noReturn,
        { q: "How soon will we see results?", a: "We start with the process where an agent pays off fastest. A pilot takes 4–8 weeks, and from the first day of operation we measure how much work the agent does and how much time it saves." },
        { q: "Is our data safe?", a: "The agent only gets access to what its job requires, usually read-only. It never sees passwords and tries things out on a copy of your data, not in live operations. Before it reaches your data, we try to misuse it ourselves." },
        { q: "Does the agent have to run in the cloud?", a: "No. We build agents in the cloud and on your own hardware with local models that work without internet access. Your data then never leaves the company." },
        Q.people,
      ],
      contact: {
        title: "Show us the work that slows you down",
        lead: "The payback estimate is free: in a 45-minute call we go through your process and send a one-page estimate of where an agent pays off fastest.",
      },
    },
    {
      key: "software",
      path: "/en/software-development",
      name: "Custom software",
      metadata: {
        title: "Custom software development: CRM, portals | sivak.ai",
        description:
          "Custom software for mid-sized companies: CRM, internal systems, e-shops, portals and ERP integration. From brief to prototype, milestones and operation.",
      },
      title: "Custom software that fits the way you work. Not the other way round.",
      lead: "We design and build CRM, internal systems, e-shops and portals, and connect them to your ERP. We build in milestones, test every release before it goes live and keep running the software afterwards.",
      cta: CTA_SOFTWARE,
      summary: "CRM, internal systems, e-shops and portals built around your process and connected to your ERP. From brief to prototype to operation.",
      sheet: SHEET_RELEASE,
      voices: {
        id: "sound-familiar",
        title: "Sound familiar?",
        lead: "Typical situations companies come to us with. They are not quotes from specific clients.",
        items: [
          "“Our off-the-shelf system makes us work its way, and half the company runs on Excel next to it.”",
          "“Our systems don’t talk to each other, so we copy data from one window to another.”",
          "“Only one person, or a supplier who no longer answers, knows how the old system works.”",
          "“Customers have to call their sales rep just to find out where their order is.”",
        ],
      },
      offers: {
        id: "offer",
        title: "What we build",
        items: [
          {
            title: "Internal systems",
            text: "Tools built for your process where off-the-shelf software falls short or forces you to work its way.",
            points: ["Planning and records", "Approvals", "Reports for management"],
          },
          {
            title: "Custom CRM",
            text: "Customers, enquiries, orders and quotes in a system that matches how you actually sell.",
            points: ["Customers and orders", "Quotes", "Communication history"],
          },
          {
            title: "E-shops and portals",
            text: "E-shops with a configurator, orders, bookings, order status and documents for customers and partners. On a computer and on a phone.",
            points: ["E-shops with a configurator", "Customer and partner portals", "Orders and bookings"],
          },
          {
            title: "ERP integrations",
            text: "We connect new software to your ERP, accounting and warehouse. Data moves on its own, with no retyping from one window to another.",
            points: ["ERP and accounting", "Warehouse and e-shop", "Step-by-step replacement of old systems"],
          },
          {
            title: "Software takeover",
            text: "We take over software another supplier built. We start with a review of the code and the operation and propose what to keep, fix or replace.",
            points: ["Code and operations review", "A plan for what comes next", "Taking over development and operation"],
          },
          {
            title: "AI where it saves work",
            text: "Optional. Where a person retypes or looks things up today, AI can work inside the system: a draft quote in the CRM, sorting a request in a portal. Where it saves no work, we leave it out.",
            points: ["Draft quotes in the CRM", "Request triage", "Document checks"],
          },
        ],
      },
      blocks: [
        {
          kind: "points",
          id: "how-we-deliver",
          title: "How we deliver",
          items: [
            { title: "In milestones", text: "You see working software early and often, not one large delivery at the end." },
            { title: "Tested before each launch", text: "Our own AI agents try each release in a real browser, the way a tester would, and save video as evidence." },
            { title: "Code review", text: "Every code change is reviewed before it reaches production. A person approves and deploys it." },
            { title: "Security review", text: "Before the system goes live, we test it the same way we test systems on standalone security projects." },
          ],
        },
        {
          kind: "points",
          id: "what-you-get",
          title: "What you get from us",
          lead: "Deliverables that stay with your company, even when the brief changes along the way.",
          items: [
            { title: "A written brief", text: "What the system must do, who will use it and what it has to connect to. It is how we both know when the work is done." },
            { title: "A prototype and milestone plan", text: "A clickable prototype of the main screens, so your people can check the system fits their work." },
            { title: "A report for every release", text: "What changed, what was tested and who approved the deployment. The template is at the top of this page." },
            { title: "Documentation and handover", text: "The agreed documentation, access and a maintenance plan, whether we run the software or your team does." },
          ],
        },
        {
          kind: "compare",
          id: "case-study",
          title: "From our work",
          lead: "Two projects where we designed and built the software. We don't name our clients.",
          columns: [
            {
              title: "An e-shop with a product configurator",
              text: "For a furniture manufacturer, we built an e-shop where customers put the product together themselves: they choose the dimensions, material and finish, and order exactly their version.",
              rows: [
                ["For", "A furniture manufacturer"],
                ["What it is", "E-shop with a configurator"],
              ],
              fit: "Similar brief: made-to-order products you sell through emails and spreadsheets today.",
            },
            {
              title: "A platform for cabins and short-term rentals",
              text: "In the accommodation sector, we built a web platform that brings cabin and short-term rental listings, bookings and their management together in one place.",
              rows: [
                ["For", "Cabins and short-term rentals"],
                ["What it is", "Web platform"],
              ],
              fit: "Similar brief: bookings and management that run across several separate tools today.",
            },
          ],
        },
      ],
      steps: {
        title: "How a software project runs",
        lead: "From brief to operation. At the end of each phase, you decide whether to go on.",
        items: [
          { title: "Brief", text: "We go through the process, the people who will use the software and the systems it must connect to. You get a written brief." },
          { title: "Prototype", text: "Your people try a clickable prototype of the main screens before we start building. With it, you get a milestone plan and an estimate." },
          { title: "Milestones", text: "We build in milestones. At the end of each, you see a working part of the system, tested and approved by a person." },
          { title: "Operation", text: "We run, monitor and keep developing the software as your company changes. In the cloud or on your own servers." },
        ],
      },
      questions: [
        { q: "Does the software need AI?", a: "No. We use AI where it saves work. Many systems only need good, reliable software." },
        { q: "Will you replace our ERP?", a: "Usually not. We keep your ERP and connect the new software to it. We build custom systems where an off-the-shelf tool doesn't fit your process." },
        { q: "Can you take over software that another supplier built?", a: "Yes. We start with a review of the code and the operation, then propose what to keep, fix or replace." },
        { q: "Do you work with our internal IT team?", a: "Yes. We can deliver the whole project or work as part of your team." },
        { q: "Where does the software run?", a: "In the cloud or on your own servers. You decide." },
        { q: "What if the brief changes during the project?", a: "We expect it to. We discuss the change at the end of a milestone, tell you what it means for scope and timing, and you decide." },
        { q: "Do you work with companies outside the Czech Republic?", a: "Yes. We run projects in English or Czech, and most of the collaboration works remotely." },
      ],
      contact: {
        title: "Tell us what your systems cannot do today",
        lead: "In the first meeting, we go through your process and systems and propose what the prototype should show.",
      },
    },
    {
      key: "security",
      path: "/en/security",
      name: "Cybersecurity",
      metadata: {
        title: "Cybersecurity: security review and pen testing | sivak.ai",
        description:
          "Security reviews, penetration tests and protection against AI-driven attacks for mid-sized companies. We show how far an attacker would get and help fix it.",
      },
      title: "We test your company before a real attacker does. AI-driven attacks included.",
      lead: "Penetration tests, simulated attacks and reviews of AI tools for mid-sized companies. We show how far an attacker would get and what it would mean for your operations and data, then help close the gaps. Systems built by other suppliers included.",
      cta: CTA_SECURITY,
      summary: "Security reviews, penetration tests and protection against AI-driven attacks. We show how far an attacker would get and help close the gaps.",
      sheet: {
        caption: "Example of a finding from a test report",
        title: "F-02 Exporting other customers' data",
        severity: "High",
        rows: [
          ["Target", "Customer portal, order export"],
          ["Attack", "A signed-in user changes the customer number in the link and downloads someone else's orders."],
          ["Business impact", "Other customers' details can leak"],
          ["Fix", "Check permissions on the server for every export"],
          ["Retest", "Passed after the fix"],
        ],
      },
      voices: {
        id: "sound-familiar",
        title: "When a review makes sense",
        lead: "Typical situations companies come to us with. They are not quotes from specific clients.",
        items: [
          "“We don’t know how much of our company is visible from the internet.”",
          "“Our bank, insurer or a major customer wants proof of how our systems are secured.”",
          "“We are launching a customer portal and want to know exactly who can reach which data.”",
          "“Our staff use AI tools IT doesn’t know about and paste company data into them.”",
        ],
      },
      offers: {
        id: "offer",
        title: "How we help",
        items: [
          {
            title: "Security review",
            text: "An initial assessment. Within an agreed scope, we find out how far an attacker would get in your company and what that would mean for operations, data and customers.",
            points: ["A report management can read", "Findings by impact on operations", "Proposed fixes"],
          },
          {
            title: "Penetration tests",
            text: "We look for weaknesses that lead to your data or can stop your operations, and show how far they reach. Whoever built the system.",
            points: ["Web and mobile applications", "APIs", "Networks and cloud"],
          },
          {
            title: "Simulated attack",
            text: "Red teaming: an attack on the whole company, meaning people, processes and technology. It shows whether one of your people would let an attacker further in. Always with written consent from management.",
            points: ["Phishing and vishing", "AI phishing", "Deepfake calls only with explicit consent"],
          },
          {
            title: "Review of AI and agents",
            text: "We map the AI tools and agents in the company, including those management doesn't know about, their data access and the risks of misuse. You receive a written report and a presentation for management.",
            points: ["Shadow AI", "Permissions and suppliers", "Prompt injection"],
          },
          {
            title: "Fixes",
            text: "We do not stop at the report. We fix the weaknesses or help your IT team and suppliers fix them, set access rules and add controls for AI agents with human approval.",
            points: ["Fixes and retests", "Access rules", "AI usage policy"],
          },
          {
            title: "Continuous monitoring",
            text: "Your systems change every week. We keep watch, repeat tests after changes and report new risks.",
            points: ["Repeated tests", "Watch on changes", "Regular reports"],
          },
        ],
      },
      blocks: [
        {
          kind: "prose",
          id: "incident",
          title: "One serious incident can bring a company your size down",
          text: [
            "An attack today is not only lost data. It is operations at a standstill, orders left unprocessed and phone calls to customers whose documents leaked.",
            "A large company has reserves for a week like that, and a security department of its own. A mid-sized company usually doesn't. That is why it pays to know your weak points before someone else finds them.",
          ],
        },
        {
          kind: "prose",
          id: "ai-attacks",
          title: "AI-driven attacks, and AI agents as a new way in",
          text: [
            "Attackers use AI to create convincing messages, imitate voices and video, and steer your agent with planted content. Internal data in tools nobody approved is another risk.",
            "We build and run AI agents ourselves. We know which permissions they get, which data they read and how planted content can steer them. That is why we test agents and chatbots for prompt injection, data leakage and overly broad permissions.",
          ],
        },
        {
          kind: "points",
          id: "what-you-get",
          title: "What you get from us",
          lead: "A report both management and IT can work with. The template of a finding is at the top of this page.",
          items: [
            { title: "A written scope", text: "Goals, boundaries, time windows and contacts, agreed in advance and confirmed by written consent from management." },
            { title: "A summary for management", text: "What an attack would mean for operations, data and customers. In plain language, without jargon." },
            { title: "A technical part for IT", text: "Each finding with how to reproduce it, its impact and the recommended fix, ranked by priority." },
            { title: "A retest", text: "Where agreed, we check after the fix that the weak point is really closed." },
          ],
        },
        {
          kind: "points",
          id: "confidentiality",
          title: "How we handle findings and access",
          items: [
            { title: "Within the agreed scope only", text: "We only test what has been agreed in writing and plan the work so as not to disrupt operations." },
            { title: "Findings for named people only", text: "We share the results confidentially, only with the people you name." },
            { title: "Confidentiality first", text: "If you need a non-disclosure agreement, we sign it before you send us anything." },
          ],
          link: { href: "/en/trust", label: "How we protect your data" },
        },
        {
          kind: "prose",
          id: "regulation",
          title: "European regulation",
          text: [
            "NIS2 and the AI Act are part of European regulation. We help prepare AI risk management and transparency documentation for your situation. We do not provide legal advice; a lawyer should assess your specific obligations.",
          ],
        },
      ],
      steps: {
        title: "How a review runs",
        items: [
          { title: "Initial conversation", text: "What you run, how you use AI and what would hurt the company most if it leaked or stopped working." },
          { title: "Scope and consent", text: "We agree on goals, boundaries and written consent from management." },
          { title: "Test", text: "We test within the agreed scope and plan the work to avoid disrupting operations." },
          { title: "Report and repair", text: "Findings by impact on the company, a presentation for management and, where agreed, help with the fixes and a retest." },
        ],
      },
      questions: [
        { q: "Is a simulated attack safe?", a: "We agree on goals, test boundaries and evaluation in advance. Simulations always take place within an agreed scope and with written consent from management. Deepfake voice calls require explicit consent; results are shared confidentially." },
        { q: "Can a test disrupt our operations?", a: "We plan the test so that it doesn't: we agree on time windows, boundaries and contacts in case anything changes unexpectedly." },
        { q: "Do you test AI agents and chatbots?", a: "Yes: prompt injection, data leakage and overly broad permissions." },
        { q: "Do you test systems that another supplier built?", a: "Yes. We test applications, networks and AI systems, whoever built them." },
        { q: "How long does a review take?", a: "That depends on the scope. You know the length and the scope before you order the review." },
        { q: "Can you help with NIS2 and the AI Act?", a: "We support the documentation on tool and supplier risks and the internal policies. We recommend having a lawyer assess your specific legal obligations." },
        { q: "Will you replace our IT or security provider?", a: "You do not need to change them. We work alongside your IT team and your current providers and hand them our findings." },
      ],
      contact: {
        title: "Find out what an attacker would find",
        lead: "Tell us what you need to protect, and we will propose the scope of a security review. Please leave passwords and sensitive documents out of the form; we will agree on a secure way to share them.",
      },
    },
  ],
  shared: {
    sample: "Illustrative example",
    questionsTitle: "What companies ask us",
    otherServices: "What else we do",
    saveContact: "Save contact",
    emailLabel: "Email",
    phoneLabel: "Phone",
  },
  footer: {
    tagline: "AI solutions, custom software and cybersecurity for mid-sized companies. We test what we build, and we keep running it.",
    servicesLabel: "Services",
    companyLabel: "Company",
    contactLabel: "Contact",
    privacy: "Privacy policy (in Czech)",
    seatLabel: "registered office",
    idLabel: "Company ID",
    registry: "Registered in the Commercial Register kept by the Regional Court in Ostrava, Section C, Insert 98925.",
  },
};
