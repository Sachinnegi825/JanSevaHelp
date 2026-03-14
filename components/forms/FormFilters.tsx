"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { STATES, CATEGORIES } from "../admin/FilterDropdowns";

export default function FormFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "all") params.set(key, value);
    else params.delete(key);

    params.delete("page");
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="space-y-6">
      <h3 className="font-black text-lg">Filters</h3>

      {/* Category */}
      <div>
        <label className="text-xs font-bold uppercase text-slate-400">
          Category
        </label>
        <select
          value={searchParams.get("category") || "all"}
          onChange={(e) => updateFilter("category", e.target.value)}
          className="w-full mt-2 p-3 border rounded-xl bg-slate-50 font-bold"
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat.toLowerCase()}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* State */}
      <div>
        <label className="text-xs font-bold uppercase text-slate-400">
          State
        </label>
        <select
          value={searchParams.get("state") || "all"}
          onChange={(e) => updateFilter("state", e.target.value)}
          className="w-full mt-2 p-3 border rounded-xl bg-slate-50 font-bold"
        >
          <option value="all">All India</option>
          {STATES.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
