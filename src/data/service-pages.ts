import type { ServiceCategory } from "@/data/services";

export interface ServicePageContent {
  slug: string;
  serviceId: ServiceCategory["id"];
  /** Set on the specialised eBay pages; used for breadcrumbs. */
  parentSlug?: string;
  navLabel: string;
  topic: string;
  image: { src: string; alt: string };
  metaTitle: string;
  metaDescription: string;
  h1: string;
  h1Accent: string;
  intro: string;
  /** Short, scannable answer to "is this for me?" */
  fit: string[];
  groupsHeading: [string, string];
  groups: Array<{ heading: string; summary: string; items: string[]; href?: string }>;
  stepsHeading?: [string, string];
  steps?: Array<{ title: string; body: string }>;
  faqs: Array<{ id: string; question: string; answer: string }>;
  related: string[];
  articles: string[];
  closing: [string, string];
}

export const SERVICE_PAGES: ServicePageContent[] = [
  {
    slug: "ebay-store-management",
    serviceId: "ebay",
    navLabel: "eBay store management",
    topic: "eBay Store Management",
    image: { src: "/images/about/focus-commerce.jpg", alt: "Hands writing the address label on a wrapped parcel" },
    metaTitle: "eBay Store Management Services",
    metaDescription:
      "Full eBay store management: product research, listing SEO, pricing, inventory, orders, customer support, returns and account health, with monthly reports.",
    h1: "eBay store management,",
    h1Accent: "handled every day.",
    intro:
      "We run the daily work behind your eBay store, from product research and listings to orders, buyer messages and returns. You keep the account and the decisions. We keep the routine going and report on it in plain language.",
    fit: [
      "You own a store but have no time to run it",
      "You have capital and want to start a store properly",
      "Orders and messages pile up and your seller level suffers",
    ],
    groupsHeading: ["What does eBay store management", "include?"],
    groups: [
      {
        heading: "Daily store operations",
        summary: "One documented routine for products, listings, orders and buyers.",
        items: ["Product Research & Market Analysis", "Product Listing & SEO Optimization", "Pricing & Inventory Management", "Order Processing & Fulfillment Coordination", "Supplier Communication & Coordination", "Customer Support Management", "Returns & Refund Coordination", "Account Health Monitoring", "Sales & Profitability Tracking", "Regular Performance Reporting", "Store Growth & Optimization", "Monthly Closing & Reporting"],
      },
      {
        heading: "Account reinstatement support (MC011 and MC999)",
        summary: "A review of your notice and records, then an evidence-based appeal where it makes sense.",
        href: "/services/ebay-account-reinstatement",
        items: ["Notice and account review", "Invoice and tracking checks", "Appeal preparation", "eBay support follow-up"],
      },
      {
        heading: "Negative feedback removal",
        summary: "Removal requests for feedback that qualifies under eBay policy, and prevention for the rest.",
        href: "/services/ebay-negative-feedback-removal",
        items: ["Feedback analysis", "Eligibility assessment", "Removal and revision requests", "Reputation monitoring"],
      },
      {
        heading: "TDR removal and seller performance",
        summary: "Find the cause of transaction defects, dispute the ones that qualify and stop new ones.",
        href: "/services/ebay-tdr-removal",
        items: ["Transaction defect review", "Order cancellation analysis", "Policy-based removal requests", "Defect prevention"],
      },
    ],
    stepsHeading: ["How does the handover", "work?"],
    steps: [
      { title: "Store review", body: "We look at your listings, seller level, suppliers and open issues. For a new store, we look at your budget and product ideas." },
      { title: "Written scope", body: "You see which tasks we take over, what stays with you and how often you hear from us." },
      { title: "Handover", body: "You give us only the account access the agreed tasks need. Never send a password through our form or by email." },
      { title: "Daily operation and reporting", body: "We run the routine and send a regular report, with a monthly closing." },
    ],
    faqs: [
      { id: "who-owns", question: "Who owns the eBay account?", answer: "You do. The account, the payouts and the business stay in your name. We work inside it with the permissions you grant." },
      { id: "new-store", question: "Can you start an eBay store from zero?", answer: "Yes. We help with setup, category and product research, supplier checks and the first listings. New sellers usually start with selling limits, so growth is planned in steps." },
      { id: "dropshipping", question: "Do you work with dropshipping stores?", answer: "We work with stores that ship from stock or from wholesale suppliers. eBay does not allow sellers to list an item and then buy it from another retailer or marketplace that ships to the customer, so we do not run that model." },
      { id: "profit", question: "How much will my store earn?", answer: "We do not give earnings promises. Results depend on products, capital, competition and demand. You see sales, costs and open issues in your reports." },
    ],
    related: ["ebay-account-reinstatement", "ebay-negative-feedback-removal", "ebay-tdr-removal"],
    articles: ["ebay-wholesale-vs-dropshipping", "understanding-online-business-operations"],
    closing: ["Ready to hand over", "your eBay store?"],
  },
  {
    slug: "ebay-account-reinstatement",
    serviceId: "ebay",
    parentSlug: "ebay-store-management",
    navLabel: "eBay account reinstatement",
    topic: "eBay Account Reinstatement",
    image: { src: "/images/services/wall-folder.jpg", alt: "An open document folder with reports and glasses on a desk" },
    metaTitle: "eBay Account Reinstatement: MC011 & MC999",
    metaDescription:
      "eBay account suspended or restricted? We review your MC011 or MC999 notice, check invoices and tracking, and help prepare an evidence-based appeal.",
    h1: "eBay account reinstatement",
    h1Accent: "support for MC011 and MC999.",
    intro:
      "A restriction or suspension stops your income and raises questions fast. We read the notice with you, check your records and help you send eBay a clear, honest and complete response. The final decision is always eBay's.",
    fit: [
      "Your account shows an MC011 restriction",
      "You received an MC999 suspension notice",
      "An earlier appeal was rejected and you need a second look",
    ],
    groupsHeading: ["What do we do", "for your case?"],
    groups: [
      {
        heading: "MC011: selling restrictions",
        summary: "Sellers usually describe MC011 as a hold while eBay checks information. The answer is complete, matching documents.",
        items: ["Review of the notice and requested items", "Identity and business document checklist", "Supplier invoice verification", "Tracking and delivery validation", "Response drafting and follow-up"],
      },
      {
        heading: "MC999: account suspensions",
        summary: "MC999 is commonly linked to more serious suspensions. The answer starts with the real cause.",
        items: ["Root-cause policy investigation", "Account and linked-issue review", "Corrective action plan", "Formal appeal preparation", "eBay support communication and follow-up"],
      },
      {
        heading: "Policy violations and listing removals",
        summary: "Single issues are easier to solve before they affect the whole account.",
        items: ["Removed listing review", "VeRO notice response support", "Compliance check of active listings", "Account health monitoring"],
      },
    ],
    stepsHeading: ["What happens", "after you contact us?"],
    steps: [
      { title: "Send us the notice", body: "The exact wording, the date and what you have already replied. Please do not send passwords." },
      { title: "Case assessment", body: "We tell you what eBay appears to be asking for, what is missing and whether an appeal is realistic." },
      { title: "Evidence and response", body: "We organize genuine records and prepare the response with you. We never alter documents." },
      { title: "Follow-up and prevention", body: "We track replies and correct the process that caused the problem." },
    ],
    faqs: [
      { id: "guarantee", question: "Can you guarantee that my account is reinstated?", answer: "No, and nobody outside eBay can. We can make sure your response is accurate, complete and focused on what eBay asked for." },
      { id: "codes", question: "What do MC011 and MC999 mean?", answer: "They are reference codes in eBay notices. eBay does not publish a public list of them. Sellers usually report MC011 for restrictions pending verification and MC999 for suspensions. The text of your own notice always counts more than the code." },
      { id: "time", question: "How long does a case take?", answer: "It depends on eBay's review and on how quickly the records are complete. We do not promise a timeline." },
      { id: "new-account", question: "Should I open a new eBay account instead?", answer: "We advise against it. eBay can restrict accounts it links to a suspended one, which can make the situation worse. Resolve the original case first." },
    ],
    related: ["ebay-store-management", "ebay-negative-feedback-removal", "ebay-tdr-removal"],
    articles: ["ebay-mc011-mc999-reinstatement-guide", "understanding-online-business-operations"],
    closing: ["Received a notice?", "Let's read it together."],
  },
  {
    slug: "ebay-negative-feedback-removal",
    serviceId: "ebay",
    parentSlug: "ebay-store-management",
    navLabel: "eBay negative feedback removal",
    topic: "eBay Account Health",
    image: { src: "/images/services/wall-checklist.jpg", alt: "A laptop next to a handwritten checklist" },
    metaTitle: "eBay Negative Feedback Removal Service",
    metaDescription:
      "We check negative eBay feedback against policy, prepare removal and revision requests where it qualifies, and fix the causes behind repeat complaints.",
    h1: "eBay negative feedback removal",
    h1Accent: "that follows the rules.",
    intro:
      "Not every negative rating can be removed, but some should never have stayed. We compare each comment with eBay's feedback policy, request removal where the facts support it and help you prevent the next one.",
    fit: [
      "A buyer left abusive or unrelated feedback",
      "Your positive feedback score has dropped",
      "The same complaint keeps coming back",
    ],
    groupsHeading: ["What does the service", "cover?"],
    groups: [
      {
        heading: "Review and removal requests",
        summary: "Each comment is checked on its own facts before anything is submitted.",
        items: ["Negative Feedback Analysis", "Feedback Removal Eligibility Assessment", "eBay Policy Violation Identification", "Feedback Removal Request Preparation", "Feedback Revision Request Assistance", "eBay Support Communication & Follow-Up"],
      },
      {
        heading: "Reputation and prevention",
        summary: "Most avoidable complaints come from a few gaps in listings, shipping or replies.",
        items: ["Seller Reputation Management", "Feedback Monitoring & Reporting", "Seller Performance Improvement", "Negative Feedback Prevention Strategy"],
      },
    ],
    faqs: [
      { id: "which", question: "Which feedback can be removed from eBay?", answer: "Feedback that breaks eBay's feedback policy, for example abusive language, personal information or attempts to pressure a seller. An honest but unhappy opinion usually stays." },
      { id: "buyer", question: "Can a buyer change negative feedback?", answer: "Yes. After you solve the problem, you can send the buyer a feedback revision request. eBay limits how many you can send and how long after the feedback, so they should be used with care." },
      { id: "guarantee", question: "Do you guarantee removal?", answer: "No. eBay decides. We tell you before we start whether a request has a reasonable basis." },
      { id: "incentives", question: "Can I offer a refund in exchange for better feedback?", answer: "No. Trading refunds or other benefits for feedback breaks eBay policy. Solve the problem first and then ask politely for a revision." },
    ],
    related: ["ebay-tdr-removal", "ebay-account-reinstatement", "ebay-store-management"],
    articles: ["ebay-negative-feedback-removal", "ebay-mc011-mc999-reinstatement-guide"],
    closing: ["Feedback that looks unfair?", "Let's check it."],
  },
  {
    slug: "ebay-tdr-removal",
    serviceId: "ebay",
    parentSlug: "ebay-store-management",
    navLabel: "eBay TDR removal",
    topic: "eBay Account Health",
    image: { src: "/images/about/focus-reporting.jpg", alt: "A printed report with charts, a pen and glasses" },
    metaTitle: "eBay TDR Removal & Seller Performance",
    metaDescription:
      "High transaction defect rate on eBay? We review your defects, request removal where policy allows and fix the cancellations and cases that cause them.",
    h1: "eBay TDR removal",
    h1Accent: "and seller performance.",
    intro:
      "Your transaction defect rate (TDR) is one of the numbers that decide whether eBay rates you Top Rated, Above Standard or Below Standard. We find out where each defect came from, request a correction where policy allows and change the process behind the rest.",
    fit: [
      "Your account is Below Standard or close to it",
      "Out-of-stock cancellations added defects",
      "You lost Top Rated status and want to understand why",
    ],
    groupsHeading: ["What does the service", "cover?"],
    groups: [
      {
        heading: "Defect review and removal requests",
        summary: "A transaction-by-transaction look at what counted against you.",
        items: ["Transaction Defect Rate (TDR) Analysis", "Seller Performance Assessment", "Transaction History & Defect Review", "Defect Removal Eligibility Assessment", "Policy-Based Defect Removal Requests", "eBay Support Communication & Follow-Up", "Order Cancellation Analysis"],
      },
      {
        heading: "Improvement and prevention",
        summary: "A lower rate lasts only when the cause is gone.",
        items: ["Seller Account Health Monitoring", "TDR Improvement Strategy", "Defect Prevention & Risk Management", "Ongoing Seller Performance Monitoring"],
      },
    ],
    faqs: [
      { id: "what", question: "What is the transaction defect rate on eBay?", answer: "It is the share of your transactions with a defect: orders you cancelled, for example because an item was out of stock, and cases that were closed without you resolving them." },
      { id: "limit", question: "What defect rate is too high?", answer: "Under eBay's published seller standards, sellers must stay at or below 2% to avoid Below Standard, and at or below 0.5% for Top Rated. Requirements can vary by region and change, so check your Seller Hub." },
      { id: "late", question: "Do late shipments count as transaction defects?", answer: "No. eBay tracks the late shipment rate separately. It still affects Top Rated status, so we review both." },
      { id: "remove", question: "Can every defect be removed?", answer: "No. A request makes sense when a defect was recorded in error or the cause was outside your control and eBay policy covers it. Other defects leave the calculation as the evaluation period moves on." },
    ],
    related: ["ebay-negative-feedback-removal", "ebay-store-management", "ebay-account-reinstatement"],
    articles: ["understanding-online-business-operations", "ebay-negative-feedback-removal"],
    closing: ["Seller level at risk?", "Let's find the cause."],
  },
  {
    slug: "google-adsense",
    serviceId: "adsense",
    navLabel: "Google AdSense websites",
    topic: "Google AdSense Website",
    image: { src: "/images/about/focus-publishing.jpg", alt: "A laptop with an article on screen, beside coffee and printed pages" },
    metaTitle: "Google AdSense Website & Approval Service",
    metaDescription:
      "We build AdSense-ready websites: niche and keyword research, development, original SEO content, approval preparation, ad placement and revenue reports.",
    h1: "Google AdSense websites,",
    h1Accent: "from first idea to ad revenue.",
    intro:
      "We plan, build and run content websites that are made for readers first. That includes the niche, the website, the articles, the AdSense application and the ongoing management. You do not need an existing site.",
    fit: [
      "You want to own a content website but not write it yourself",
      "AdSense rejected your site and you do not know why",
      "Your site shows ads but nobody looks after it",
    ],
    groupsHeading: ["Four stages,", "one team."],
    groups: [
      { heading: "Stage 1: Niche research and website creation", summary: "The right topic on a fast, mobile-friendly website.", items: ["Niche & Market Research", "Keyword & Competitor Research", "Domain planning and registration", "Complete Website Setup & Development", "Core Web Vitals optimization"] },
      { heading: "Stage 2: SEO content and policy pages", summary: "Original, useful articles and the pages visitors and Google expect.", items: ["SEO Content Creation & Publishing", "Website SEO Optimization", "Content & Blog Management", "Privacy Policy, Terms, Disclaimer, About and Contact pages"] },
      { heading: "Stage 3: AdSense approval preparation", summary: "A full readiness check, then the application. Google makes the decision.", items: ["Google AdSense Setup", "Website Readiness & Approval Preparation", "Search Console setup and indexing checks", "Google AdSense Integration"] },
      { heading: "Stage 4: Ad optimization and management", summary: "Ongoing work on content, ads, policy and reporting.", items: ["Ad Placement & Optimization", "Complete Website Management", "AdSense Account Monitoring", "Policy Compliance & Account Health Monitoring", "Website Traffic & Performance Tracking", "Daily Revenue Monitoring", "Monthly Revenue Reporting", "Complete Website Monetization Management", "Business Growth & Revenue Optimization Strategy"] },
    ],
    faqs: [
      { id: "approval", question: "Do you guarantee Google AdSense approval?", answer: "No. Google reviews each site itself. We prepare the site against Google's published requirements, and if it is not approved we look at the reason given and tell you what needs to change." },
      { id: "rejected", question: "Can you help if AdSense rejected my website?", answer: "Yes. We review content quality, navigation, policy pages and technical access, then give you a list of what to fix, or fix it for you." },
      { id: "time", question: "How long does the AdSense review take?", answer: "Google says most reviews take a few days and some take two to four weeks. Building the site and its content before that takes longer and depends on the scope." },
      { id: "income", question: "How much can an AdSense website earn?", answer: "It varies widely with traffic, audience location, topic and advertiser demand. We report real numbers and do not promise any in advance." },
    ],
    related: ["ebay-store-management", "tiktok-shop-management", "upcoming-assets"],
    articles: ["google-adsense-approval-checklist", "building-sustainable-digital-businesses"],
    closing: ["A website idea,", "or a rejected one?"],
  },
  {
    slug: "tiktok-shop-management",
    serviceId: "tiktok",
    navLabel: "TikTok Shop management",
    topic: "TikTok Shop Management",
    image: { src: "/images/services/wall-products.jpg", alt: "Household products arranged on a wooden table" },
    metaTitle: "TikTok Shop Management Services",
    metaDescription:
      "TikTok Shop management from setup to growth: product research, listing SEO, orders, shipping, returns, affiliate and creator coordination and shop health.",
    h1: "TikTok Shop management,",
    h1Accent: "from setup to daily operations.",
    intro:
      "A TikTok Shop needs products that fit, listings that convert, orders that arrive on time and creators who want to show them. We manage all four, so you can focus on the business.",
    fit: [
      "You want to open a TikTok Shop and need a proper start",
      "Your shop gets orders but shipping and support fall behind",
      "You want to work with creators but have no process for it",
    ],
    groupsHeading: ["What does TikTok Shop management", "include?"],
    groups: [
      { heading: "Shop setup and account care", summary: "A correct setup and steady attention to policy and shop health.", items: ["TikTok Shop Setup", "Seller Account Management", "Account Health Management", "Policy Compliance"] },
      { heading: "Products and listings", summary: "Items that suit the platform, presented clearly and priced with care.", items: ["Product Research", "Product Sourcing", "Product Listing & Optimization", "Product SEO", "Inventory Management", "Pricing Management"] },
      { heading: "Orders and customer care", summary: "Fast, traceable fulfillment and friendly answers.", items: ["Order Processing", "Order Fulfillment", "Dropshipping & Wholesale Operations", "Supplier Management", "Shipping & Tracking Management", "Customer Support", "Returns & Refund Management"] },
      { heading: "Creators, promotion and growth", summary: "Attention for your products, with numbers you can follow.", items: ["Affiliate Marketing", "Influencer & Creator Collaboration", "Product Promotion", "Sales & Performance Monitoring", "Store Management & Growth Strategy"] },
    ],
    stepsHeading: ["How does it", "start?"],
    steps: [
      { title: "Market check", body: "We confirm that TikTok Shop is open to sellers in your country and which documents it asks for." },
      { title: "Products and scope", body: "We look at your products or research suitable ones, then agree the scope in writing." },
      { title: "Setup and first listings", body: "Shop settings, shipping, returns and the first optimized listings go live." },
      { title: "Daily operation", body: "Orders, support, creators and shop health, with a regular report." },
    ],
    faqs: [
      { id: "country", question: "Is TikTok Shop available in my country?", answer: "TikTok Shop is open in selected countries, and the list changes. Seller requirements differ too. Tell us where you are based and where you want to sell, and we will check." },
      { id: "videos", question: "Do you make the TikTok videos?", answer: "This service covers the shop and the coordination of affiliates and creators who make videos about your products. If you need your own video production, tell us and we will discuss it." },
      { id: "followers", question: "Do I need many followers to start?", answer: "You do not need a large audience to sell through affiliates, because creators show the products to theirs. Requirements for individual features can differ by market." },
      { id: "dropship", question: "Can I dropship on TikTok Shop?", answer: "Rules for sourcing and shipping differ by market, and late dispatch affects your shop. We check your model against the current rules before we list anything." },
    ],
    related: ["ebay-store-management", "google-adsense", "upcoming-assets"],
    articles: ["tiktok-shop-setup-guide", "understanding-online-business-operations"],
    closing: ["Ready to open", "your TikTok Shop?"],
  },
  {
    slug: "upcoming-assets",
    serviceId: "upcoming",
    navLabel: "Etsy, YouTube and Vinted",
    topic: "Upcoming Services",
    image: { src: "/images/about/gallery-1.jpg", alt: "A long desk by tall windows in morning light" },
    metaTitle: "Etsy, YouTube Automation & Vinted",
    metaDescription:
      "Etsy store management, YouTube automation and Vinted store operations are our next services. Register your interest and hear from us when they open.",
    h1: "Etsy, YouTube automation and Vinted",
    h1Accent: "are coming next.",
    intro:
      "We are building the routines and compliance checks for three more platforms. They are not open for clients yet. Register your interest and we will contact you when a service opens.",
    fit: [
      "You plan to open an Etsy shop",
      "You want a YouTube channel without being on camera",
      "You sell second-hand items in the UK or Europe",
    ],
    groupsHeading: ["What will each service", "cover?"],
    groups: [
      { heading: "Etsy store management", summary: "Planned for handmade, print-on-demand and digital product shops.", items: ["Etsy Store Setup", "Seller Account Management", "Product Research", "Niche Research", "Product Sourcing", "Digital Product Research", "Physical Product Research", "Product Listing Creation", "Listing SEO Optimization", "Product Title & Description Optimization", "Tags & Keywords Research", "Product Image Optimization", "Pricing Management", "Inventory Management", "Order Processing", "Order Fulfillment", "Supplier Coordination", "Customer Support", "Returns & Refund Management", "Etsy Ads Management", "Sales & Performance Monitoring", "Shop Health Management", "Etsy Policy Compliance", "Complete Etsy Store Management", "Business Growth Strategy"] },
      { heading: "YouTube automation", summary: "Planned for faceless channels, from niche to monetization.", items: ["YouTube Channel Setup", "Niche Research & Selection", "Competitor Analysis", "Content Strategy & Planning", "Video Topic Research", "Script Writing", "AI-Powered Content Creation", "AI Voiceover Generation", "Video Editing", "Stock Footage & Visuals", "Thumbnail Design", "SEO-Optimized Titles & Descriptions", "Tags & Keywords Research", "Video Uploading & Scheduling", "YouTube Shorts Creation", "Long-Form Video Production", "Channel Branding & Optimization", "Audience Growth Strategy", "Monetization Setup & Guidance", "YouTube Analytics & Performance Tracking", "Channel Management", "Complete YouTube Automation"] },
      { heading: "Vinted store operations", summary: "Planned for resale in European and UK marketplaces.", items: ["Resale inventory management", "Listing optimization", "Customer handling"] },
    ],
    faqs: [
      { id: "when", question: "When will these services open?", answer: "We have not announced dates. We contact everyone who registers interest when a service opens." },
      { id: "cost", question: "Does registering cost anything?", answer: "No. It is free and does not commit you to anything." },
      { id: "now", question: "What can I start with today?", answer: "eBay store management, Google AdSense websites and TikTok Shop management are open now." },
    ],
    related: ["ebay-store-management", "google-adsense", "tiktok-shop-management"],
    articles: ["digital-asset-management-fundamentals", "building-sustainable-digital-businesses"],
    closing: ["Want to hear first?", "Register your interest."],
  },
];

export const getServicePage = (slug: string) => SERVICE_PAGES.find((p) => p.slug === slug);
