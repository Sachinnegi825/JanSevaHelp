import { getFilteredServices } from "@/app/actions/serviceActions";
import Link from "next/link";
import { Metadata } from "next";
import FormFilters from "@/components/forms/FormFilters";
import { ArrowRight, MapPin, Inbox } from "lucide-react";
import { SearchInput } from "@/components/ui/SearchInput";
import { IService } from "@/lib/types";

export const metadata: Metadata = {
  title: "All Government Schemes & Services | JanSevaHelp",
  description:
    "Browse the complete directory of Indian government schemes, application forms, and essential public services updated for 2026.",
};

export default async function AllServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; state?: string; page?: string; type?: string }>;
}) {
  const params = await searchParams;
  const page = Number(params.page) || 1;

  let { data: services, totalPages } = await getFilteredServices({
    search: params.q,
    type: "service",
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
      <div className="bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 pt-14 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle, #34d399 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div className="container mx-auto px-4 max-w-3xl text-center relative z-10">
          <p className="text-emerald-400 text-xs font-bold uppercase tracking-widest mb-3">Services Directory</p>
          <h1 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tight">
            All <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Public Services</span>
          </h1>
          <p className="text-slate-400 font-medium md:text-lg mb-8">
            Browse active government forms, portals, and essential services.
          </p>
          <SearchInput placeholder="Search services by name, category, or keywords..." />
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl py-10">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <aside className="w-full md:w-64 md:sticky top-24 space-y-6 shrink-0">
            <FormFilters />
          </aside>

          {/* MAIN CONTENT */}
          <div className="flex-1 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              {services.length === 0 ? (
                <div className="col-span-full py-20 text-center bg-white rounded-[2rem] border-2 border-dashed border-slate-200 px-6">
                  <Inbox className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    No results found
                  </h3>
                  <p className="text-slate-500 mb-6 max-w-xs mx-auto text-sm">
                    Try adjusting your filters or searching for different
                    keywords.
                  </p>
                  <Link href="/services">
                    <button className="bg-indigo-50 text-indigo-700 font-bold px-8 py-3 rounded-xl hover:bg-indigo-100 transition-colors">
                      Clear All Filters
                    </button>
                  </Link>
                </div>
              ) : (
                services.map((s: IService) => (
                  <Link key={s._id} href={`/${s.type === "service" ? "services" : "schemes"}/${s.slug}`} className="group">
                    <article
                      className="relative bg-white rounded-[2rem] border border-slate-200 p-6 hover:shadow-[0_20px_50px_rgba(79,70,229,0.08)] transition-all duration-300 h-full flex flex-col hover:-translate-y-1 hover:border-indigo-100"
                    >
                      <div className="flex flex-wrap gap-2 items-center mb-5">
                        <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-700 border border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                          {s.type}
                        </span>
                        {s.category && (
                          <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-emerald-50 text-emerald-700 border border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                            {s.category}
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors mb-3 leading-tight line-clamp-2">
                        {s.name}
                      </h3>

                      <p className="text-slate-500 text-sm mb-6 grow line-clamp-3 leading-relaxed">
                        {s.summary}
                      </p>

                      <div className="pt-4 border-t border-slate-50 flex items-center justify-between mt-auto">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                          <MapPin className="w-4 h-4 text-indigo-400" />
                          {s.rules?.state || "All India"}
                        </div>

                        <div className="h-12 w-12 rounded-xl bg-slate-50 text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all flex items-center justify-center shadow-sm">
                          <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </div>
                    </article>
                  </Link>
                ))
              )}
            </div>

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
                      href={`/services?${urlParams.toString()}`}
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