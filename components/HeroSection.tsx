import Link from "next/link";
import { ArrowRight, Sparkles, Shield, Zap } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[88vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900">
      {/* Mesh gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-violet-600/15 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-1/3 w-[300px] h-[300px] bg-indigo-400/10 rounded-full blur-[80px]" />
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'radial-gradient(circle, #818cf8 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="container mx-auto px-4 max-w-5xl relative z-10 py-24 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-indigo-300 text-xs font-bold uppercase tracking-widest mb-8 backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          Updated for 2026 · All India Coverage
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-[1.05] mb-6">
          India&apos;s Simplest{" "}
          <span className="relative">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400">
              Government Guide
            </span>
            <span className="absolute -bottom-1 left-0 right-0 h-[3px] bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full opacity-60" />
          </span>
        </h1>

        <p className="text-slate-400 text-lg md:text-xl font-medium max-w-2xl mx-auto mb-10 leading-relaxed">
          Find every scheme, service, and benefit you are eligible for —
          explained in simple language with step-by-step guides. 100% free.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
          <Link href="/schemes">
            <button className="cursor-pointer group inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-base transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-600/40">
              Browse Schemes
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
          <Link href="/check-eligibility">
            <button className="cursor-pointer inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white font-bold text-base border border-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-sm hover:-translate-y-1">
              <Sparkles className="h-4 w-4 text-indigo-400" />
              Check My Eligibility (AI)
            </button>
          </Link>
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500">
          {[
            { icon: <Shield className="h-4 w-4 text-emerald-500" />, text: "Verified Information" },
            { icon: <Zap className="h-4 w-4 text-yellow-500" />, text: "50+ Schemes & Services" },
            { icon: <span className="text-base">🇮🇳</span>, text: "All 36 States" },
          ].map((b, i) => (
            <div key={i} className="flex items-center gap-2 font-medium">
              {b.icon}
              <span>{b.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
