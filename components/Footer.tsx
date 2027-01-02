import Link from "next/link";
import { Instagram, Youtube, Mail, ArrowUpRight } from "lucide-react";

function LogoMark() {
  return (
    <svg width="30" height="30" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="17" cy="17" r="16" fill="url(#flg1)" />
      <defs>
        <linearGradient id="flg1" x1="0" y1="0" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <circle cx="17" cy="17" r="10" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" />
      <circle cx="17" cy="17" r="2.5" fill="white" />
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 45 * Math.PI) / 180;
        return (
          <line key={i}
            x1={17 + 3 * Math.cos(angle)} y1={17 + 3 * Math.sin(angle)}
            x2={17 + 9.5 * Math.cos(angle)} y2={17 + 9.5 * Math.sin(angle)}
            stroke="white" strokeWidth="1.4" strokeLinecap="round" opacity="0.85" />
        );
      })}
    </svg>
  );
}

const links = {
  product: [
    { name: "Home", href: "/" },
    { name: "हिंदी (Hindi)", href: "/hi" },
    { name: "All Schemes", href: "/schemes" },
    { name: "All Services", href: "/services" },
    { name: "Check Eligibility (AI)", href: "/check-eligibility" },
    { name: "About Us", href: "/about" },
    { name: "Contact Us", href: "/contact" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Disclaimer", href: "/disclaimer" },
    { name: "Terms of Service", href: "/terms" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400">
      {/* Top gradient divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-12">
          
          {/* Brand col */}
          <div className="lg:col-span-2">
            <Link href="/" className="cursor-pointer inline-flex items-center gap-2.5 group mb-5">
              <LogoMark />
              <span className="text-xl font-black text-white tracking-tight">
                JanSeva<span className="text-indigo-400">Help</span>
              </span>
            </Link>
            <p className="text-slate-400 leading-relaxed mb-6 max-w-xs text-sm">
              India&apos;s most trusted platform for discovering government schemes,
              understanding benefits, and applying with confidence.
            </p>

            {/* Hindi tagline */}
            <p className="text-xs text-slate-400 font-medium mb-6 tracking-wider">
              सरकारी योजनाएं · सरल भाषा में · 100% मुफ़्त
            </p>

            {/* Socials */}
            <div className="flex gap-3 mb-6">
              {[
                { href: "https://www.instagram.com/jansevahelp_/", label: "JanSevaHelp on Instagram", icon: <Instagram className="h-4 w-4" />, color: "hover:border-pink-500/50 hover:text-pink-400 hover:bg-pink-500/10" },
                { href: "https://www.youtube.com/channel/UC7CxbxRBvK-I3HX_FEPt1gg", label: "JanSevaHelp on YouTube", icon: <Youtube className="h-4 w-4" />, color: "hover:border-red-500/50 hover:text-red-400 hover:bg-red-500/10" },
              ].map((s, i) => (
                <Link key={i} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  className={`cursor-pointer p-2.5 rounded-xl border border-slate-800 text-slate-400 transition-all duration-200 ${s.color}`}>
                  {s.icon}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All systems operational · Updated 2026
            </div>
          </div>

          {/* Product links */}
          <div>
            <h3 className="text-xs font-extrabold text-slate-300 tracking-widest uppercase mb-5">Product</h3>
            <ul className="space-y-3">
              {links.product.map((l) => (
                <li key={l.name}>
                  <Link href={l.href}
                    className="cursor-pointer text-sm text-slate-500 hover:text-indigo-400 transition-colors flex items-center gap-1 group">
                    {l.name}
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-0.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal links */}
          <div>
            <h3 className="text-xs font-extrabold text-slate-300 tracking-widest uppercase mb-5">Legal</h3>
            <ul className="space-y-3">
              {links.legal.map((l) => (
                <li key={l.name}>
                  <Link href={l.href}
                    className="cursor-pointer text-sm text-slate-500 hover:text-indigo-400 transition-colors">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-extrabold text-slate-300 tracking-widest uppercase mb-5">Contact</h3>
            <div className="space-y-3">
              <Link href="mailto:coderx873@gmail.com"
                className="cursor-pointer flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-400 transition-colors">
                <Mail className="h-4 w-4 shrink-0" />
                coderx873@gmail.com
              </Link>
              <Link href="/contact"
                className="cursor-pointer inline-block text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors">
                Open Contact Form →
              </Link>
              <div className="mt-6 p-4 rounded-2xl bg-indigo-600/10 border border-indigo-500/20">
                <p className="text-xs text-indigo-300 font-semibold mb-1">Try Disha AI 🪔</p>
                <p className="text-xs text-slate-400">Ask any question about government schemes in Hindi or English.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-slate-800/60 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} JanSevaHelp. All rights reserved.</p>
          <p className="text-center">Not affiliated with the Government of India. For informational purposes only.</p>
        </div>
      </div>
    </footer>
  );
}
