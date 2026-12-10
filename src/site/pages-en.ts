import { MIREK_LINKEDIN_URL, privacyPolicyPath } from "../lib/site";
import { CTA_DIAGNOSTICS, CTA_ENQUIRY, CTA_ESTIMATE, DEPLOYMENT, HOW_WE_WORK_PATH, INDUSTRIES, METHOD, PROCESS, Q } from "./en-offer";
import type { Page } from "./types";

// The content pages that also exist in English, by the same key as their Czech twin in pages.ts
// (src/i18n/pages.ts → TWIN_PAGES): how we work, how we protect your data, how we measure results and about us,
// each a faithful translation of the Czech page; only the industry pages are in Czech only. Content rules as in en.ts.
export const pagesEn = {
  process: {
    path: HOW_WE_WORK_PATH,
    name: "How we work",
    metadata: {
      title: "How we work: AI, software and cybersecurity | sivak.ai",
      description:
        "How a project runs with us: a first call, a written scope, delivery in milestones and handover. For AI, the Payback First method on top: no payback, no build.",
    },
    title: "A process you know in advance",
    lead: "Depending on the brief, we take one of three paths: AI agents, custom software or a security review. For each, you know what the deliverable is, and at the end of each step you decide whether to go on.",
    sheet: {
      caption: "Example of a one-page payback estimate for AI agents",
      title: "Process: order intake from email",
      rows: [
        ["Today", "Manual retyping from email and PDF into the ERP"],
        ["The agent takes over", "Reading the order, finding the items, a draft in the ERP"],
        ["Stays with people", "Checking and confirming"],
        ["Saving", "Hours per month, calculated from your volumes"],
        ["Payback", "How many months until the work pays back"],
        ["Recommendation", "Continue with AI diagnostics"],
      ],
    },
    cta: [CTA_ENQUIRY, CTA_ESTIMATE],
    sections: [
      {
        kind: "steps",
        id: "shared-process",
        title: "One process for all three areas",
        lead: "The process is the same for AI, software and security. After each step, you decide whether to continue.",
        items: PROCESS,
      },
      {
        kind: "index",
        id: "three-paths",
        title: "Three paths, depending on the brief",
        lead: "For each, you know what the deliverable is. Each area's page has the details.",
        items: [
          {
            title: "AI agents",
            href: "/en/ai-solutions",
            text: `We follow the ${METHOD} method: a payback estimate, AI diagnostics, a pilot on one process and operation. The details are further down this page.`,
            points: ["Payback estimate", "AI diagnostics", "Pilot", "Operation"],
          },
          {
            title: "Custom software",
            href: "/en/software-development",
            text: "From a written brief through a clickable prototype and milestones to operation. At the end of each milestone you see a working part of the system and decide whether to go on.",
            points: ["Brief", "Prototype and milestone plan", "Development in milestones", "Operation and further development"],
          },
          {
            title: "Security review",
            href: "/en/security",
            text: "An initial conversation, a written scope with management's consent, a test within agreed time windows, a report for management and IT, and a retest after the fix.",
            points: ["Scope and written consent", "Test", "Report by impact on operations", "Retest after the fix"],
          },
        ],
      },
      {
        kind: "index",
        id: "phases",
        title: `AI agents: the ${METHOD} method`,
        lead: "That is our name for the way we run every AI project: the number first, the build second. We start with a small step. You commit to the next phase only once the previous one has shown that it makes sense.",
        items: [
          {
            title: "0 · Payback estimate",
            text: "In a 30-minute introductory call we go through the process that costs you the most work. Then you get a one-page estimate. You decide whether you want the diagnostics.",
            points: ["A 30-minute introductory call", "One-page payback estimate", "No commitment"],
          },
          {
            title: "1 · AI diagnostics",
            text: "Two days of working together with the people who do the process every day: a map of the process, opportunities ranked by payback, a clickable prototype and a written proposal for the next step. You decide whether you want a pilot.",
            points: ["Map of the process", "Opportunities ranked by payback", "Clickable prototype on made-up data", "Written proposal for the next step"],
          },
          {
            title: "2 · Pilot",
            text: "We build an agent for one process. It usually takes a few weeks, depending on the brief and on access to the data and documents, has an agreed scope, and we measure the result against a baseline we measure together before the start. You decide whether the agent goes into operation.",
            points: ["One process", "Usually a few weeks", "Measured against the baseline"],
          },
          {
            title: "3 · Operation",
            text: "We run the agent, watch over it and adjust it when your process changes. You have the scope and terms of operation in writing. Once it has proven itself, you decide what work it takes on next.",
            points: ["Operation and monitoring", "Adjustments", "Repeated security tests"],
          },
        ],
      },
      {
        kind: "points",
        id: "principles",
        title: "Principles we keep to",
        lead: "Six rules that tell you what to expect from us—and what you cannot buy here.",
        items: [
          { title: "No payback, no build", text: "If the estimate doesn't add up, we tell you and the project doesn't start. Better to learn it from one page than after months of work." },
          { title: "Scope and deliverable up front", text: "Each phase has an agreed scope and deliverable. You know what you get before deciding on the next step." },
          { title: "The agent prepares, a person decides", text: "Your person approves the important steps. Every action of the agent is recorded." },
          { title: "We don't skip security", text: "We try to misuse what we build before it ever reaches your data. Not even when you're in a hurry." },
          { title: "We don't leave you with a prototype", text: "A demo that only works in a presentation saves no work. We take the solution into operation and keep looking after it." },
          { title: "We don't sell tools instead of results", text: "You don't get a licence or a platform to roll out yourself. You get finished work that can be measured." },
        ],
      },
      {
        kind: "questions",
        id: "faq",
        title: "What companies ask before we start",
        items: [
          Q.price,
          Q.noReturn,
          {
            q: "What do I get from the diagnostics?",
            a: "A map of the process, opportunities ranked by payback, a clickable prototype and a written proposal for the next step. The outputs are yours even if you go no further with us.",
          },
          {
            q: "What do the pilot and operation look like?",
            a: "A pilot is one process, usually a few weeks, depending on the brief and on access to the data and documents; we measure the result against the baseline. Operation covers monitoring, adjustments and repeated security tests, and you have its scope and terms in writing.",
          },
          {
            q: "What if the pilot doesn't prove itself?",
            a: "We measure the result against the baseline we measured together before the start. If the numbers don't add up, we don't go into operation. The decision is yours.",
          },
          {
            q: "Who should take part in the diagnostics?",
            a: "The person who decides about the process and the people who do it every day. We bring in your IT once it comes to connecting the systems.",
          },
          Q.systems,
        ],
      },
    ],
    contact: {
      title: "Start with a first call",
      lead: "Tell us what you need. Together we will choose whether to start with a process estimate, a software brief or a security review.",
      cta: [CTA_ENQUIRY, CTA_ESTIMATE],
    },
  },

  trust: {
    path: "/en/trust",
    name: "How we protect your data",
    metadata: {
      title: "How we protect your data and access | sivak.ai",
      description:
        "How we handle client data, access and documents: minimal permissions, no passwords for agents, cloud or on-premises, tests only with written consent.",
    },
    title: "How we protect your data and access",
    lead: "We work with your systems and data, and during security reviews we also learn where your systems are weak. Here is how we handle all of it, so your IT team and management have answers before they trust us with anything.",
    sheet: {
      caption: "Example of an access overview for your IT team",
      title: "Agent: customer questions",
      rows: [
        ["Inbox info@", "Read, draft replies"],
        ["Orders and stock", "Read"],
        ["Sent by", "Customer support"],
        ["Passwords", "Managed by the system"],
        ["Test environment", "A copy of the data"],
        ["Log", "Every step"],
      ],
    },
    cta: [CTA_ENQUIRY],
    sections: [
      {
        kind: "points",
        id: "access",
        title: "Access: only what the work needs",
        lead: "This applies to AI agents and to the software we run for you.",
        items: [
          { title: "Only the permissions needed", text: "An agent or system gets access only to what its job requires. Usually read-only." },
          { title: "No passwords for agents", text: "Credentials are managed by the system. The agent never gets hold of them." },
          { title: "Tried on a copy", text: "We try new things on a copy of the data, not in live operations." },
          { title: "Every step logged", text: "Every action an agent takes is recorded. You know what it did, when and why." },
          { title: "A person approves", text: "Important steps, such as posting an invoice or replying to a customer, are confirmed by your person." },
          { title: "Tested before launch", text: "Before an agent or system reaches live data, we try to misuse it ourselves." },
        ],
      },
      { ...DEPLOYMENT, id: "where-data-lives", title: "Where your data and systems run" },
      {
        kind: "points",
        id: "security-tests",
        title: "Security tests and findings",
        items: [
          { title: "Scope and consent first", text: "We only test what has been agreed in writing, with written consent from management." },
          { title: "Limited impact on operations", text: "Time windows, test boundaries and emergency contacts are agreed in advance. Steps that could affect operations happen only by explicit agreement." },
          { title: "Findings in confidence", text: "We share the results only with the people you name." },
          { title: "People only with explicit consent", text: "Simulated phishing or a deepfake voice call only with explicit written consent from management." },
        ],
      },
      {
        kind: "points",
        id: "documents",
        title: "Contracts and documents",
        items: [
          { title: "Confidentiality", text: "If you need a non-disclosure agreement, we sign it before you send us anything." },
          { title: "Personal data", text: "If a project involves processing personal data of your customers or staff, we sign a data processing agreement with you." },
          { title: "Passwords and sensitive documents", text: "Please don't send them through the enquiry form or plain email. We agree on a secure way to share them at the start." },
          { title: "When the project ends", text: "What happens to the documents and access you gave us is agreed in the contract: we return them or delete them." },
        ],
      },
      {
        kind: "prose",
        id: "enquiry-form",
        title: "What happens to an enquiry from this website",
        text: [
          "We store an enquiry from the form and email it to the people who handle it. It stays in the form's database for 24 months and is then deleted automatically.",
          "We don't store your IP address, only a one-way fingerprint of it that protects the form against spam. Traffic measurement runs only with your consent in the cookie bar.",
        ],
        link: { href: privacyPolicyPath("en"), label: "Privacy policy" },
      },
      {
        kind: "questions",
        id: "faq",
        title: "What IT teams ask before we start",
        items: [
          { q: "Can the data stay inside our company?", a: "We can deploy agents and AI models on your own server, even in an isolated environment without internet access. Where data may go is decided by the network rules, integrations and operation we agree for the project." },
          { q: "Can we take an agent's access away at any time?", a: "Yes. The agent gets its access from you, and you can remove it at any time." },
          { q: "Who sees the results of a security test?", a: "Only the people you name. We hand over the report in confidence." },
          { q: "Do you test systems run by another supplier?", a: "Yes, within the agreed scope and with the consent of whoever owns the system. We share the findings only with the people you name: your IT team or the supplier if you include them among the recipients." },
        ],
      },
    ],
    contact: {
      title: "Does your IT team need to know more?",
      lead: "Tell us what your IT team or management would like to ask. We will answer, and if it helps, set up a meeting with your IT team too.",
      cta: [CTA_ENQUIRY],
    },
  },

  results: {
    path: "/en/results",
    area: "ai",
    name: "How we measure results",
    metadata: {
      title: "How we measure results | sivak.ai",
      description:
        "What AI agents do, how they are set up and how we measure their work against the baseline: the work done, the time saved and a record of every step.",
    },
    title: "We measure the result against the baseline",
    lead: "How we measure the results of AI agents: against a baseline we measure together before the start, and from the first day of operation. We don't name our clients.",
    cta: [CTA_ESTIMATE, CTA_DIAGNOSTICS],
    sections: [
      {
        kind: "prose",
        id: "illustrative-scenario",
        title: "A team of AI agents at a software company",
        text: [
          "The tasks agents can take on alongside the people in support, testing and development, and how they are set up, are shown on the AI solutions page. Here we describe how we measure the result on every project.",
        ],
        link: { href: "/en/ai-solutions#in-practice", label: "The AI agent team on the AI solutions page" },
      },
      {
        kind: "points",
        id: "what-we-measure",
        title: "What we measure on every project",
        items: [
          { title: "The baseline", text: "Before the pilot starts, we measure together how much work the process takes today. The result is calculated against it." },
          { title: "Work done", text: "From the first day of operation, you see how much work the agent has done." },
          { title: "Time saved", text: "How much time the agent has saved your people and when the investment pays back." },
          { title: "Every step", text: "Every action of the agent is recorded. You know what it did and why." },
        ],
      },
      {
        kind: "index",
        id: "industries",
        title: "Where agents help",
        lead: "The same approach, a different routine. Pick the industry closest to yours.",
        items: INDUSTRIES,
        link: { href: HOW_WE_WORK_PATH, label: "How we work: from estimate to operation" },
      },
    ],
    contact: {
      title: "Find out what result you could get",
      lead: "In a 30-minute introductory call we go through your process and send you a one-page payback estimate.",
      cta: [CTA_ESTIMATE, CTA_DIAGNOSTICS],
    },
  },

  about: {
    path: "/en/about",
    name: "About us",
    metadata: {
      title: "About us | sivak.ai",
      description:
        "Who is behind sivak.ai and what we hold to: AI agents, custom software and cybersecurity under one roof. Written by Mirek Sivák.",
    },
    title: "Companies don't need another system. They need less work.",
    lead: "Why we do what we do, and what we hold ourselves to. Written by Mirek Sivák.",
    cta: [CTA_ENQUIRY],
    sections: [
      {
        kind: "prose",
        id: "result",
        title: "We sell a result",
        text: [
          "A company owner doesn't care which model runs in the background. What matters is how many people retype orders, sort customer requests or test every release by hand today, and what those people could be doing instead.",
          "That is why we don't start with the technology. We start with the work that needlessly eats up a company's people and money.",
        ],
      },
      {
        kind: "prose",
        id: "payback",
        title: "No payback, no build",
        text: [
          "Before we build anything, we work out when it will pay back. If it doesn't add up, we tell you and we don't build. We would rather lose a job than lose your trust.",
        ],
        link: { href: HOW_WE_WORK_PATH, label: "How we work" },
      },
      {
        kind: "prose",
        id: "a-person-decides",
        title: "The agent prepares, a person decides",
        text: [
          "We don't trust AI that decides on its own without anyone knowing why. Our agents prepare the work, your person approves it and every step is recorded. If something goes wrong, you know when, where and why.",
        ],
      },
      {
        kind: "prose",
        id: "we-attack-it-first",
        title: "What we build, we attack ourselves",
        text: [
          "An agent has access to your systems and your data. Whoever deploys it without security testing opens a new door into the company.",
          "That is why every agent gets a security review before deployment: we try to misuse it the way an attacker would. We look for weak points up front, not after an incident.",
        ],
        link: { href: "/en/security", label: "Security" },
      },
      {
        kind: "prose",
        id: "operation-after-launch",
        title: "Operation after launch",
        text: [
          "We won't hand you the agent and wish you good luck. If we agree, we run it, watch over it and adjust it when your process changes. The scope of operational support is set out in the contract.",
          "Where data should stay inside the company, the agent can run on your own hardware, even in an isolated environment without internet access. We agree the network setup and integrations for each project.",
        ],
      },
      // A faithful translation of the Czech founder section (src/site/pages.ts → about, #zakladatel): Zapfloor,
      // Phrase and Manboxeo are named here and in the Czech section only (tests/public-copy.test.mjs)
      {
        kind: "founder",
        id: "founder",
        label: "Founder",
        title: "Who is behind it",
        text: [
          "I'm Mirek Sivák, and I founded sivak.ai to bring the experience of international software projects to Czech companies. I have been building software for more than twenty years, including work on the Phrase localization platform and the Manboxeo e-shop.",
          "As a Senior AI Engineer, I also worked on building the Zapfloor platform, which ranks among the leading office management software. I have been working with AI and language models for the past five years, since before ChatGPT, and in recent years I have designed and run agentic AI systems for multinational companies, for example for technical support and automated testing.",
          "I lead every project personally, from the first analysis to operations. We design AI, software and security together, so the result is secure from the start.",
        ],
        photo: {
          src: "/about/mirek-sivak.webp",
          fallback: "/about/mirek-sivak.jpg",
          width: 800,
          height: 1000,
          alt: "Mirek Sivák, founder of sivak.ai",
          caption: { name: "Mirek Sivák", role: "Founder, sivak.ai" },
        },
        link: { href: MIREK_LINKEDIN_URL, label: "Mirek Sivák on LinkedIn" },
      },
    ],
    contact: {
      title: "Tell us what is slowing your company down",
      lead: "We will discuss which of our three areas is the right place to start.",
      cta: [CTA_ENQUIRY],
    },
  },
} satisfies Record<string, Page>;
