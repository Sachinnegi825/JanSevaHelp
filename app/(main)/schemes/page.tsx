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

  const { data: services, totalPages } = await getFilteredServices({
    search: params.q,
    type: "scheme",
    category: params.category,
    state: params.state,
    page: page,
  });

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="mb-10 text-center max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-3 tracking-tight">
            Find Your <span className="text-indigo-600">Perfect Scheme</span>
          </h1>
          <p className="text-slate-500 font-medium md:text-lg mb-8">
            Search across 500+ government schemes updated for 2026.
          </p>
          <SearchInput placeholder="Search schemes by name, category, or keywords..." />
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-start">
          <aside className="w-full md:w-64 md:sticky top-24 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <FormFilters />
            </div>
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
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {services.map((s: IService) => (
                  <Link key={s._id} href={`/schemes/${s.slug}`} className="group">
                    <article
                      className="bg-white rounded-3xl border border-slate-200 p-8 hover:shadow-xl hover:border-indigo-100 transition-all duration-300 h-full flex flex-col hover:-translate-y-1"
                    >
                      <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase bg-indigo-50 text-indigo-700 w-fit mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                        {s.category}
                      </span>
                      
                      <h3 className="text-xl font-bold mb-3 group-hover:text-indigo-600 transition-colors">
                        {s.name}
                      </h3>
                      
                      <p className="text-slate-500 text-sm mb-6 grow line-clamp-2">
                        {s.summary}
                      </p>

                      <div className="pt-4 border-t flex items-center justify-between mt-auto">
                        <div className="text-xs font-bold text-slate-400 uppercase flex items-center gap-1">
                          <MapPin className="w-4 h-4" />{" "}
                          {s.rules?.state || "All India"}
                        </div>

                        <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                          <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                        </div>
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