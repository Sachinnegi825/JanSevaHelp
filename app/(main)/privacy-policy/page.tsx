import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | JanSevaHelp",
  description:
    "Read our privacy policy to understand how we handle data and protect your privacy.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-12 p-8 md:p-10 bg-slate-900 text-white rounded-[2rem] border border-slate-800 shadow-xl text-center">
          <p className="text-indigo-400 font-black text-xs uppercase tracking-[0.2em] mb-3">
            Your Privacy Matters
          </p>
          <h2 className="text-xl md:text-2xl font-bold">
            We do not store your Aadhaar, PAN, or sensitive personal data.
          </h2>
        </div>

        <div className="bg-white p-10 md:p-12 rounded-[2.5rem] border border-slate-200 shadow-sm prose prose-slate max-w-none text-slate-700">
          <h1 className="text-4xl font-black text-slate-900 mb-8">
            Privacy Policy
          </h1>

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
            For any privacy-related questions, reach out to us at
            support@jansevahelp.com.
          </p>
        </div>
      </div>
    </div>
  );
}
