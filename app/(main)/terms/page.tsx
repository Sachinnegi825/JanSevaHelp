import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | JanSevaHelp",
  description: "Read the terms and conditions for using JanSevaHelp.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Premium Page Header */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 pt-16 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle, #818cf8 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div className="container mx-auto px-4 max-w-3xl text-center relative z-10">
          <p className="text-indigo-400 text-xs font-bold uppercase tracking-widest mb-3">Our Promise</p>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4 leading-tight">
            Terms of <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">Service</span>
          </h1>
          <p className="text-lg text-slate-400 font-medium">
            A free, transparent, and citizen-first public service utility.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl -mt-20 relative z-20 pb-20">
        <div className="bg-white p-10 md:p-12 rounded-[2rem] border border-slate-100 shadow-2xl shadow-slate-200/50 prose prose-slate max-w-none text-slate-700">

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
