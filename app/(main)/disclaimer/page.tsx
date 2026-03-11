import { Metadata } from "next";
import { AlertTriangle } from "lucide-react";

export const metadata: Metadata = {
  title: "Disclaimer | JanSevaHelp",
  description:
    "Read our official disclaimer regarding information accuracy and our independent status from the Government of India.",
};

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-16 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Mission Card */}
        <div className="mb-12 p-8 md:p-10 bg-slate-900 text-white rounded-[2rem] border border-slate-800 shadow-xl text-center">
          <p className="text-indigo-400 font-black text-xs uppercase tracking-[0.2em] mb-3">
            Our Mission
          </p>
          <h2 className="text-xl md:text-2xl font-bold">
            Helping every Indian claim their rightful benefits through simple,
            transparent information.
          </h2>
        </div>

        <div className="bg-white p-10 md:p-12 rounded-[2.5rem] border border-slate-200 shadow-sm prose prose-slate max-w-none text-slate-700">
          <h1 className="text-4xl font-black text-slate-900 mb-8">
            Disclaimer
          </h1>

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
