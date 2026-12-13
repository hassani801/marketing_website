export type InsightCategory =
  | "eBay Commerce"
  | "Asset Management"
  | "Digital Business"
  | "Operations";

export interface InsightSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bulletPoints?: string[];
  callout?: {
    label: string;
    text: string;
  };
}

export interface InsightArticle {
  slug: string;
  index: string;
  category: InsightCategory;
  title: string;
  italicLead?: string;
  subtitle: string;
  excerpt: string;
  readTime: string;
  editorialByline: string;
  keyTakeaways: string[];
  sections: InsightSection[];
  closingNote: string;
  visualPattern: "grid-split" | "concentric" | "pillars" | "flow-lines";
  /** Cover photo in /public/images/insights (16:9). */
  cover: string;
}

export const INSIGHT_CATEGORIES: Array<"All" | InsightCategory> = [
  "All",
  "eBay Commerce",
  "Asset Management",
  "Digital Business",
  "Operations",
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: "ebay-wholesale-vs-dropshipping",
    cover: "/images/insights/ebay-wholesale-vs-dropshipping.jpg",
    index: "01",
    category: "eBay Commerce",
    title: "eBay Wholesale vs. Dropshipping",
    subtitle:
      "Comparing fulfillment control, marketplace policy alignment, capital structure, and long-term store durability.",
    excerpt:
      "Choosing between wholesale sourcing and dropshipping on eBay shapes everything from account health to customer experience and operational complexity.",
    readTime: "6 min read",
    editorialByline: "Crestora Digital Editorial",
    visualPattern: "grid-split",
    keyTakeaways: [
      "Wholesale models generally provide greater control over stock verification, packaging consistency, and dispatch reliability.",
      "eBay marketplace policies permit fulfillment via authorized wholesale suppliers while prohibiting retail-to-retail arbitrage.",
      "Capital allocation differs substantially: wholesale involves upfront inventory planning, whereas dropshipping prioritizes low upfront stock exposure at the expense of margin control.",
      "Sustainable store management requires aligning the fulfillment model with compliance standards, supplier dependability, and realistic operational capacity.",
    ],
    sections: [
      {
        id: "why-fulfillment-model-matters",
        heading: "Why the Fulfillment Model Defines the Business",
        paragraphs: [
          "On any competitive digital marketplace, the product listing is only the visible surface of the operation. Beneath every order sits a fulfillment model that determines dispatch speed, inventory accuracy, return handling, and ultimately the standing of the seller account.",
          "When structuring an eBay store, two sourcing approaches are frequently compared: wholesale sourcing and dropshipping. While both aim to connect buyer demand with commercial supply, they carry fundamentally different operational obligations, capital requirements, and compliance boundaries.",
        ],
      },
      {
        id: "understanding-ebay-wholesale",
        heading: "Understanding Wholesale Sourcing on eBay",
        paragraphs: [
          "In a wholesale model, a store purchases commercial quantities from authorized distributors, manufacturers, or brand wholesalers before—or alongside—fulfilling customer orders through dedicated storage or third-party fulfillment partners.",
          "Because inventory is verified in advance, operators have direct visibility into item condition, authenticity documentation, dispatch cutoffs, and packaging quality. That control makes it far easier to maintain consistent buyer communication and predictable delivery standards.",
        ],
        bulletPoints: [
          "Stronger alignment with marketplace authenticity and invoice verification expectations",
          "Greater control over stock availability, handling times, and packaging consistency",
          "Clearer unit economics once supplier relationships and reorder rhythms stabilize",
          "Requires disciplined working-capital management to avoid slow-moving inventory",
        ],
      },
      {
        id: "understanding-dropshipping-boundaries",
        heading: "Understanding Dropshipping and Policy Boundaries",
        paragraphs: [
          "Dropshipping allows a store to list items held by a supplier who ships directly to the end buyer once an order is placed. However, on eBay, this model carries strict policy distinctions that operators cannot afford to misunderstand.",
          "Fulfilling orders directly from an authorized wholesale supplier under clear commercial agreements is fundamentally different from purchasing items from another consumer retailer after a sale—a practice restricted under marketplace rules. Even with compliant wholesale dropshipping, operators remain fully accountable to the buyer for shipping delays, stockouts, and item accuracy.",
        ],
        callout: {
          label: "Operational Principle",
          text: "Marketplace accountability never transfers to the supplier. Whether inventory sits in your warehouse or ships from an authorized wholesale partner, buyer experience and account standing remain the store operator's direct responsibility.",
        },
      },
      {
        id: "choosing-for-sustainability",
        heading: "Choosing Based on Operational Durability",
        paragraphs: [
          "Rather than treating wholesale and dropshipping as rigid ideological camps, disciplined digital commerce operators evaluate them through four practical lenses: policy compliance, supplier reliability, capital efficiency, and customer service control.",
          "Stores designed for long-term resilience prioritize transparent supply chains, verifiable supplier agreements, conservative handling-time promises, and disciplined catalog curation. Whichever model is selected, consistent daily execution and strict adherence to platform standards matter far more than rapid catalog expansion.",
        ],
      },
    ],
    closingNote:
      "Note: eBay is a trademark of eBay Inc. This editorial overview is provided for operational education and does not represent official marketplace guidance or commercial performance guarantees.",
  },
  {
    slug: "digital-asset-management-fundamentals",
    cover: "/images/insights/digital-asset-management-fundamentals.jpg",
    index: "02",
    category: "Asset Management",
    title: "Digital Asset Management Fundamentals",
    subtitle:
      "What separates a managed digital business property from an ad-hoc online project.",
    excerpt:
      "Treating online stores and publishing websites as structured business assets requires governance, repeatable workflows, and disciplined risk stewardship.",
    readTime: "7 min read",
    editorialByline: "Crestora Digital Editorial",
    visualPattern: "concentric",
    keyTakeaways: [
      "A digital asset is an online property—such as a marketplace store or content publication—whose value derives from durable operational systems and audience or buyer trust.",
      "Capital alone rarely creates durable digital performance; operational capability bridges strategy and consistent execution.",
      "Governance, compliance hygiene, and clear reporting reduce operational blind spots over time.",
      "Long-term asset stewardship prioritizes preserving platform standing alongside measured commercial growth.",
    ],
    sections: [
      {
        id: "defining-digital-business-assets",
        heading: "Defining Operational Digital Assets",
        paragraphs: [
          "In everyday conversation, the phrase digital asset is used broadly. Within commercial online operations, however, it refers specifically to revenue-capable digital properties—such as structured e-commerce stores or editorial web publications—that are built, maintained, and improved through repeatable human and technical processes.",
          "Unlike passive holdings that sit untouched, operational digital assets behave like real businesses. They require inventory or editorial calendars, customer or reader trust, technical maintenance, and continuous adaptation to platform standards.",
        ],
      },
      {
        id: "connecting-capital-and-capability",
        heading: "Connecting Capital with Capability",
        paragraphs: [
          "One of the most common failure points in online business is assuming that funding alone creates momentum, or conversely, that technical effort without structured commercial planning leads to sustainability.",
          "Effective digital asset management pairs capital discipline with dedicated operational capability. Capital provides the runway for proper infrastructure, compliant sourcing, or quality publishing, while capability turns that foundation into consistent daily execution.",
        ],
        bulletPoints: [
          "Clear division between strategic oversight and daily operational workflows",
          "Documented standard operating procedures instead of improvised decisions",
          "Measured resource allocation guided by operational feedback rather than hype",
        ],
      },
      {
        id: "stewardship-and-risk-discipline",
        heading: "Stewardship, Compliance, and Risk Discipline",
        paragraphs: [
          "Every digital asset operates within an ecosystem—whether a commerce marketplace, a search environment, or an advertising network. Shortcuts that ignore platform guidelines may appear attractive in the short term, yet they expose the entire asset to sudden disruption.",
          "Disciplined asset management places compliance and quality hygiene at the center of operations. Maintaining clean documentation, respecting user experience, and monitoring account health signals protect the underlying property so growth efforts compound rather than reset.",
        ],
        callout: {
          label: "Asset Governance",
          text: "Protecting the standing of a digital property is the prerequisite to growing it. Durability is built through quiet consistency long before it appears in top-line summaries.",
        },
      },
      {
        id: "reporting-as-management-discipline",
        heading: "Reporting as a Management Discipline",
        paragraphs: [
          "Clear reporting serves both capital owners and operators. When periodic updates lay out what actions were completed, what operational friction emerged, and what priorities sit next, decisions become calmer and more objective.",
          "Good reporting avoids vanity noise and speculative projections. It focuses on verifiable operational health, honest bottleneck identification, and practical next steps.",
        ],
      },
    ],
    closingNote:
      "This article outlines general operational principles used in digital asset management and makes no assurances regarding commercial outcomes.",
  },
  {
    slug: "building-sustainable-digital-businesses",
    cover: "/images/insights/building-sustainable-digital-businesses.jpg",
    index: "03",
    category: "Digital Business",
    title: "Building Sustainable Digital Businesses",
    subtitle:
      "Moving beyond short-term tactics toward durable commerce stores and resilient digital publications.",
    excerpt:
      "Sustainable online businesses are built on clear unit economics, genuine user value, platform compliance, and patient operational iteration.",
    readTime: "6 min read",
    editorialByline: "Crestora Digital Editorial",
    visualPattern: "pillars",
    keyTakeaways: [
      "Sustainability in digital business begins with delivering real value to buyers or readers rather than exploiting temporary algorithm gaps.",
      "Healthy operational margins and realistic timelines protect businesses from pressure-driven mistakes.",
      "Diversifying capability carefully—only after core workflows mature—prevents operational dilution.",
      "Patience and repeatability outperform bursts of unfocused activity.",
    ],
    sections: [
      {
        id: "the-trap-of-short-termism",
        heading: "The Trap of Short-Term Digital Tactics",
        paragraphs: [
          "Online markets frequently reward attention-grabbing promises of overnight growth. Yet across both digital commerce and content publishing, aggressive short-term tactics share the same vulnerability: they depend on temporary loopholes rather than lasting customer or audience value.",
          "When marketplaces tighten quality standards or search and advertising ecosystems refine their quality filters, fragile operations lose ground quickly. Sustainable digital businesses are architected from day one to survive ordinary market shifts.",
        ],
      },
      {
        id: "four-pillars-of-durability",
        heading: "Four Pillars of a Durable Online Business",
        paragraphs: [
          "Whether operating an eBay storefront or managing a Google AdSense publishing property, durable digital businesses tend to share four structural characteristics:",
        ],
        bulletPoints: [
          "Authentic utility: accurate product listings and reliable fulfillment for shoppers, or clear, original, well-structured content for readers.",
          "Disciplined economics: careful attention to fees, fulfillment costs, content production effort, and realistic operating margins.",
          "Technical and policy cleanliness: fast pages, accurate metadata, honest disclosures, and strict compliance with third-party platform rules.",
          "Operational continuity: scheduled routines that keep listings, inventory, or editorial catalogs fresh week after week.",
        ],
      },
      {
        id: "pacing-growth-with-capacity",
        heading: "Pacing Growth with Operational Capacity",
        paragraphs: [
          "Expanding too quickly before fulfillment, customer communication, or editorial review processes are stable often creates hidden operational debt. Late dispatches, declining content quality, or overlooked compliance notices erode trust far faster than it can be rebuilt.",
          "Measured pacing allows teams to test workflows at manageable scale, verify unit economics, refine quality checklists, and expand volume only when operational reliability holds steady.",
        ],
        callout: {
          label: "Long-Term Perspective",
          text: "Sustainable digital businesses treat stability as an active competitive advantage. Reliability compounds in marketplace ratings, repeat reader trust, and calmer decision-making.",
        },
      },
      {
        id: "measuring-progress-honestly",
        heading: "Measuring Progress Honestly",
        paragraphs: [
          "Building a resilient online business requires evaluating leading operational indicators alongside commercial results. Listing accuracy, fulfillment timeliness, page readability, policy standing, and editorial consistency reveal whether a business is strengthening even during seasonal market lulls.",
          "By grounding decisions in verifiable operational quality rather than unrealistic timelines, owners give digital businesses the room they need to mature responsibly.",
        ],
      },
    ],
    closingNote:
      "eBay and Google AdSense are trademarks of their respective owners. Commercial results vary based on market conditions and execution.",
  },
  {
    slug: "understanding-online-business-operations",
    cover: "/images/insights/understanding-online-business-operations.jpg",
    index: "04",
    category: "Operations",
    title: "Understanding Online Business Operations",
    subtitle:
      "Inside the daily workflows, quality controls, and communication habits that keep digital assets running smoothly.",
    excerpt:
      "Behind every calm digital storefront or publication is a cadence of daily checks, structured escalation paths, and disciplined record-keeping.",
    readTime: "7 min read",
    editorialByline: "Crestora Digital Editorial",
    visualPattern: "flow-lines",
    keyTakeaways: [
      "Online business operations consist of structured daily, weekly, and monthly rhythms rather than one-time setup tasks.",
      "Clear exception handling—for inventory discrepancies, buyer messages, or site errors—prevents small issues from escalating.",
      "Documentation transforms individual effort into reliable, auditable business processes.",
      "Dedicated handling saves capital owners significant time while keeping operational accountability transparent.",
    ],
    sections: [
      {
        id: "beyond-initial-launch",
        heading: "Operations Begin After Initial Launch",
        paragraphs: [
          "Launching a store or publishing a website is a visible milestone, yet it represents only the opening chapter of the work. The real performance and durability of an online business are decided in the quiet routines that follow week after week.",
          "Online business operations encompass every recurring task required to keep a digital property accurate, compliant, responsive, and continuously improving.",
        ],
      },
      {
        id: "the-operational-cadence",
        heading: "Structuring Daily, Weekly, and Monthly Rhythms",
        paragraphs: [
          "Reliable digital operators separate urgent daily execution from periodic strategic review so routine maintenance never crowds out thoughtful improvement:",
        ],
        bulletPoints: [
          "Daily routines: order and fulfillment verification, customer inquiry responses, policy notifications, and site uptime checks.",
          "Weekly reviews: catalog or editorial updates, pricing and inventory audits, content quality reviews, and exception analysis.",
          "Monthly stewardship: structured reporting summaries, compliance audits, workflow refinements, and next-period priority setting.",
        ],
      },
      {
        id: "exception-handling-and-accountability",
        heading: "Exception Handling and Clear Accountability",
        paragraphs: [
          "Even well-run digital operations encounter real-world friction: a supplier updates stock availability, a shipping carrier experiences delays, or a publishing layout requires technical refinement after a platform update.",
          "What differentiates dependable management is how rapidly and calmly those exceptions are surfaced and resolved. Clear ownership ensures issues are addressed promptly, communicated honestly, and logged so root causes can be corrected.",
        ],
        callout: {
          label: "Operational Clarity",
          text: "A well-structured workflow does not assume perfection; it designs clear detection, response, and reporting steps so routine anomalies never become systemic risks.",
        },
      },
      {
        id: "why-dedicated-handling-matters",
        heading: "Why Dedicated Handling Saves Time and Protects Focus",
        paragraphs: [
          "For capital owners balancing multiple commitments, attempting to manage marketplace inquiries, supplier coordination, or editorial maintenance piecemeal often leads to inconsistent execution and unnecessary fatigue.",
          "Dedicated operational handling paired with concise reporting creates a cleaner structure: specialists maintain daily rigor, while owners retain strategic clarity without being pulled into every routine task.",
        ],
      },
    ],
    closingNote:
      "This operational overview reflects general management practices for online commerce and digital publishing properties.",
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHT_ARTICLES.find((article) => article.slug === slug);
}
