import { IService } from "./types";

export type Lang = "en" | "hi";

export function getLocalizedService(service: IService, lang: Lang) {
  if (lang !== "hi" || !service.hi) {
    return {
      name: service.name,
      summary: service.summary,
      description: service.description || "",
      eligibility: service.eligibility || [],
      documents: service.documents || [],
      steps: service.steps || [],
      faqs: service.faqs || [],
    };
  }

  return {
    name: service.hi.name || service.name,
    summary: service.hi.summary || service.summary,
    description: service.hi.description || service.description || "",
    eligibility:
      service.hi.eligibility && service.hi.eligibility.length > 0
        ? service.hi.eligibility
        : service.eligibility || [],
    documents:
      service.hi.documents && service.hi.documents.length > 0
        ? service.hi.documents
        : service.documents || [],
    steps:
      service.hi.steps && service.hi.steps.length > 0
        ? service.hi.steps
        : service.steps || [],
    faqs:
      service.hi.faqs && service.hi.faqs.length > 0
        ? service.hi.faqs
        : service.faqs || [],
  };
}

export const DETAIL_LABELS = {
  en: {
    overview: "Overview (Iske Baare Mein)",
    eligibility: "Who is Eligible? (Kaun Apply Kar Sakta Hai?)",
    documents: "Documents Required (Zaroori Dastavez)",
    steps: "How to Apply (Form Kaise Bhare)",
    faqs: "Frequently Asked Questions (Aksar Puche Jane Wale Sawal)",
    officialBtn: "Visit Official Government Website",
    lastUpdated: "Last Updated",
    introduced: "Introduced",
    switchToLabel: "हिंदी में पढ़ें",
    relatedTitle: "Related Schemes & Services",
  },
  hi: {
    overview: "योजना का विवरण (Overview)",
    eligibility: "पात्रता (कौन आवेदन कर सकता है?)",
    documents: "आवश्यक दस्तावेज़ (Documents Required)",
    steps: "आवेदन कैसे करें (Step-by-Step प्रक्रिया)",
    faqs: "अक्सर पूछे जाने वाले प्रश्न (FAQ)",
    officialBtn: "आधिकारिक सरकारी वेबसाइट पर जाएं",
    lastUpdated: "अंतिम अपडेट",
    introduced: "शुरुआत",
    switchToLabel: "Read in English",
    relatedTitle: "संबंधित योजनाएं और सेवाएं",
  },
} as const;
