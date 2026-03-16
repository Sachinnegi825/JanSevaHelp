import Link from "next/link";
import { ShieldCheck, Mail, Instagram, Youtube } from "lucide-react";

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
            <div className="flex items-center gap-4 mb-6">
              <Link
                href="https://www.instagram.com/jansevahelp_/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-900 p-2 rounded-lg transition-all border border-slate-800 hover:border-pink-500/50 hover:bg-pink-600/10 group/insta"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5 text-pink-500 group-hover/insta:text-pink-400" />
              </Link>
              <Link
                href="https://www.youtube.com/channel/UC7CxbxRBvK-I3HX_FEPt1gg"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-900 p-2 rounded-lg transition-all border border-slate-800 hover:border-red-500/50 hover:bg-red-600/10 group/yt"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5 text-red-600 group-hover/yt:text-red-500" />
              </Link>
            </div>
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
