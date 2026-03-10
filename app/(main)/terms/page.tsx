import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms and conditions for using JanSevaHelp.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white p-8 md:p-12 rounded-[2rem] border border-slate-200 shadow-sm prose prose-lg max-w-none text-slate-700">
          <h1 className="text-4xl font-black text-slate-900 mb-2">
            Terms of Service
          </h1>
          <p className="text-slate-500 mb-8">Effective Date: March 2026</p>

          <h2 className="text-2xl font-bold text-slate-900">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing and using JanSevaHelp.com, you accept and agree to be
            bound by the terms and provision of this agreement. If you do not
            agree to abide by these terms, please do not use this service.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">2. Free Service</h2>
          <p>
            Our platform provides public information regarding government
            services entirely free of charge. We will never ask you to pay for
            reading our guides or clicking our links.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">
            3. User Responsibility
          </h2>
          <p>
            The information on this site is provided "as is". Users are
            responsible for verifying the accuracy of the information provided
            here by directly checking the official government web portals before
            submitting any official applications or paying any official
            government fees.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">
            4. Limitation of Liability
          </h2>
          <p>
            In no event shall JanSevaHelp, nor its directors, employees, or
            partners, be liable for any indirect, incidental, special,
            consequential or punitive damages, including without limitation,
            loss of profits, data, use, goodwill, or other intangible losses,
            resulting from your access to or use of or inability to access or
            use the Service.
          </p>
        </div>
      </div>
    </div>
  );
}
