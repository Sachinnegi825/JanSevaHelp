export interface FAQ {
  question: string;
  answer: string;
}

export interface ServiceRules {
  occupation?: string;
  incomeMax?: number;
  ageMin?: number;
  state?: string;
}

export interface IService {
  _id: string;
  name: string;
  slug: string;
  type: 'scheme' | 'service';
  category: string;
  summary: string;
  description?: string;
  imageUrl?: string;
  eligibility: string[];
  rules: ServiceRules;
  documents: string[];
  steps: string[];
  officialLink: string;
  otherLink?: string;
  faqs: FAQ[];
  lastUpdated: string | null;
}
