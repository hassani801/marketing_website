/** One source for the inquiry form options and every link that preselects one. */
export interface ContactTopic {
  value: string;
  label: string;
  /** Follow-up question shown once the topic is chosen. */
  detail?: { label: string; options: string[] };
  askBudget?: boolean;
  hint: string;
}

export const CONTACT_TOPICS: ContactTopic[] = [
  {
    value: "eBay Store Management",
    label: "eBay store management",
    detail: {
      label: "Where does the store stand?",
      options: ["I want to start a new store", "I have an active store", "Not sure yet"],
    },
    hint: "Which marketplace do you sell on, roughly how many listings do you have, and what takes up most of your time?",
  },
  {
    value: "eBay Account Reinstatement",
    label: "eBay reinstatement (MC011 / MC999)",
    detail: {
      label: "Which notice did you receive?",
      options: ["MC011", "MC999", "Another code", "I am not sure"],
    },
    hint: "When did the notice arrive, what does it ask for, and have you already replied or appealed?",
  },
  {
    value: "eBay Account Health",
    label: "eBay feedback, defects or violations",
    detail: {
      label: "What is the main issue?",
      options: ["Negative feedback", "Transaction defect rate (TDR)", "Policy violation or removed listing", "Several of these"],
    },
    hint: "What is your current seller level, and when did the problem start?",
  },
  {
    value: "Google AdSense Website",
    label: "Google AdSense website",
    detail: {
      label: "Do you have a website?",
      options: ["No, start from scratch", "Yes, not yet in AdSense", "Yes, AdSense rejected it", "Yes, already showing ads"],
    },
    hint: "Share the website address if you have one, the topic you have in mind and what you want from the site.",
  },
  {
    value: "TikTok Shop Management",
    label: "TikTok Shop management",
    detail: {
      label: "Where does the shop stand?",
      options: ["I want to open a shop", "I have an active shop", "Not sure yet"],
    },
    hint: "Which country do you want to sell in, what do you sell, and do you already work with creators?",
  },
  {
    value: "Upcoming Services",
    label: "Etsy, YouTube or Vinted (coming soon)",
    detail: {
      label: "Which service interests you?",
      options: ["Etsy store management", "YouTube automation", "Vinted store operations", "More than one"],
    },
    askBudget: true,
    hint: "Tell us what you have in mind. We will contact you when the service opens.",
  },
  {
    value: "General Inquiry",
    label: "Something else",
    hint: "What would you like to know?",
  },
];

export const contactHref = (topic: string) => `/contact?subject=${encodeURIComponent(topic)}`;
