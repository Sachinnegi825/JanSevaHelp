"use client";

import { useState } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { STATES, CATEGORIES } from "../admin/FilterDropdowns";
import { Filter, X, ChevronDown } from "lucide-react";

export default function FormFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const activeCategory = searchParams.get("category");
  const activeState = searchParams.get("state");
  const hasFilters = activeCategory || activeState;

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "all") params.set(key, value);
    else params.delete(key);

    params.delete("page");
    router.push(`${pathname}?${params.toString()}`);
  };

  const clearFilters = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("category");
    params.delete("state");
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`);
    setIsMobileOpen(false);
  };

  const FiltersContent = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <h3 className="font-black text-lg text-slate-800 flex items-center gap-2">
          <Filter className="h-5 w-5 text-indigo-600" /> Filters
        </h3>
        {hasFilters && (
          <button
            onClick={clearFilters}
            className="cursor-pointer text-xs font-bold text-red-500 hover:text-red-600 bg-red-50 hover:bg-red-100 px-2 py-1 rounded-md transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Category */}
      <div className="space-y-3">
        <label className="text-xs font-bold uppercase tracking-widest text-slate-400">
          Category
        </label>
        <div className="relative group">
          <select
            value={activeCategory || "all"}
            onChange={(e) => updateFilter("category", e.target.value)}
            className="w-full appearance-none p-3.5 pr-10 border border-slate-200 rounded-xl bg-white text-slate-700 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all cursor-pointer hover:border-indigo-300"
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat.toLowerCase()}>
                {cat}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none group-hover:text-indigo-500 transition-colors" />
        </div>
      </div>

      {/* State */}
      <div className="space-y-3">
        <label className="text-xs font-bold uppercase tracking-widest text-slate-400">
          State
        </label>
        <div className="relative group">
          <select
            value={activeState || "all"}
            onChange={(e) => updateFilter("state", e.target.value)}
            className="w-full appearance-none p-3.5 pr-10 border border-slate-200 rounded-xl bg-white text-slate-700 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all cursor-pointer hover:border-indigo-300"
          >
            <option value="all">All India</option>
            {STATES.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none group-hover:text-indigo-500 transition-colors" />
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Trigger Button */}
      <div className="md:hidden mb-6">
        <button
          onClick={() => setIsMobileOpen(true)}
          className="cursor-pointer w-full flex items-center justify-center gap-2 bg-white border border-slate-200 p-4 rounded-2xl font-bold text-slate-700 hover:bg-slate-50 hover:border-indigo-200 transition-all shadow-sm"
        >
          <Filter className="h-5 w-5 text-indigo-600" />
          <span>Filter & Sort Options</span>
          {hasFilters && (
            <span className="ml-2 bg-indigo-600 text-white text-xs px-2 py-0.5 rounded-full">
              {(activeCategory ? 1 : 0) + (activeState ? 1 : 0)}
            </span>
          )}
        </button>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden md:block bg-white p-6 rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] animate-in fade-in slide-in-from-bottom-8 duration-700 hover:shadow-xl hover:border-indigo-100 transition-all">
        <FiltersContent />
      </div>

      {/* Mobile Drawer (Modal) */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center md:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setIsMobileOpen(false)}
          />
          {/* Content */}
          <div className="relative w-full sm:w-[400px] bg-slate-50 rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl animate-in slide-in-from-bottom-full sm:slide-in-from-bottom-8 duration-300">
            <button
              onClick={() => setIsMobileOpen(false)}
              className="absolute top-4 right-4 p-2 bg-white rounded-full text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors shadow-sm cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <FiltersContent />
            <button
              onClick={() => setIsMobileOpen(false)}
              className="w-full mt-8 bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 transition-colors cursor-pointer"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </>
  );
}
