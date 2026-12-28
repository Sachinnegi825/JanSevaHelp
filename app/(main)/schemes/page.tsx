import { getFilteredServices } from "@/app/actions/serviceActions";
import Link from "next/link";
import { Metadata } from "next";
import FormFilters from "@/components/forms/FormFilters";
import { ArrowRight, MapPin, Inbox } from "lucide-react";
import { SearchInput } from "@/components/ui/SearchInput";
import { IService } from "@/lib/types";

export const metadata: Metadata = {
  title: "Government Schemes Directory | JanSevaHelp",
  description:
    "Browse the complete directory of Indian government schemes, scholarships, and financial benefits updated for 2026.",
};

export default async function SchemesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; state?: string; page?: string }>;
}) {
  const params = await searchParams;
  const page = Number(params.page) || 1;

  let { data: services, totalPages } = await getFilteredServices({
    search: params.q,
    type: "scheme",
    category: params.category,
    state: params.state,
    page: page,
  });

  if (services.length === 0 && params.category && params.category !== "all") {
    const fallback = await getFilteredServices({
      search: params.q,
      category: params.category,
      state: params.state,
      page: page,
    });
    services = fallback.data;
    totalPages = fallback.totalPages;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page header banner */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 pt-14 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle, #818cf8 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div className="container mx-auto px-4 max-w-3xl text-center relative z-10">
          <p className="text-indigo-400 text-xs font-bold uppercase tracking-widest mb-3">Schemes Directory</p>
          <h1 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tight">
            Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">Perfect Scheme</span>
          </h1>
          <p className="text-slate-400 font-medium md:text-lg mb-8">
            Search across 50+ government schemes &amp; services updated for 2026.
          </p>
          <SearchInput placeholder="Search schemes by name, category, or keywords..." />
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl py-10">

        <div className="flex flex-col md:flex-row gap-8 items-start">
          <aside className="w-full md:w-64 md:sticky top-24 space-y-6 shrink-0">
            <FormFilters />
          </aside>

          <div className="flex-1 w-full">
            {services.length === 0 ? (
              <div className="py-20 text-center bg-white rounded-[2rem] border-2 border-dashed border-slate-200">
                <Inbox className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold">No schemes found</h3>
                <Link
                  href="/schemes"
                  className="text-indigo-600 font-bold block mt-4"
                >
                  Clear All Filters
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {services.map((s: IService) => (
                  <Link key={s._id} href={`/${s.type === "service" ? "services" : "schemes"}/${s.slug}`} className="group cursor-pointer">
                    <article className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-xl hover:shadow-indigo-100/60 hover:border-indigo-200 transition-all duration-300 h-full flex flex-col hover:-translate-y-1">
                      <div className="flex items-start justify-between mb-4">
                        <span className="px-2.5 py-1 rounded-lg text-[10px] font-black uppercase bg-indigo-50 text-indigo-600 tracking-wider">
                          {s.category}
                        </span>
                        <div className="h-8 w-8 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-indigo-600 group-hover:border-indigo-600 transition-all duration-300 shadow-sm shrink-0">
                          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                        </div>
                      </div>

                      <h3 className="text-base font-bold text-slate-800 mb-2 group-hover:text-indigo-700 transition-colors leading-snug">
                        {s.name}
                      </h3>

                      <p className="text-slate-500 text-sm mb-4 grow line-clamp-2 leading-relaxed">
                        {s.summary}
                      </p>

                      <div className="pt-3 border-t border-slate-50 flex items-center gap-2 text-xs font-semibold text-slate-400">
                        <MapPin className="w-3.5 h-3.5" />
                        {s.rules?.state || "All India"}
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            )}

            {/* PAGINATION */}
            {totalPages > 1 && (
              <div className="flex gap-2 justify-center mt-10">
                {Array.from({ length: totalPages }, (_, i) => {
                  const pageNum = i + 1;
                  const urlParams = new URLSearchParams();
                  if (params.q) urlParams.set("q", params.q);
                  if (params.category) urlParams.set("category", params.category);
                  if (params.state) urlParams.set("state", params.state);
                  urlParams.set("page", pageNum.toString());

                  return (
                    <Link
                      key={pageNum}
                      href={`/schemes?${urlParams.toString()}`}
                    >
                      <button
                        className={`h-10 w-10 cursor-pointer rounded-xl font-bold transition-colors ${page === pageNum ? "bg-indigo-600 text-white shadow-md" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"}`}
                      >
                        {pageNum}
                      </button>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}