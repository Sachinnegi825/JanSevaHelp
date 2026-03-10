"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { STATES, CATEGORIES } from "../admin/FilterDropdowns";

export default function FormFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname(); // This tells us if we are on /schemes or /services

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    // Set or delete the parameter based on selection
    if (value && value !== "all") {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    // Always resets to page 1 when a filter is changed
    params.delete("page");

    // Dynamically pushes to the current page (works for both /schemes and /services)
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-black text-lg text-slate-900">Filters</h3>

        {/* Clear Filters Button (Only shows if filters are active) */}
        {(searchParams.has("state") || searchParams.has("category")) && (
          <button
            onClick={() => router.push(pathname)}
            className="text-xs cursor-pointer font-bold text-red-500 hover:text-red-700 underline"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Category Filter */}
      <div>
        <label className="text-xs font-bold uppercase text-slate-400">
          Category
        </label>
        <select
          value={searchParams.get("category") || "all"}
          onChange={(e) => updateFilter("category", e.target.value)}
          className="w-full mt-2 p-3 border rounded-xl bg-slate-50 font-medium text-slate-700 cursor-pointer focus:ring-2 focus:ring-indigo-600 outline-none capitalize"
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat.toLowerCase()}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* State Filter */}
      <div>
        <label className="text-xs font-bold uppercase text-slate-400">
          State
        </label>
        <select
          value={searchParams.get("state") || "all"}
          onChange={(e) => updateFilter("state", e.target.value)}
          className="w-full mt-2 p-3 border rounded-xl bg-slate-50 font-medium text-slate-700 cursor-pointer focus:ring-2 focus:ring-indigo-600 outline-none"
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
