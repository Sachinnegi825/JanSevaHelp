"use client";
import { useRouter, useSearchParams } from "next/navigation";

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

export default function FilterDropdowns() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const update = (key: string, val: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (val) params.set(key, val);
    else params.delete(key);
    router.push(`/admin/list?${params.toString()}`);
  };

  return (
    <div className="flex flex-wrap gap-4 mb-6 bg-white p-4 rounded-xl border shadow-sm">
      <select
        onChange={(e) => update("type", e.target.value)}
        className="p-2 border rounded-lg bg-slate-50"
      >
        <option value="">Type: All</option>
        <option value="scheme">Scheme</option>
        <option value="service">Service</option>
      </select>

      <select
        onChange={(e) => update("category", e.target.value)}
        className="p-2 border rounded-lg bg-slate-50"
      >
        <option value="">Category: All</option>
        {CATEGORIES.map((cat) => (
          <option key={cat} value={cat.toLowerCase()}>
            {cat}
          </option>
        ))}
      </select>

      <select
        onChange={(e) => update("state", e.target.value)}
        className="p-2 border rounded-lg bg-slate-50"
      >
        <option value="all">State: All India</option>
        {STATES.map((state) => (
          <option key={state} value={state}>
            {state}
          </option>
        ))}
      </select>

      <button
        onClick={() => router.push("/admin/list")}
        className="px-4 py-2 text-red-600 font-bold border border-red-200 rounded-lg bg-red-50"
      >
        Reset
      </button>
    </div>
  );
}
