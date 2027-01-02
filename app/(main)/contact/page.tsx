import { Metadata } from "next";
import Link from "next/link";
import { Mail, ArrowUpRight } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | JanSevaHelp",
  description:
    "Contact the JanSevaHelp team for scheme corrections, feedback, or general inquiries.",
  alternates: { canonical: "https://www.jansevahelp.com/contact" },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-slate-900 pt-14 pb-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <p className="text-indigo-400 text-xs font-bold uppercase tracking-widest mb-2">
            Contact
          </p>
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-3">
            Get in touch
          </h1>
          <p className="text-base md:text-lg text-slate-400 max-w-xl">
            Spotted an outdated link, have a scheme suggestion, or need help
            finding a guide? Write to us directly.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 max-w-5xl -mt-12 pb-20">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-12">
          {/* Left Side - Clean Editorial Info */}
          <div className="md:col-span-5 bg-slate-50/70 border-b md:border-b-0 md:border-r border-slate-200 p-6 sm:p-8 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-bold text-slate-900 mb-1.5">
                  Direct email
                </h2>
                <p className="text-sm text-slate-600 mb-3 leading-relaxed">
                  For scheme corrections, broken government portal links, or
                  general questions, email us anytime.
                </p>
                <a
                  href="mailto:coderx873@gmail.com"
                  className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-700 hover:underline break-all"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  coderx873@gmail.com
                </a>
                <p className="text-xs text-slate-500 mt-2">
                  Typical reply time: 1–2 business days
                </p>
              </div>

              <div className="border-t border-slate-200 pt-6">
                <h3 className="text-sm font-bold text-slate-900 mb-3">
                  Quick links before writing
                </h3>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <Link
                      href="/schemes"
                      className="inline-flex items-center gap-1 text-slate-600 hover:text-indigo-600 font-medium"
                    >
                      Browse all schemes
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-1 text-slate-600 hover:text-indigo-600 font-medium"
                    >
                      Browse public services
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/check-eligibility"
                      className="inline-flex items-center gap-1 text-slate-600 hover:text-indigo-600 font-medium"
                    >
                      Check scheme eligibility
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-5">
              <p className="text-xs text-slate-500 leading-relaxed">
                JanSevaHelp is an independent informational website, not a
                government office. Please do not share Aadhaar numbers, OTPs, or
                bank details in your message.
              </p>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="md:col-span-7 p-6 sm:p-8 lg:p-10">
            <h2 className="text-xl font-bold text-slate-900 mb-1">
              Send a message
            </h2>
            <p className="text-sm text-slate-500 mb-6">
              We&apos;ll get back to you on your email address.
            </p>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
