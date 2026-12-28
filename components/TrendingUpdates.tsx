import Link from "next/link";
import { getAllServices } from "@/app/actions/serviceActions";
import { ChevronRight, Sparkles, Zap } from "lucide-react";
import CategoryGrid from "./CategoryGrid";
import { IService } from "@/lib/types";

export default async function TrendingUpdates({ lang = "en" }: { lang?: "en" | "hi" }) {
  const isHi = lang === "hi";
  const prefix = isHi ? "/hi" : "";
  const allData = await getAllServices();


  // Get top 10 for each category
  const schemes = allData.filter((s: IService) => s.type === "scheme").slice(0, 12);
  const services = allData
    .filter((s: IService) => s.type === "service")
    .slice(0, 13);

  return (
    <section className="py-16 bg-slate-50">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="mb-10 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-3">
            {isHi ? "नवीनतम अपडेट्स " : "Latest Updates "}
            <span className="text-indigo-600">2026</span>
          </h2>
          <p className="text-slate-500 font-medium text-lg">
            {isHi
              ? "सभी प्रमुख सरकारी पोर्टल और आवेदन फॉर्म के सीधे लिंक।"
              : "Direct links to all major government portals and application forms."}
          </p>
        </div>

        {/* The "Sarkari" 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* BOX 1: SCHEMES & BENEFITS */}
          <div className="bg-white rounded-2xl border border-indigo-100 shadow-lg overflow-hidden flex flex-col h-full">
            {/* Box Header */}
            <div className="bg-indigo-600 p-4 text-center">
              <h3 className="text-xl font-black text-white flex items-center justify-center gap-2 tracking-wide uppercase">
                <Sparkles className="h-5 w-5" /> {isHi ? "योजनाएं और लाभ" : "Schemes & Benefits"}
              </h3>
            </div>

            {/* High Density Link List */}
            <ul className="flex-1 divide-y divide-slate-100">
              {schemes.length === 0 ? (
                <li className="p-6 text-center text-slate-400 font-medium">
                  No schemes updated yet.
                </li>
              ) : (
                schemes.map((item: IService, i: number) => (
                  <li
                    key={item._id}
                    className="group hover:bg-indigo-50 active:bg-indigo-100 active:scale-[0.98] transition-all duration-100"
                  >
                    <Link
                      href={`${prefix}/schemes/${item.slug}`}
                      className="flex items-start gap-2 p-3 sm:p-4"
                    >
                      <ChevronRight className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5 group-hover:text-indigo-600 transition-colors" />
                      <span className="font-bold text-slate-700 group-hover:text-indigo-700 leading-snug">
                        {isHi ? item.hi?.name || item.name : item.name}
                        {i < 4 && (
                          <span className="ml-2 inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-black bg-red-600 text-white animate-pulse uppercase tracking-wider">
                            {isHi ? "नया" : "New"}
                          </span>
                        )}
                      </span>
                    </Link>
                  </li>
                ))
              )}
            </ul>

            {/* View All Button */}
            <div className="p-4 bg-slate-50 border-t border-slate-100">
              <Link
                href="/schemes?type=scheme"
                className="block w-full text-center font-bold text-indigo-700 hover:text-indigo-900 transition-colors"
              >
                {isHi ? "सभी योजनाएं देखें →" : "View All Schemes →"}
              </Link>
            </div>
          </div>

          {/* BOX 2: PUBLIC SERVICES & FORMS */}
          <div className="bg-white rounded-2xl border border-emerald-100 shadow-lg overflow-hidden flex flex-col h-full">
            {/* Box Header */}
            <div className="bg-emerald-600 p-4 text-center">
              <h3 className="text-xl font-black text-white flex items-center justify-center gap-2 tracking-wide uppercase">
                <Zap className="h-5 w-5" /> {isHi ? "जन सेवाएं और फॉर्म" : "Public Services & Forms"}
              </h3>
            </div>

            {/* High Density Link List */}
            <ul className="flex-1 divide-y divide-slate-100">
              {services.length === 0 ? (
                <li className="p-6 text-center text-slate-400 font-medium">
                  No services updated yet.
                </li>
              ) : (
                services.map((item: IService, i: number) => (
                  <li
                    key={item._id}
                    className="group hover:bg-emerald-50 active:bg-emerald-100 active:scale-[0.98] transition-all duration-100"
                  >
                    <Link
                      href={`${prefix}/services/${item.slug}`}
                      className="flex items-start gap-2 p-3 sm:p-4"
                    >
                      <ChevronRight className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5 group-hover:text-emerald-700 transition-colors" />
                      <span className="font-bold text-slate-700 group-hover:text-emerald-700 leading-snug">
                        {isHi ? item.hi?.name || item.name : item.name}
                        {i < 4 && (
                          <span className="ml-2 inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-black bg-red-600 text-white animate-pulse uppercase tracking-wider">
                            {isHi ? "प्रमुख" : "Hot"}
                          </span>
                        )}
                      </span>
                    </Link>
                  </li>
                ))
              )}
            </ul>

            {/* View All Button */}
            <div className="p-4 bg-slate-50 border-t border-slate-100">
              <Link
                href="/services?type=service"
                className="block w-full text-center font-bold text-emerald-700 hover:text-emerald-900 transition-colors"
              >
                {isHi ? "सभी सेवाएं देखें →" : "View All Services →"}
              </Link>
            </div>
          </div>
        </div>
      </div>
      <CategoryGrid lang={lang} />
    </section>
  );
}
