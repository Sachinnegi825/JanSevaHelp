import EligibilityForm from "@/components/EligibilityForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Check Scheme Eligibility | JanSevaHelp",
  description:
    "Answer 6 simple questions to instantly discover which government schemes, scholarships, and financial benefits you legally qualify for.",
};

export default function CheckEligibilityPage() {
  return (
    <div className="min-h-screen bg-slate-50 relative py-12 md:py-20 overflow-hidden">
      {/* Modern Background Blur Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[500px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10 max-w-4xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Discover Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
              Benefits
            </span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Fill out this secure, 2-minute form. We don't ask for Aadhaar or any
            sensitive personal data.
          </p>
        </div>

        {/* The Magic Form Component */}
        <EligibilityForm />
      </div>
    </div>
  );
}
