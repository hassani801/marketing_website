export type InsightCategory =
  | "eBay Commerce"
  | "TikTok Shop"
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
  "TikTok Shop",
  "Asset Management",
  "Digital Business",
  "Operations",
];

const ARTICLES: Array<Omit<InsightArticle, "readTime">> = [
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
          "In a wholesale model, a store purchases commercial quantities from authorized distributors, manufacturers, or brand wholesalers before, or alongside, fulfilling customer orders through dedicated storage or third-party fulfillment partners.",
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
          "Fulfilling orders directly from an authorized wholesale supplier under clear commercial agreements is fundamentally different from purchasing items from another consumer retailer after a sale, a practice restricted under marketplace rules. Even with compliant wholesale dropshipping, operators remain fully accountable to the buyer for shipping delays, stockouts, and item accuracy.",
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
    editorialByline: "Crestora Digital Editorial",
    visualPattern: "concentric",
    keyTakeaways: [
      "A digital asset is an online property, such as a marketplace store or content publication, whose value derives from durable operational systems and audience or buyer trust.",
      "Capital alone rarely creates durable digital performance; operational capability bridges strategy and consistent execution.",
      "Governance, compliance hygiene, and clear reporting reduce operational blind spots over time.",
      "Long-term asset stewardship prioritizes preserving platform standing alongside measured commercial growth.",
    ],
    sections: [
      {
        id: "defining-digital-business-assets",
        heading: "Defining Operational Digital Assets",
        paragraphs: [
          "In everyday conversation, the phrase digital asset is used broadly. Within commercial online operations, however, it refers specifically to revenue-capable digital properties, such as structured e-commerce stores or editorial web publications, that are built, maintained, and improved through repeatable human and technical processes.",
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
          "Every digital asset operates within an ecosystem, whether a commerce marketplace, a search environment, or an advertising network. Shortcuts that ignore platform guidelines may appear attractive in the short term, yet they expose the entire asset to sudden disruption.",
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
    editorialByline: "Crestora Digital Editorial",
    visualPattern: "pillars",
    keyTakeaways: [
      "Sustainability in digital business begins with delivering real value to buyers or readers rather than exploiting temporary algorithm gaps.",
      "Healthy operational margins and realistic timelines protect businesses from pressure-driven mistakes.",
      "Diversifying capability carefully, only after core workflows mature, prevents operational dilution.",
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
    editorialByline: "Crestora Digital Editorial",
    visualPattern: "flow-lines",
    keyTakeaways: [
      "Online business operations consist of structured daily, weekly, and monthly rhythms rather than one-time setup tasks.",
      "Clear exception handling, for inventory discrepancies, buyer messages, or site errors, prevents small issues from escalating.",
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
  {
    slug: "ebay-mc011-mc999-reinstatement-guide",
    cover: "/images/services/wall-folder.jpg",
    index: "05",
    category: "eBay Commerce",
    title: "eBay MC011 and MC999: What to Do Next",
    subtitle: "How to read a restriction or suspension notice and prepare an accurate response.",
    excerpt:
      "An MC011 or MC999 notice stops your sales. Here is how to read it, which records to collect and how to write an appeal without guessing.",
    editorialByline: "Crestora Digital Editorial",
    visualPattern: "flow-lines",
    keyTakeaways: [
      "eBay does not publish a list of these codes, so follow the wording of your own notice.",
      "Sellers usually report MC011 as a restriction pending verification and MC999 as a suspension.",
      "Send exactly what is requested, and never alter invoices or documents.",
      "eBay makes the final decision. No service can guarantee reinstatement.",
    ],
    sections: [
      {
        id: "read-the-notice",
        heading: "Read the Notice Before You Reply",
        paragraphs: [
          "Check your eBay Messages as well as your email. Look for three things: the reason eBay gives, what it asks you to do and any deadline. The instructions in that notice matter more than any definition of the code you find online.",
          "Open eBay by typing the address yourself instead of clicking a link in an email. Suspension notices are a common theme for phishing messages, so check that the notice also appears in your account.",
        ],
      },
      {
        id: "mc011-vs-mc999",
        heading: "MC011 and MC999 Compared",
        paragraphs: [
          "Sellers usually describe MC011 as a selling restriction while eBay verifies details such as identity, supply source or payment information. When the notice asks for documents, complete and matching records are the most useful thing you can send.",
          "MC999 is commonly associated with a suspension. Here a document alone is rarely enough. Your response should show that you understand what went wrong and how you will prevent it.",
        ],
        callout: {
          label: "Please note",
          text: "These descriptions come from seller experience. eBay does not define the codes publicly, and your notice always takes priority.",
        },
      },
      {
        id: "prepare-evidence",
        heading: "Prepare Your Evidence",
        paragraphs: ["Collect clear, genuine records that answer the specific concern. Names, addresses and dates should match your eBay account."],
        bulletPoints: [
          "Identity and address documents, if requested",
          "Supplier invoices that match the listed products and quantities",
          "Valid tracking and delivery records for recent orders",
          "Messages that show how you resolved buyer problems",
          "A short explanation of the cause and what you have changed",
        ],
      },
      {
        id: "write-the-appeal",
        heading: "Write a Short, Factual Appeal",
        paragraphs: [
          "Keep the appeal to about one page. State what happened, why it happened, what you have already corrected and how you will prevent it. Attach the evidence and name each file clearly.",
          "Leave out blame, long personal stories and copied templates. Do not send the same appeal several times, and do not open a second account while the case is open. eBay can link accounts, and that can make the original problem harder to solve.",
        ],
      },
    ],
    closingNote: "This is general information and not a guarantee of any eBay outcome. Policies change, so check eBay's current guidance.",
  },
  {
    slug: "ebay-negative-feedback-removal",
    cover: "/images/services/wall-checklist.jpg",
    index: "06",
    category: "eBay Commerce",
    title: "eBay Negative Feedback Removal: What Qualifies",
    subtitle: "When a removal request makes sense, and what to do when it does not.",
    excerpt:
      "Not every negative rating can be removed. Learn which feedback qualifies, how a revision request works and how to protect your seller reputation.",
    editorialByline: "Crestora Digital Editorial",
    visualPattern: "concentric",
    keyTakeaways: [
      "eBay removes feedback that breaks its feedback policy, not feedback that is simply unwelcome.",
      "A buyer can revise feedback after you solve the problem.",
      "Offering money or refunds in exchange for feedback is against the rules.",
      "Prevention matters most for feedback that does not qualify.",
    ],
    sections: [
      {
        id: "check-eligibility",
        heading: "Check Eligibility First",
        paragraphs: [
          "Compare the comment with eBay's current feedback policy before you contact support. Abusive language, personal information and attempts to force a seller into something outside the sale are typical reasons for removal. Ordinary disappointment usually is not.",
          "Act soon. Time limits apply, and records are easier to find while the order is recent. Include the order number, messages and tracking that support your request, and state the facts briefly.",
        ],
      },
      {
        id: "revision-request",
        heading: "Ask for a Revision the Right Way",
        paragraphs: [
          "If the buyer had a real problem, solve it first. Send the replacement, accept the return or issue the refund that is due. Then send a feedback revision request through eBay with a short, polite note.",
          "eBay limits the number of requests, and a buyer can decline. Never make a refund depend on a feedback change. That is feedback manipulation and can cost you more than one negative rating.",
        ],
      },
      {
        id: "public-reply",
        heading: "When Feedback Stays, Reply to It",
        paragraphs: [
          "Future buyers read how you respond. One calm sentence that names the solution does more for trust than an argument. Do not share any buyer details.",
        ],
      },
      {
        id: "prevention",
        heading: "Prevent Repeat Problems",
        paragraphs: ["Sort your negative and neutral feedback by cause. Most avoidable complaints come from a few gaps. Close them with:"],
        bulletPoints: [
          "Accurate titles, item specifics and photos, including flaws",
          "Handling times you can keep on a busy day",
          "Tracking uploaded as soon as the parcel leaves",
          "Replies within one working day",
          "Simple, fair return handling",
        ],
      },
    ],
    closingNote: "Policies change. Check eBay's current feedback policy before you file a request.",
  },
  {
    slug: "google-adsense-approval-checklist",
    cover: "/images/about/focus-publishing.jpg",
    index: "07",
    category: "Digital Business",
    title: "Google AdSense Approval Checklist for New Websites",
    subtitle: "What to have in place before you request a site review.",
    excerpt:
      "Original content, clear navigation and the right pages: a practical checklist to go through before you apply for Google AdSense.",
    editorialByline: "Crestora Digital Editorial",
    visualPattern: "pillars",
    keyTakeaways: [
      "Publish original content that is useful without the ads.",
      "Make the site easy to navigate and open to Google's crawler.",
      "Most reviews take a few days, and some take two to four weeks.",
      "If the site is rejected, fix the whole site, not one page.",
    ],
    sections: [
      {
        id: "content",
        heading: "Content: Would a Reader Come Back?",
        paragraphs: [
          "Google looks at the site as a whole. A small number of complete, original articles on one clear topic is a better start than many thin posts. Each article should fully answer the question in its title.",
          "Google does not publish a minimum number of articles. Be careful with anyone who tells you that a fixed number guarantees approval.",
        ],
      },
      {
        id: "pages",
        heading: "Pages and Navigation",
        paragraphs: ["Visitors and reviewers should understand within seconds who runs the site and where to find things."],
        bulletPoints: [
          "A privacy policy that covers cookies and advertising",
          "About and Contact pages with real information",
          "A clear menu and working internal links",
          "No empty categories, placeholder text or pages under construction",
        ],
      },
      {
        id: "technical",
        heading: "Technical Readiness",
        paragraphs: ["A good site can fail because Google cannot reach it. Check these points in Google Search Console and in a mobile browser."],
        bulletPoints: [
          "Pages are not blocked by robots.txt or a login",
          "A sitemap is submitted and main pages are indexed",
          "Layout and text work on a phone",
          "Pages load quickly and do not jump while loading",
          "The AdSense code is placed on the site you applied with",
        ],
      },
      {
        id: "traffic",
        heading: "Traffic: Slow and Real",
        paragraphs: [
          "Do not buy clicks or visits. Artificial traffic puts the account at risk before it earns anything. Search, newsletters and genuine social posts take longer but build a real audience.",
        ],
      },
      {
        id: "if-rejected",
        heading: "If the Site Is Not Approved",
        paragraphs: [
          "Read the reason shown in your AdSense account, look for the same problem across the whole site, fix it and then request another review. Applying again without changes rarely helps.",
        ],
      },
    ],
    closingNote: "Approval is decided by Google and cannot be guaranteed.",
  },
  {
    slug: "tiktok-shop-setup-guide",
    cover: "/images/services/wall-products.jpg",
    index: "08",
    category: "TikTok Shop",
    title: "How to Start a TikTok Shop: What to Plan First",
    subtitle: "Market, documents, products, shipping and creators, in the order that saves you work.",
    excerpt:
      "Running a TikTok Shop well takes planning. These are the points to settle before your first listing goes live.",
    editorialByline: "Crestora Digital Editorial",
    visualPattern: "grid-split",
    keyTakeaways: [
      "Check that TikTok Shop is open to sellers in your market before you invest.",
      "Choose products that can be understood in a few seconds of video.",
      "Plan dispatch and returns before you plan promotion.",
      "Creators need a clear offer, samples and quick answers.",
    ],
    sections: [
      {
        id: "market",
        heading: "Check Your Market and Documents",
        paragraphs: [
          "TikTok Shop is available in selected countries, and seller requirements differ between them. Expect to provide identity or business documents. Check TikTok's current seller information for your country first, because everything else depends on it.",
        ],
      },
      {
        id: "products",
        heading: "Choose Products That Show Well",
        paragraphs: [
          "Most people do not open TikTok with a shopping list. A product has to explain itself in a short video. Look for a visible result, a simple use and a price that does not need a long decision. Ask yourself:",
        ],
        bulletPoints: [
          "Can the benefit be shown in a few seconds?",
          "Is the category allowed, and does it need extra approval?",
          "Does the margin survive shipping, platform fees and creator commission?",
          "Can your supplier refill stock quickly if a video takes off?",
        ],
      },
      {
        id: "operations",
        heading: "Set Up Shipping and Returns First",
        paragraphs: [
          "A single video can bring many orders in one day. Late dispatch, missing tracking and cancelled orders then affect your shop's standing at the worst moment. Decide who packs, who uploads tracking and who answers buyers before you promote anything.",
        ],
      },
      {
        id: "creators",
        heading: "Work With Creators Like Partners",
        paragraphs: [
          "Affiliate creators choose from many products. A fair commission, a quick sample and a short brief with correct product facts make yours easier to pick. Give them room to speak in their own voice, and make sure every claim in the video is true.",
          "Start with a small group, see which videos lead to orders with few returns and build on those.",
        ],
      },
    ],
    closingNote: "TikTok Shop rules and availability change. Check the current seller policies for your market before you start.",
  },
];

const wordsIn = (a: Omit<InsightArticle, "readTime">) =>
  [...a.keyTakeaways, ...a.sections.flatMap((s) => [...s.paragraphs, ...(s.bulletPoints ?? []), s.callout?.text ?? ""])]
    .join(" ")
    .split(/\s+/).length;

export const INSIGHT_ARTICLES: InsightArticle[] = ARTICLES.map((a) => ({
  ...a,
  readTime: `${Math.max(1, Math.round(wordsIn(a) / 200))} min read`,
}));

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHT_ARTICLES.find((article) => article.slug === slug);
}
