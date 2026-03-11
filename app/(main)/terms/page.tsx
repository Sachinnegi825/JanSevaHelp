import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | JanSevaHelp",
  description: "Read the terms and conditions for using JanSevaHelp.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-12 p-8 md:p-10 bg-slate-900 text-white rounded-[2rem] border border-slate-800 shadow-xl text-center">
          <p className="text-indigo-400 font-black text-xs uppercase tracking-[0.2em] mb-3">
            Our Promise
          </p>
          <h2 className="text-xl md:text-2xl font-bold">
            A free, transparent, and citizen-first public service utility.
          </h2>
        </div>

        <div className="bg-white p-10 md:p-12 rounded-[2.5rem] border border-slate-200 shadow-sm prose prose-slate max-w-none text-slate-700">
          <h1 className="text-4xl font-black text-slate-900 mb-8">
            Terms of Service
          </h1>

          <h3 className="mt-4 font-bold text-slate-900">Usage Agreement</h3>
          <p>
            By accessing JanSevaHelp, you agree to these terms. This platform is
            for personal, non-commercial use only.
          </p>

          <h3 className="mt-4 font-bold text-slate-900">Prohibited Conduct</h3>
          <p>
            You agree not to scrape our data for commercial resale, attempt to
            breach our security, or impersonate JanSevaHelp to solicit money
            from other users.
          </p>

          <h3 className="mt-4 font-bold text-slate-900">
            Intellectual Property
          </h3>
          <p>
            The content, layout, and descriptions provided on JanSevaHelp are
            our intellectual property. Copying our unique step-by-step guides
            for commercial use is strictly prohibited.
          </p>

          <h3 className="mt-4 font-bold text-slate-900">
            Disclaimer of Liability
          </h3>
          <p>
            JanSevaHelp is provided "as is". We are not liable for any damages,
            financial losses, or errors resulting from your access to or use of
            this service.
          </p>
        </div>
      </div>
    </div>
  );
}
