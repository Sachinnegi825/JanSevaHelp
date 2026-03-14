"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, Loader2, X } from "lucide-react";
import { Input } from "./input";

export function SearchInput({ placeholder = "Search schemes, services..." }: { placeholder?: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  
  const currentSearch = searchParams.get("q") || "";
  const [value, setValue] = useState(currentSearch);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (value !== currentSearch) {
        const params = new URLSearchParams(searchParams);
        if (value) {
          params.set("q", value);
        } else {
          params.delete("q");
        }
        // Reset to page 1 on new search
        params.delete("page");
        
        startTransition(() => {
          router.push(`?${params.toString()}`, { scroll: false });
        });
      }
    }, 500); // 500ms debounce

    return () => clearTimeout(timer);
  }, [value, currentSearch, router, searchParams]);

  const handleClear = () => {
    setValue("");
    const params = new URLSearchParams(searchParams);
    params.delete("q");
    params.delete("page");
    router.push(`?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="relative group w-full max-w-xl mx-auto mb-8">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors">
        {isPending ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : (
          <Search className="w-5 h-5" />
        )}
      </div>
      <Input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="pl-12 pr-12 h-14 bg-white border-slate-200 rounded-2xl shadow-sm focus-visible:ring-indigo-600 focus-visible:border-indigo-600 text-base font-medium transition-all group-hover:shadow-md"
      />
      {value && (
        <button
          onClick={handleClear}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors p-1"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
