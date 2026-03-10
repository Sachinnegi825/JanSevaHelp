import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative bg-white pt-24 pb-20 overflow-hidden">
      <div className="container mx-auto px-4 text-center max-w-4xl relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 font-bold text-xs uppercase tracking-widest mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          Updated March 2026
        </div>

        <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter mb-8 leading-[1.05] text-balance">
          Your Gateway to{" "}
          <span className="text-indigo-600">Government Benefits</span>
        </h1>

        <p className="text-lg md:text-xl text-slate-600 mb-10 font-medium leading-relaxed max-w-2xl mx-auto">
          One-stop platform to find every Government Scheme, Application Guide,
          and Public Service in India. 100% Free & Verified.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/schemes">
            <Button
              size="lg"
              className="h-16 cursor-pointer px-10 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-lg font-black shadow-xl shadow-indigo-600/20"
            >
              Browse All Schemes <ArrowRight className="ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
