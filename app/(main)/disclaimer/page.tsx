import { Metadata } from "next";
import { AlertTriangle } from "lucide-react";

export const metadata: Metadata = {
  title: "Disclaimer | JanSevaHelp",
  description:
    "Read our official disclaimer regarding information accuracy and our independent status from the Government of India.",
};

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Premium Page Header */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 pt-16 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle, #818cf8 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div className="container mx-auto px-4 max-w-3xl text-center relative z-10">
          <p className="text-indigo-400 text-xs font-bold uppercase tracking-widest mb-3">Important Notice</p>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4 leading-tight">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">Disclaimer</span>
          </h1>
          <p className="text-lg text-slate-400 font-medium">
            Helping every Indian claim their rightful benefits through simple, transparent information.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl -mt-20 relative z-20 pb-20">
        <div className="bg-white p-10 md:p-12 rounded-[2rem] border border-slate-100 shadow-2xl shadow-slate-200/50 prose prose-slate max-w-none text-slate-700">

          <div className="flex items-center gap-4 mb-8 p-6 bg-amber-50 border border-amber-100 rounded-2xl">
            <AlertTriangle className="w-10 h-10 text-amber-600 flex-shrink-0" />
            <p className="m-0 font-medium text-amber-900">
              JanSevaHelp.com is an independent informational portal. We are NOT
              affiliated with the Government of India.
            </p>
          </div>

          <h3 className="font-bold text-slate-900">
            1. Informational Purposes Only
          </h3>
          <p>
            All information provided on this website is for general educational
            and informational purposes. We aggregate data from various public
            official websites to make it easier for citizens to understand
            government schemes.
          </p>

          <h3 className="font-bold text-slate-900">2. Verification of Data</h3>
          <p>
            Government rules, deadlines, and eligibility criteria change
            frequently. We make no warranties regarding the absolute accuracy of
            the data. You must verify information on official government portals
            before applying or making financial decisions.
          </p>

          <h3 className="font-bold text-slate-900">3. Third-Party Links</h3>
          <p>
            Our website contains links to external, official government
            websites. We have no control over the content of those sites. The
            inclusion of links does not imply endorsement.
          </p>
        </div>
      </div>
    </div>
  );
}
