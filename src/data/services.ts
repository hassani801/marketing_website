export type ServiceAvailability = "active" | "planned";

export interface ServicePillar {
  title: string;
  description: string;
}

export interface ServiceCategory {
  id: "ebay" | "adsense" | "upcoming";
  index: string;
  availability: ServiceAvailability;
  availabilityLabel: string;
  eyebrow: string;
  title: string;
  italicAccent: string;
  shortDescription: string;
  editorialLead: string;
  overview: string[];
  pillars: ServicePillar[];
  governanceNote: string;
  ctaLabel: string;
  ctaHref: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "ebay",
    index: "01",
    availability: "active",
    availabilityLabel: "Active Service Category",
    eyebrow: "Digital Commerce Operations",
    title: "eBay Store",
    italicAccent: "Management",
    shortDescription:
      "Structured day-to-day store management covering catalog organization, supplier workflow coordination, policy adherence, and clear operational reporting.",
    editorialLead:
      "Building and running an eBay store requires disciplined inventory systems, careful marketplace compliance, and attentive daily execution.",
    overview: [
      "Crestora Digital manages eBay store operations end-to-end with an emphasis on account health, structured product selection, and customer experience consistency.",
      "Rather than chasing short-term shortcuts, our workflows prioritize policy-compliant sourcing practices, clean listing presentation, timely order coordination, and transparent periodic reviews. Commercial outcomes in digital commerce depend on market demand, product economics, and platform policies, so we focus on sound execution rather than promising specific sales or profit figures.",
    ],
    pillars: [
      {
        title: "Catalog & Listing Architecture",
        description:
          "Structured product research, accurate item specifications, clear pricing frameworks, and consistent listing hygiene designed for buyer clarity.",
      },
      {
        title: "Inventory & Fulfillment Discipline",
        description:
          "Coordinated stock tracking, supplier verification habits, dispatch monitoring, and proactive exception handling to safeguard delivery reliability.",
      },
      {
        title: "Account Health & Policy Stewardship",
        description:
          "Ongoing monitoring of marketplace standards, customer service responsiveness, and dispute prevention to protect long-term store standing.",
      },
      {
        title: "Periodic Operational Reporting",
        description:
          "Clear summaries of store activity, listing updates, fulfillment status, and operational priorities so capital owners maintain visibility without daily workload.",
      },
    ],
    governanceNote:
      "eBay is a trademark of eBay Inc. Crestora Digital provides independent store management services and does not guarantee specific sales volume, revenue, or profit levels.",
    ctaLabel: "Discuss eBay Store Management",
    ctaHref: "/contact?subject=eBay%20Store%20Management",
  },
  {
    id: "adsense",
    index: "02",
    availability: "active",
    availabilityLabel: "Active Service Category",
    eyebrow: "Digital Publishing & Advertising Assets",
    title: "Google AdSense",
    italicAccent: "Asset Management",
    shortDescription:
      "Disciplined digital publishing management focused on editorial quality, technical site hygiene, policy compliance, and structured monetization oversight.",
    editorialLead:
      "Sustainable digital publishing properties are built on genuinely useful content, sound technical architecture, and strict adherence to advertising standards.",
    overview: [
      "Crestora Digital builds and manages content-driven web properties monetized through Google AdSense, treating each site as a long-term editorial and technical asset.",
      "Our management scope spans site architecture, editorial planning, user-experience refinement, core web performance, and policy alignment. Advertising revenue fluctuates with audience behavior, seasonality, search visibility, and advertiser demand—which is why our focus remains on durable publishing quality rather than income guarantees.",
    ],
    pillars: [
      {
        title: "Editorial Strategy & Content Quality",
        description:
          "Structured topic planning and original, reader-first publishing workflows aimed at building lasting topical relevance and genuine audience utility.",
      },
      {
        title: "Technical & Performance Hygiene",
        description:
          "Clean site architecture, responsive readability, fast page delivery, and ongoing maintenance that support both reader retention and search accessibility.",
      },
      {
        title: "Policy Compliance & Ad Experience",
        description:
          "Careful adherence to publisher guidelines and balanced ad placement so monetization never degrades reader trust or page usability.",
      },
      {
        title: "Transparent Publishing Reviews",
        description:
          "Regular visibility into editorial output, site health milestones, and monetization hygiene without exaggerated forecasts.",
      },
    ],
    governanceNote:
      "Google and Google AdSense are trademarks of Google LLC. Crestora Digital operates independently and makes no guaranteed income or traffic claims.",
    ctaLabel: "Discuss Google AdSense Assets",
    ctaHref: "/contact?subject=Google%20AdSense%20Asset%20Management",
  },
  {
    id: "upcoming",
    index: "03",
    availability: "planned",
    availabilityLabel: "Planned Future Expansion",
    eyebrow: "Roadmap — Not Currently Available",
    title: "Upcoming Digital",
    italicAccent: "Assets",
    shortDescription:
      "Additional digital asset categories currently in internal evaluation and operational framework design, planned for disciplined future rollout.",
    editorialLead:
      "We expand into new digital asset categories only after operational playbooks, compliance standards, and reporting structures are thoroughly defined.",
    overview: [
      "Today, Crestora Digital's active management capabilities are concentrated strictly on eBay store management and Google AdSense digital publishing assets.",
      "As part of our long-term roadmap, we are evaluating additional digital commerce and online business models that fit our standards for operational repeatability, clear risk management, and transparent reporting. These categories are planned future initiatives and are not currently offered as active services.",
    ],
    pillars: [
      {
        title: "Operational Playbook First",
        description:
          "Every candidate category undergoes internal workflow validation before being introduced, ensuring capability precedes capital allocation.",
      },
      {
        title: "Compliance & Sustainability Screening",
        description:
          "We evaluate platform stability, policy transparency, and long-term operational viability before committing to any new asset class.",
      },
      {
        title: "Clear Reporting Compatibility",
        description:
          "Future categories must support the same straightforward operational visibility and dedicated handling standards applied to our active services.",
      },
      {
        title: "Direct Updates Upon Launch",
        description:
          "Prospective partners interested in future expansion categories may register their interest directly through our contact channel.",
      },
    ],
    governanceNote:
      "Upcoming Digital Assets represent planned future expansion areas only and are not currently available for onboarding.",
    ctaLabel: "Register Interest in Future Categories",
    ctaHref: "/contact?subject=Upcoming%20Digital%20Assets",
  },
];
