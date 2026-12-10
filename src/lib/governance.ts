import type { SiteImageSlot } from "@/lib/siteImages";

export const draftNotice = "[DRAFT, PENDING LEGAL AND GOVERNANCE REVIEW]";
export const governancePages: { path: string; title: string; hero: SiteImageSlot; sections: string[]; form?: "complaints-feedback" | "accessibility-report" }[] = [
  { path: "/privacy", title: "Privacy Policy", hero: "about.hero", sections: ["Information we collect", "How information is used", "Access, retention and sharing", "Your privacy enquiries"] },
  { path: "/cookies", title: "Cookie Notice", hero: "about.hero", sections: ["Necessary hosting cookies", "Website analytics", "Other website services", "Your choices"] },
  { path: "/safeguarding", title: "Safeguarding Statement", hero: "about.hero", sections: ["Scope and responsibilities", "Safeguarding concerns", "Reporting and response", "Review and accountability"] },
  { path: "/photography-media-consent", title: "Photography and Media Consent", hero: "about.hero", sections: ["Photography and recording", "Consent and publication", "Children and supported consent", "Requests about existing media"] },
  { path: "/complaints", title: "Complaints and Feedback", hero: "contact.hero", sections: ["How to raise a concern", "Confidential handling", "Review and response", "Escalation and follow-up"], form: "complaints-feedback" },
  { path: "/terms", title: "Terms of Use", hero: "about.hero", sections: ["Using this website", "Information and external services", "Content and intellectual property", "Contact and review"] },
  { path: "/accessibility", title: "Accessibility Statement", hero: "about.hero", sections: ["Accessibility commitment", "Known limitations", "Alternative formats", "Review and improvement"], form: "accessibility-report" },
];

export const analyticsDisclosure = [
  "Lovable's visitor analytics uses no cookies, stores nothing on your device, doesn't keep IP addresses and doesn't identify visitors.",
  "It records pages visited, where visitors came from, their country, browser, operating system and device type, how long they stay, how fast pages load, errors and clicks on buttons and links. Detailed data is kept for 90 days and daily summaries for a year.",
  "We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal.",
  "We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and doesn't identify you.",
];
export const hostingDisclosure = "Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.";