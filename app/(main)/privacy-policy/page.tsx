import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | JanSevaHelp",
  description:
    "Read our privacy policy to understand how we handle data and protect your privacy.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Premium Page Header */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 pt-16 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle, #818cf8 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div className="container mx-auto px-4 max-w-3xl text-center relative z-10">
          <p className="text-indigo-400 text-xs font-bold uppercase tracking-widest mb-3">Your Privacy Matters</p>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4 leading-tight">
            Privacy <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">Policy</span>
          </h1>
          <p className="text-lg text-slate-400 font-medium">
            We do not store your Aadhaar, PAN, or sensitive personal data.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl -mt-20 relative z-20 pb-20">
        <div className="bg-white p-10 md:p-12 rounded-[2rem] border border-slate-100 shadow-2xl shadow-slate-200/50 prose prose-slate max-w-none text-slate-700">
          <h3 className=" mt-4 font-bold text-slate-900">
            Information Collection
          </h3>
          <p className="">
            We are strictly an informational portal. We do <strong>not</strong>{" "}
            collect sensitive personal information such as your Aadhaar number,
            PAN, bank details, or OTPs. Any info provided in search bars is used
            only to improve your experience.
          </p>

          <h3 className=" mt-4 font-bold text-slate-900">
            Cookies & Analytics
          </h3>
          <p>
            We use cookies to understand how our users navigate the site via
            Google Analytics. This data is anonymous and helps us identify which
            government schemes are most needed by our users.
          </p>

          <h3 className="mt-4 font-bold text-slate-900">
            AdSense & Third-Party
          </h3>
          <p>
            Third-party vendors (like Google AdSense) may use cookies to serve
            ads based on your interest. You can opt out of personalized
            advertising by visiting Google's Ads Settings.
          </p>

          <h3 className="mt-4 font-bold text-slate-900">Contact</h3>
          <p>
            For any privacy-related questions, reach out to us at{" "}
            <a href="mailto:coderx873@gmail.com" className="text-indigo-600 font-semibold hover:underline">
              coderx873@gmail.com
            </a>.
          </p>
        </div>
      </div>
    </div>
  );
}
