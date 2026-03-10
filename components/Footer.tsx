import Link from "next/link";
import { ShieldCheck, Mail, ArrowRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 pt-20 pb-10 border-t border-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="flex items-center gap-2 mb-6 group inline-flex"
            >
              <div className="bg-indigo-600/20 p-2 rounded-xl group-hover:bg-indigo-600/40 transition-colors">
                <ShieldCheck className="h-7 w-7 text-indigo-400" />
              </div>
              <span className="text-2xl font-extrabold text-white tracking-tight">
                JanSeva<span className="text-indigo-400">Help</span>
              </span>
            </Link>
            <p className="text-slate-400 text-lg leading-relaxed mb-6 max-w-sm">
              Your trusted portal to discover government schemes, read
              step-by-step guides, and learn how to apply with confidence.
            </p>
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500"></span>
              Systems operational • Updated 2026
            </div>
          </div>

          <div>
            <h3 className="text-sm font-extrabold text-white tracking-widest uppercase mb-6">
              Product
            </h3>
            <ul className="space-y-4 text-base font-medium">
              <li>
                <Link
                  href="/"
                  className="hover:text-indigo-400 hover:translate-x-1 inline-block transition-transform"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/schemes"
                  className="hover:text-indigo-400 hover:translate-x-1 inline-block transition-transform"
                >
                  Browse Directory
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-indigo-400 hover:translate-x-1 inline-block transition-transform"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-extrabold text-white tracking-widest uppercase mb-6">
              Legal
            </h3>
            <ul className="space-y-4 text-base font-medium">
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-indigo-400 hover:translate-x-1 inline-block transition-transform"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/disclaimer"
                  className="hover:text-indigo-400 hover:translate-x-1 inline-block transition-transform"
                >
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-indigo-400 hover:translate-x-1 inline-block transition-transform"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-extrabold text-white tracking-widest uppercase mb-6">
              Contact
            </h3>
            <ul className="space-y-4 text-base font-medium">
              <li className="flex items-center gap-3 text-slate-400">
                <Mail className="h-5 w-5 text-indigo-400" />
                support@jansevahelp.com
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-400 font-medium">
            © {currentYear} JanSevaHelp. All rights reserved.
          </p>
          <p className="text-sm text-slate-400 font-medium">
            Not affiliated with the Government of India.
          </p>
        </div>
      </div>
    </footer>
  );
}
