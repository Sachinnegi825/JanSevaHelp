import DOMPurify from "isomorphic-dompurify";


// lib/constants.ts

export const BRAND_COLORS = {
  primary: "indigo-600",
  primaryHover: "indigo-700",
  secondary: "emerald-500", // For benefits and success
  textDark: "slate-900",
  textMuted: "slate-500",
  bgLight: "slate-50",
};

export const POPULAR_SCHEMES =[
  {
    id: "pm-kisan",
    name: "PM Kisan Samman Nidhi",
    category: "Agriculture",
    benefit: "₹6,000 / year",
    description: "Direct income support for landholding farmers across India.",
    iconColor: "text-emerald-500",
    bgColor: "bg-emerald-50",
  },
  {
    id: "pm-awas",
    name: "PM Awas Yojana",
    category: "Housing",
    benefit: "Home Loan Subsidy",
    description: "Credit-linked subsidy scheme for affordable housing.",
    iconColor: "text-indigo-500",
    bgColor: "bg-indigo-50",
  },
  {
    id: "ayushman",
    name: "Ayushman Bharat",
    category: "Healthcare",
    benefit: "₹5 Lakh Cover",
    description: "Premium health insurance coverage for vulnerable families.",
    iconColor: "text-rose-500",
    bgColor: "bg-rose-50",
  },
];

export const STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
];

export const CATEGORIES = [
  "Agriculture & Farmers",
  "Fisheries & Animal Husbandry",
  "Education & School Meals",
  "Healthcare & Insurance",
  "Housing & Urban/Rural Development",
  "Employment & Skill Development",
  "Women & Child Welfare",
  "Social Security & Pensions",
  "Food & Nutrition Security",
  "Finance & Loans", // ← Merged Banking + Microfinance + Loans
  "Business & Startups",
  "Energy & Renewable",
  "Water & Sanitation",
  "Property & Land Rights",
  "Digital Services & Identity",
];



export function cleanHTML(html: string) {
  if (!html) return "";

  let cleaned = DOMPurify.sanitize(html);

  cleaned = cleaned.replace(/(<br\s*\/?>\s*){2,}/g, "<br>");
  cleaned = cleaned.replace(/<p>\s*<\/p>/g, "");
  cleaned = cleaned.replace(/\n\s*\n/g, "\n");

  return cleaned;
}