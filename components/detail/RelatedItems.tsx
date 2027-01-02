import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IService } from "@/lib/types";
import { DETAIL_LABELS, Lang } from "@/lib/i18n";

export default function RelatedItems({
  items,
  lang,
}: {
  items: IService[];
  lang: Lang;
}) {
  if (!items || items.length === 0) return null;
  const prefix = lang === "hi" ? "/hi" : "";

  return (
    <section className="pt-8 sm:pt-10 border-t border-slate-200 not-prose">
      <h3 className="text-lg sm:text-xl font-black text-slate-900 mb-4 sm:mb-6">
        {DETAIL_LABELS[lang].relatedTitle}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {items.map((item) => {
          const title = lang === "hi" ? item.hi?.name || item.name : item.name;
          const folder = item.type === "scheme" ? "schemes" : "services";
          return (
            <Link
              key={item._id}
              href={`${prefix}/${folder}/${item.slug}`}
              className="group flex items-center justify-between gap-3 p-4 rounded-2xl bg-white border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all"
            >
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-indigo-600 mb-1">
                  {item.category}
                </span>
                <span className="block text-sm sm:text-base font-bold text-slate-800 group-hover:text-indigo-700 line-clamp-2 leading-snug">
                  {title}
                </span>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 shrink-0 transition-all" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
