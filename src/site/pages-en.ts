import { PRIVACY_POLICY_URL } from "../lib/site";
import { CTA_ENQUIRY, CTA_ESTIMATE, DEPLOYMENT, HOW_WE_WORK_PATH, METHOD, NOT_DOING, NOT_DOING_ID, PROCESS, Q, ROLES } from "./en-offer";
import type { Page } from "./types";

// The content pages that also exist in English, by the same key as their Czech twin in pages.ts
// (src/i18n/pages.ts → TWIN_PAGES): how we work and how we protect your data; the industry pages, results
// and the founder's manifesto are in Czech only. Content rules as in en.ts.
export const pagesEn = {
  process: {
    path: HOW_WE_WORK_PATH,
    name: "How we work",
    metadata: {
      title: "How we work: AI, custom software and security | sivak.ai",
      description:
        "How a project runs with us: a first call, a written scope, delivery in milestones and handover. For AI, the Payback First method on top: no payback, no build.",
    },
    title: "A process you know in advance",
    lead: `Whether it is an AI agent, custom software or a security review, we agree the scope and deliverables in writing, and at the end of each phase you decide. For AI agents, we follow the ${METHOD} method.`,
    sheet: {
      caption: "Example of a one-page payback estimate",
      title: "Process: order intake from email",
      rows: [
        ["Today", "Manual retyping from email and PDF into the ERP"],
        ["The agent takes over", "Reading the order, finding the items, a draft in the ERP"],
        ["Stays with people", "Checking and confirming"],
        ["Saving", "Hours per month, calculated from your volumes"],
        ["Payback", "In months, against the price of the pilot and operation"],
        ["Recommendation", "Continue with AI diagnostics"],
      ],
    },
    cta: [CTA_ENQUIRY, CTA_ESTIMATE],
    sections: [
      {
        kind: "steps",
        id: "shared-process",
        title: "One process for all three areas",
        lead: "The same framework for AI, custom software and security. At the end of each step, you decide whether to go on.",
        items: PROCESS,
      },
      { kind: "points", ...ROLES },
      {
        kind: "index",
        id: "phases",
        title: `For AI agents: the ${METHOD} method`,
        lead: "That is our name for the way we run every AI project: the number first, the build second. We start free and with a small step. You commit to the next phase only once the previous one has shown that it makes sense.",
        items: [
          {
            title: "0 · Payback estimate",
            text: "Free. In a 45-minute call we go through the process that costs you the most work. Then you get a one-page estimate. You decide whether you want the diagnostics.",
            points: ["45-minute call", "One-page payback estimate", "Free, no commitment"],
          },
          {
            title: "1 · AI diagnostics",
            text: "A two-day workshop with the people who do the process every day. It has a fixed price you know in advance; if a pilot follows, we deduct it from the pilot's price. You decide whether you want a pilot.",
            points: ["Map of the process", "Opportunities ranked by payback", "Clickable prototype on made-up data", "Fixed-price proposal"],
          },
          {
            title: "2 · Pilot",
            text: "We build an agent for one process. It takes 4–8 weeks, has a fixed price, and we measure the result against a baseline we measure together before the start. You decide whether the agent goes into operation.",
            points: ["One process", "4–8 weeks, fixed price", "Measured against the baseline"],
          },
          {
            title: "3 · Operation",
            text: "We run the agent, watch over it and adjust it when your process changes. You pay a monthly fee; what happens when something goes wrong, and whom to call, is set out in the contract. Once it has proven itself, you decide what work it takes on next.",
            points: ["Operation and monitoring", "Adjustments", "Repeated security tests"],
          },
        ],
      },
      {
        kind: "points",
        id: "principles",
        title: "Principles we keep to",
        items: [
          { title: "No payback, no build", text: "We calculate the payback before we start. If it doesn't add up, we tell you and we don't build." },
          { title: "Fixed price up front", text: "Diagnostics and the pilot have a fixed price and scope. You know what you get and what you pay." },
          { title: "The agent prepares, a person decides", text: "Your person approves the important steps. Every action of the agent is recorded." },
          { title: "We build and attack", text: "We test the security of what we build before we let it near your data." },
        ],
      },
      { ...NOT_DOING, id: NOT_DOING_ID },
      {
        kind: "index",
        id: "security-review",
        title: "For custom software and security reviews",
        lead: "The same framework, different steps. Each area's page has the details.",
        items: [
          {
            title: "Custom software development",
            href: "/en/software-development",
            text: "From a written brief through a clickable prototype and milestones to operation. At the end of each milestone you see a working part of the system and decide whether to go on.",
            points: ["Brief", "Prototype and milestone plan", "Development in milestones", "Operation and further development"],
          },
          {
            title: "Security review",
            href: "/en/security",
            text: "An initial conversation, a written scope with management's consent, a test that doesn't disrupt operations, a report for management and IT, and a retest after the fix.",
            points: ["Scope and written consent", "Test", "Report by impact on operations", "Retest after the fix"],
          },
        ],
      },
      {
        kind: "questions",
        id: "faq",
        title: "What companies ask before we start",
        items: [
          Q.noReturn,
          {
            q: "Why are the diagnostics paid?",
            a: "We work with your people for two days and you take away a map of the process, ranked opportunities, a prototype and a fixed-price proposal. The outputs are yours even if you go no further with us. If a pilot follows, we deduct the price of the diagnostics from its price.",
          },
          {
            q: "How much do the pilot and operation cost?",
            a: "It depends on the process. You get the fixed price of the pilot and the monthly operating fee in the proposal at the end of the diagnostics, before you commit to anything.",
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
      lead: "Tell us what you are dealing with. For AI, you can start straight away with a payback estimate: it is free and commits you to nothing.",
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
    lead: "We work with your systems and data, and in security reviews with where the weak points are. This is how we handle all of that: answers for your IT team and management before you trust us with anything.",
    sheet: {
      caption: "Example of an access overview for your IT team",
      title: "Agent: customer questions",
      rows: [
        ["Inbox info@", "Read, draft replies"],
        ["Orders and stock", "Read"],
        ["Sent by", "Customer support"],
        ["Passwords", "Managed by the system"],
        ["Tries things on", "A copy of the data"],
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
          { title: "Tried on a copy", text: "We try new things on a copy of the data. Live operations stay untouched." },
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
          { title: "No disruption to operations", text: "Time windows, test boundaries and emergency contacts are agreed in advance." },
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
        link: { href: PRIVACY_POLICY_URL, label: "Privacy policy (in Czech)" },
      },
      {
        kind: "questions",
        id: "faq",
        title: "What IT teams ask before we start",
        items: [
          { q: "Can the data stay inside our company?", a: "Yes. We deploy agents and AI models on your own server; they work without internet access. The data then never leaves the company." },
          { q: "Can we take an agent's access away at any time?", a: "Yes. The agent gets its access from you, and you can remove it at any time." },
          { q: "Who sees the results of a security test?", a: "Only the people you name. We hand over the report in confidence." },
          { q: "Do you test systems run by another supplier?", a: "Yes, within the agreed scope and with the consent of whoever owns the system. We hand the findings to your IT team and the supplier." },
        ],
      },
    ],
    contact: {
      title: "Does your IT team need to know more?",
      lead: "Tell us what your IT team or management would like to ask. We will answer, and if it helps, set up a meeting with your IT team too.",
      cta: [CTA_ENQUIRY],
    },
  },
} satisfies Record<string, Page>;
