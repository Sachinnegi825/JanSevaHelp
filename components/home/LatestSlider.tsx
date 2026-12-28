import { getAllServices } from "@/app/actions/serviceActions";
import Link from "next/link";
import { IService } from "@/lib/types";

export default async function LatestSlider({ lang = "en" }: { lang?: "en" | "hi" }) {
  const all = await getAllServices();
  const latest = all.slice(0, 5);
  if (latest.length === 0) return null;
  const prefix = lang === "hi" ? "/hi" : "";

  return (
    <div className="py-6 bg-slate-900 text-slate-200 overflow-hidden border-b border-slate-800">
      <div className="flex animate-marquee whitespace-nowrap gap-12 w-max pr-12">
        {[...latest, ...latest, ...latest].map((item: IService, i: number) => (
          <Link
            key={i}
            href={`${prefix}/${item.type === "scheme" ? "schemes" : "services"}/${item.slug}`}
            className="flex items-center gap-3 font-bold hover:text-white transition-colors"
          >
            <span className="bg-indigo-600 text-white px-2 py-0.5 rounded text-[10px] font-black uppercase">
              {lang === "hi" ? "नया" : "NEW"}
            </span>
            {lang === "hi" ? item.hi?.name || item.name : item.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
