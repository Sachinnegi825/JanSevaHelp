import {
  getFilteredServices,
  deleteService,
} from "@/app/actions/serviceActions";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import FilterDropdowns from "@/components/admin/FilterDropdowns";
import { IService } from "@/lib/types";

export default async function ListServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; type?: string; category?: string; state?: string; page?: string }>;
}) {
  const params = await searchParams;
  const page = Number(params.page) || 1;
  const { data, totalPages } = await getFilteredServices({
    search: params.q,
    type: params.type,
    state: params.state,
    category: params.category,
    page: page,
  });

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Manage Content</h1>

      {/* RE-ADDED: Full Filter Dropdowns */}
      <FilterDropdowns />

      <div className="bg-white rounded-lg border shadow-sm">
        {data.map((s: IService) => (
          <div
            key={s._id}
            className="p-4 border-b flex justify-between items-center hover:bg-slate-50 transition-colors"
          >
            <div>
              <p className="font-bold text-lg">{s.name}</p>
              <div className="text-xs text-gray-500 flex gap-3 mt-1">
                <span className="bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded">
                  {s.type}
                </span>
                <span className="font-medium">
                  Category: {s.category || "N/A"}
                </span>
                <span className="font-medium">
                  State: {s.rules?.state || "All India"}
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              <Link href={`/admin/edit/${s._id}`}>
                <Button variant="outline" size="sm">
                  Edit
                </Button>
              </Link>
              <form action={deleteService.bind(null, s._id)}>
                <Button variant="destructive" size="sm">
                  Delete
                </Button>
              </form>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      <div className="flex gap-2 mt-8 items-center justify-center">
        {Array.from({ length: totalPages }, (_, i) => (
          <Link
            key={i}
            href={`?page=${i + 1}&type=${params.type || ""}&state=${params.state || ""}&category=${params.category || ""}`}
          >
            <Button
              variant={page === i + 1 ? "default" : "outline"}
              className="w-10"
            >
              {i + 1}
            </Button>
          </Link>
        ))}
      </div>
    </div>
  );
}
