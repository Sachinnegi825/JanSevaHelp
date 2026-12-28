import Link from "next/link";
import { CATEGORIES, STATES } from "@/lib/constants";
import { FolderOpen, MapPin, ChevronRight } from "lucide-react";

export default function CategoryGrid({ lang = "en" }: { lang?: "en" | "hi" }) {
  const isHi = lang === "hi";
  return (
    <section className="py-16 bg-slate-50">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* The 2-Column "Sarkari" Style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* BOX 1: CATEGORIES */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden flex flex-col h-full">
            <div className="bg-slate-900 p-4 text-center">
              <h3 className="text-xl font-black text-white flex items-center justify-center gap-2 tracking-wide uppercase">
                <FolderOpen className="h-5 w-5" /> {isHi ? "श्रेणी के अनुसार खोजें" : "Browse by Category"}
              </h3>
            </div>
            <ul className="flex-1 divide-y divide-slate-100">
              {CATEGORIES.map((cat) => (
                <li
                  key={cat}
                  className="group hover:bg-slate-50 transition-colors"
                >
                  <Link
                    href={`/schemes?category=${encodeURIComponent(cat.toLowerCase())}`}
                    className="flex items-center gap-2 p-4"
                  >
                    <ChevronRight className="h-5 w-5 text-slate-400 group-hover:text-slate-900" />
                    <span className="font-bold text-slate-700 group-hover:text-slate-900">
                      {cat} Schemes
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* BOX 2: STATES */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden flex flex-col h-full">
            <div className="bg-slate-900 p-4 text-center">
              <h3 className="text-xl font-black text-white flex items-center justify-center gap-2 tracking-wide uppercase">
                <MapPin className="h-5 w-5" /> {isHi ? "राज्य के अनुसार खोजें" : "Browse by State"}
              </h3>
            </div>
            <ul className="flex-1 divide-y divide-slate-100">
              {STATES.slice(0, 14).map((state) => (
                <li
                  key={state}
                  className="group hover:bg-slate-50 transition-colors"
                >
                  <Link
                    href={`/schemes?state=${encodeURIComponent(state)}`}
                    className="flex items-center gap-2 p-4"
                  >
                    <ChevronRight className="h-5 w-5 text-slate-400 group-hover:text-slate-900" />
                    <span className="font-bold text-slate-700 group-hover:text-slate-900">
                      {state}
                    </span>
                  </Link>
                </li>
              ))}
              <li className="p-4 bg-slate-50 text-center">
                <Link
                  href="/schemes?state=all"
                  className="font-bold text-slate-700 hover:text-slate-900"
                >
                  {isHi ? "सभी राज्य देखें →" : "View All States →"}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
