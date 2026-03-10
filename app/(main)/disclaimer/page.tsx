import { Metadata } from "next";
import { AlertTriangle } from "lucide-react";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Official disclaimer for JanSevaHelp. We are an independent informational portal, not affiliated with the Government of India.",
};

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white p-8 md:p-12 rounded-[2rem] border border-slate-200 shadow-sm prose prose-lg max-w-none text-slate-700">
          <div className="flex items-center gap-4 mb-8 pb-8 border-b border-slate-100">
            <div className="p-4 bg-amber-100 text-amber-600 rounded-2xl">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-black text-slate-900 m-0">
                Disclaimer
              </h1>
              <p className="text-slate-500 m-0 mt-1">
                Last updated: March 10, 2026
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900">
            1. Not a Government Website
          </h2>
          <p>
            <strong>
              JanSevaHelp.com is a privately owned and operated informational
              portal.
            </strong>{" "}
            We are <strong>NOT</strong> associated, affiliated, endorsed, or
            officially connected with the Government of India, any State
            Government, or any government ministry, department, or agency.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">
            2. Informational Purposes Only
          </h2>
          <p>
            All information provided on this website regarding government
            schemes, scholarships, services, and application procedures is for
            general educational and informational purposes only. We aggregate
            data from various public official websites (like india.gov.in) to
            make it easier for citizens to understand.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">
            3. Verification of Data
          </h2>
          <p>
            While we strive to keep the information up-to-date and accurate,
            government rules, deadlines, and eligibility criteria change
            frequently. We make no warranties regarding the absolute accuracy of
            the data.{" "}
            <strong>
              You must always verify the information on the respective official
              government portals before applying or making financial decisions.
            </strong>
          </p>

          <h2 className="text-2xl font-bold text-slate-900">
            4. Third-Party Links
          </h2>
          <p>
            Our website contains links to external, official government
            websites. We have no control over the nature, content, or
            availability of those sites. The inclusion of any links does not
            necessarily imply a recommendation or endorse the views expressed
            within them.
          </p>
        </div>
      </div>
    </div>
  );
}
