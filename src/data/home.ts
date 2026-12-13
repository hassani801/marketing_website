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
  "Digital assets perform best when patient capital meets disciplined daily capability. We build, structure, and manage online business properties with quiet rigor, transparent reporting, and long-term operational care.";

export const WHAT_WE_DO_PILLARS: WhatWeDoPillar[] = [
  {
    index: "01",
    label: "Build",
    title: "Structured Asset Foundations",
    description:
      "We establish digital commerce stores and publishing properties on clean technical, catalog, and compliance foundations designed for longevity.",
  },
  {
    index: "02",
    label: "Manage",
    title: "Dedicated Operational Handling",
    description:
      "Day-to-day workflows—from listing stewardship and fulfillment coordination to editorial publishing—are executed with consistent discipline.",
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
      "Clarify whether eBay store management or Google AdSense publishing fits your objectives",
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
      "We put compliant structure in place—organizing store frameworks, sourcing criteria, or editorial publishing infrastructure.",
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
      "Periodic operational updates written for clarity—covering what was executed, current asset health, and upcoming priorities.",
  },
  {
    label: "Compliance-First Discipline",
    description:
      "Adherence to marketplace and publisher guidelines sits ahead of aggressive tactics that jeopardize asset longevity.",
  },
  {
    label: "Realistic Commercial Framing",
    description:
      "No inflated forecasts or guaranteed profit claims—only disciplined management oriented toward sustainable digital business growth.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-crestora-does",
    category: "General",
    question: "What types of digital assets does Crestora Digital currently manage?",
    answer:
      "Crestora Digital currently focuses on two active digital asset categories: eBay store management and Google AdSense digital publishing assets. Additional digital asset categories are under evaluation for future expansion and are not currently offered as active services.",
  },
  {
    id: "guarantees",
    category: "General",
    question: "Does Crestora Digital guarantee specific revenue or profit figures?",
    answer:
      "No. Digital commerce and online publishing involve real market, demand, and platform variables. We never guarantee specific sales, traffic, or profit numbers. Instead, we commit to dedicated handling, policy-compliant operations, and clear reporting.",
  },
  {
    id: "platform-affiliation",
    category: "Services",
    question: "Is Crestora Digital affiliated with eBay or Google?",
    answer:
      "No. Crestora Digital Pvt Ltd is an independent digital asset management company. References to eBay and Google describe the third-party platforms on which we provide operational management and publishing services, without implying endorsement or official partnership.",
  },
  {
    id: "reporting-cadence",
    category: "Operations",
    question: "How do clients stay informed without managing daily operations?",
    answer:
      "We pair dedicated day-to-day handling with structured, clear reporting. Clients receive periodic updates covering operational actions taken, account or site health observations, and upcoming priorities—saving time while preserving visibility.",
  },
  {
    id: "getting-started",
    category: "Operations",
    question: "How can I start a conversation with Crestora Digital?",
    answer:
      "Use the inquiry form on our Contact page, call us directly at +92 313 5331343, or email crestoradigital12@gmail.com to outline which service area you would like to discuss.",
  },
];
