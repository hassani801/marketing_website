export interface WhatWeDoPillar {
  index: string;
  label: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  index: string;
  stepNumber: string;
  title: string;
  italicWord: string;
  summary: string;
  details: string[];
  diagramType: "alignment" | "architecture" | "execution" | "reporting";
}

export interface FaqItem {
  id: string;
  category: "General" | "Operations" | "Services";
  question: string;
  answer: string;
}

export const MANIFESTO_TEXT =
  "Digital assets need more than capital. They need consistent execution, sound platform practices, useful content, reliable operations, and reporting owners can act on. Crestora brings those disciplines together across eBay, TikTok Shop and Google AdSense publishing.";

export const WHAT_WE_DO_PILLARS: WhatWeDoPillar[] = [
  {
    index: "01",
    label: "Build",
    title: "Structured Asset Foundations",
    description:
      "We set up stores and publishing websites on clean technical, catalog and compliance foundations, so they are easy to run and easy to check.",
  },
  {
    index: "02",
    label: "Manage",
    title: "Dedicated Operational Handling",
    description:
      "Listings, orders, buyer messages, creator coordination and publishing are handled every day to one consistent standard.",
  },
  {
    index: "03",
    label: "Report",
    title: "Clarity Without Noise",
    description:
      "Capital owners receive clear, plain-language updates on operational health, milestones, and priorities without needing to manage routine tasks.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: "01",
    stepNumber: "01 / 04",
    title: "Discovery & Scope",
    italicWord: "Alignment",
    summary:
      "We begin with a direct conversation to clarify goals, asset category fit, operational expectations, and realistic timelines.",
    details: [
      "Clarify whether eBay, TikTok Shop or a Google AdSense website fits your goals",
      "Establish transparent governance, communication cadence, and realistic risk awareness",
      "Define responsibilities and operational boundaries before work begins",
    ],
    diagramType: "alignment",
  },
  {
    index: "02",
    stepNumber: "02 / 04",
    title: "Foundation & Asset",
    italicWord: "Architecture",
    summary:
      "We put compliant structure in place: store frameworks, sourcing criteria, or editorial publishing infrastructure.",
    details: [
      "Set up clean store structure, category logic, or publishing site architecture",
      "Document compliance checklists and quality standards tailored to the platform",
      "Prepare tracking and reporting templates for ongoing visibility",
    ],
    diagramType: "architecture",
  },
  {
    index: "03",
    stepNumber: "03 / 04",
    title: "Dedicated Daily",
    italicWord: "Execution",
    summary:
      "Our operational workflows take over the routine execution that keeps digital businesses healthy, responsive, and consistent.",
    details: [
      "Consistent listing updates, order coordination, or editorial content publishing",
      "Proactive platform health checks and issue resolution",
      "Iterative improvements grounded in real operational observations",
    ],
    diagramType: "execution",
  },
  {
    index: "04",
    stepNumber: "04 / 04",
    title: "Clear Reporting &",
    italicWord: "Stewardship",
    summary:
      "You stay informed through concise periodic reviews focused on asset health, operational progress, and next-stage priorities.",
    details: [
      "Readable summaries separating operational facts from speculation",
      "Regular review of bottlenecks, policy changes, and sustainability priorities",
      "Measured expansion decisions aligned with operational readiness",
    ],
    diagramType: "reporting",
  },
];

export const REPORTING_PRINCIPLES = [
  {
    label: "Dedicated Point of Handling",
    description:
      "Structured ownership of daily store and publishing routines so operational details are never left unattended.",
  },
  {
    label: "Plain-Language Reporting",
    description:
      "Regular updates that cover what was done, how the asset is doing and what comes next.",
  },
  {
    label: "Compliance-First Discipline",
    description:
      "Adherence to marketplace and publisher guidelines sits ahead of aggressive tactics that jeopardize asset longevity.",
  },
  {
    label: "Realistic Commercial Framing",
    description:
      "No inflated forecasts and no guaranteed profit. We manage for steady, sustainable growth.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-crestora-does",
    category: "General",
    question: "What services does Crestora Digital offer?",
    answer:
      "Three services are active. We manage eBay stores, including account reinstatement support, feedback removal requests and defect rate reviews. We build and manage websites for Google AdSense. And we run TikTok Shops, from setup to daily operations. Etsy, YouTube automation and Vinted are coming soon.",
  },
  {
    id: "ebay-suspended",
    category: "Services",
    question: "Can you help if my eBay account is suspended (MC011 or MC999)?",
    answer:
      "Yes, we can review the notice, your account history, invoices and tracking records, identify what needs to be addressed and help prepare a clear, evidence-based appeal. eBay alone decides whether an account is reinstated, so no outcome or timeline can be guaranteed.",
  },
  {
    id: "ebay-feedback-tdr",
    category: "Services",
    question: "Can negative eBay feedback or defects be removed?",
    answer:
      "Sometimes. eBay removes feedback and defects that meet the conditions in its own policies. We check each case, submit a request where the facts support it, and work on the cause where they do not. eBay makes the final decision.",
  },
  {
    id: "adsense-website",
    category: "Services",
    question: "Do I need a website before I use your Google AdSense service?",
    answer:
      "No. We can start with niche and keyword research, plan the domain, build the website, publish original content and add the essential pages. Then we prepare the AdSense application. If you already have a site, we start with a review of it.",
  },
  {
    id: "adsense-guarantee",
    category: "Services",
    question: "Can you guarantee Google AdSense approval or a specific income?",
    answer:
      "No. Google reviews every site independently. We build to its published quality and policy requirements and fix what a review points out. Advertising income depends on traffic, audience, topic and advertiser demand, so we do not promise figures.",
  },
  {
    id: "tiktok-shop",
    category: "Services",
    question: "What does TikTok Shop management include?",
    answer:
      "Shop setup, product research and sourcing, listings, pricing, stock, orders, shipping, returns and customer support, plus affiliate and creator coordination. TikTok Shop is not available in every country, so we check your market first.",
  },
  {
    id: "upcoming-launch",
    category: "Services",
    question: "When will Etsy, YouTube automation and Vinted open?",
    answer:
      "These services are planned and not open for clients yet, and we have not announced dates. Register your interest on the upcoming services page and we will contact you when one opens.",
  },
  {
    id: "guarantees",
    category: "General",
    question: "Does Crestora Digital guarantee revenue or profit?",
    answer:
      "No. Online selling and publishing depend on demand, competition and platform rules. We commit to dedicated handling, policy-aware operations and honest reporting, not to fixed sales, traffic or profit numbers.",
  },
  {
    id: "platform-affiliation",
    category: "General",
    question: "Is Crestora Digital affiliated with eBay, Google or TikTok?",
    answer:
      "No. Crestora Digital Pvt Ltd is an independent company. We provide management services for accounts and websites on these platforms and are not endorsed by, or an official partner of, any of them.",
  },
  {
    id: "reporting-cadence",
    category: "Operations",
    question: "How do I stay informed without managing daily operations?",
    answer:
      "You receive regular reports in plain language: what was done, how the store or website is doing, and what comes next. How often you hear from us is agreed in the written scope.",
  },
  {
    id: "getting-started",
    category: "Operations",
    question: "How do I get started?",
    answer:
      "Send the inquiry form, message us on WhatsApp at +92 306 0935544 or email crestoradigital12@gmail.com. We look at your situation, tell you which service fits and agree the scope in writing before any work begins.",
  },
];
