import { Metadata } from "next";
import EligibilityForm from "@/components/EligibilityForm";

export const metadata: Metadata = {
  title: "Check Eligibility (AI) | JanSevaHelp",
  description: "Use our Groq-powered AI Smart Matching Engine to find government schemes you qualify for.",
};

export default function CheckEligibilityPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Premium Page Header */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 pt-16 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle, #818cf8 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div className="container mx-auto px-4 max-w-3xl text-center relative z-10">
          <p className="text-indigo-400 text-xs font-bold uppercase tracking-widest mb-3">AI Powered Search</p>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4 leading-tight">
            Check Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">Eligibility</span>
          </h1>
          <p className="text-lg text-slate-400 font-medium">
            Tell us a bit about yourself, and Disha AI will instantly scan our entire database to find exactly what you qualify for.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl -mt-20 relative z-20 pb-20">
        <EligibilityForm />
      </div>
    </div>
  );
}
