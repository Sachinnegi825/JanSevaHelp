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

export interface ServiceTranslation {
  name?: string;
  summary?: string;
  description?: string;
  eligibility?: string[];
  documents?: string[];
  steps?: string[];
  faqs?: FAQ[];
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
  introducedDate?: string;
  faqs: FAQ[];
  hi?: ServiceTranslation;
  lastUpdated: string | null;
}

export interface ServiceFormValues extends Omit<IService, 'eligibility' | 'documents' | 'steps' | 'faqs' | 'rules' | 'introducedDate'> {
  ageMin?: number;
  incomeMax?: number;
  occupation?: string;
  state?: string;
  introducedDate?: string;
  eligibility: string;
  documents: string;
  steps: string;
  faqs: string;
}
