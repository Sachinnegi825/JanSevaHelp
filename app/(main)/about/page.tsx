import { Metadata } from "next";
import { Target, Heart, ShieldCheck, Zap, Globe, Banknote } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us - Our Mission & Vision",
  description:
    "Learn why JanSevaHelp was created. Our mission is to simplify Indian government schemes, services, and paperwork for every citizen.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Premium Page Header */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 pt-16 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle, #818cf8 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div className="container mx-auto px-4 max-w-3xl text-center relative z-10">
          <p className="text-indigo-400 text-xs font-bold uppercase tracking-widest mb-3">Our Mission</p>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4 leading-tight">
            Empowering Citizens with <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">Clear Information</span>
          </h1>
          <p className="text-lg text-slate-400 font-medium">
            Navigating government portals shouldn't be a headache. We built JanSevaHelp to bridge the gap between Indian citizens and their rightful benefits.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl -mt-20 relative z-20 pb-20">

        {/* 2. Impactful Hero Image (RESTORED) */}
        <div className="w-full h-full rounded-[2rem] overflow-hidden mb-20 shadow-2xl relative">
          <img
            src="/opengraph-image.png"
            alt="Indian citizens working together"
            className="w-full h-full object-fill"
          />
          <div className="absolute inset-0 bg-indigo-900/20 mix-blend-multiply"></div>
        </div>

        {/* 3. Why We Did It (RESTORED) */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl font-black text-slate-900 mb-6">
              Why We Started JanSevaHelp
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              Millions of Indian citizens miss out on crucial financial
              benefits, scholarships, and housing schemes simply because the
              application process is too confusing, or the official guidelines
              are buried in complex legal documents.
            </p>
            <p className="text-slate-600 text-lg leading-relaxed">
              We realized that people don't need more government links—they need{" "}
              <strong>clarity</strong>. They need to know exactly <em>who</em>{" "}
              is eligible, <em>what</em> documents to carry, and <em>how</em> to
              apply step-by-step. That is the exact problem JanSevaHelp solves.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm text-center">
              <Heart className="w-10 h-10 text-rose-500 mx-auto mb-4" />
              <h3 className="font-bold text-slate-900">For the People</h3>
              <p className="text-sm text-slate-500 mt-2">100% free forever.</p>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm text-center">
              <Target className="w-10 h-10 text-indigo-600 mx-auto mb-4" />
              <h3 className="font-bold text-slate-900">High Accuracy</h3>
              <p className="text-sm text-slate-500 mt-2">Updated for 2026.</p>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm text-center">
              <Zap className="w-10 h-10 text-amber-500 mx-auto mb-4" />
              <h3 className="font-bold text-slate-900">Fast & Simple</h3>
              <p className="text-sm text-slate-500 mt-2">
                No confusing jargon.
              </p>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm text-center">
              <ShieldCheck className="w-10 h-10 text-emerald-500 mx-auto mb-4" />
              <h3 className="font-bold text-slate-900">Safe Setup</h3>
              <p className="text-sm text-slate-500 mt-2">No Aadhaar asked.</p>
            </div>
          </div>
        </div>

        {/* 4. NEW: The Impact Stats (Added in Middle) */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-sm text-center">
            <Banknote className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
            <h3 className="text-2xl font-black text-slate-900">₹1.84L Cr</h3>
            <p className="text-slate-500 mt-2">
              Unclaimed assets across India waiting for owners.
            </p>
          </div>
          <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-sm text-center">
            <Globe className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
            <h3 className="text-2xl font-black text-slate-900">122+</h3>
            <p className="text-slate-500 mt-2">
              Languages spoken in India; we aim to reach everyone.
            </p>
          </div>
          <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-sm text-center">
            <ShieldCheck className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
            <h3 className="text-2xl font-black text-slate-900">50+</h3>
            <p className="text-slate-500 mt-2">
              Government schemes &amp; services simplified for easy access.
            </p>
          </div>
        </div>

        {/* 5. How It Works (RESTORED) */}
        <div className="bg-slate-900 rounded-[3rem] p-10 md:p-16 text-white text-center">
          <h2 className="text-3xl font-black mb-10">
            How We Keep Things Simple
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center text-2xl font-black mx-auto mb-6 text-indigo-400">
                1
              </div>
              <h3 className="text-xl font-bold mb-3">We Research</h3>
              <p className="text-slate-400">
                Our team monitors state and central government portals daily for
                new announcements.
              </p>
            </div>
            <div>
              <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center text-2xl font-black mx-auto mb-6 text-indigo-400">
                2
              </div>
              <h3 className="text-xl font-bold mb-3">We Simplify</h3>
              <p className="text-slate-400">
                We break down 50-page PDF notifications into simple bullet
                points and clear requirements.
              </p>
            </div>
            <div>
              <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center text-2xl font-black mx-auto mb-6 text-indigo-400">
                3
              </div>
              <h3 className="text-xl font-bold mb-3">You Apply</h3>
              <p className="text-slate-400">
                We give you the exact official link so you can submit your
                application safely.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
