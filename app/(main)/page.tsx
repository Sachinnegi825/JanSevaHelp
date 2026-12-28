import { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import TrendingUpdates from "@/components/TrendingUpdates";
import HowItWorks from "@/components/HowItWorks";
import FaqSection from "@/components/FaqSection";
import LatestSlider from "@/components/home/LatestSlider";
import Testimonials from "@/components/Testimonials";
import FeaturesGrid from "@/components/home/FeaturesGrid";
import CategoryGrid from "@/components/CategoryGrid";

// TOP-NOTCH SEO METADATA
export const metadata: Metadata = {
  title: "JanSevaHelp | Sarkari Yojana & Government Schemes Online Apply",
  description:
    "Find details on Sarkari Yojana, PM Kisan, E-Shram, and all major Indian government schemes. Check eligibility, required documents, and online apply process.",
  keywords: [
    "sarkari yojana",
    "government schemes",
    "sarkari yojana list 2026",
    "online form",
    "pm kisan",
    "ayushman bharat",
    "sarkari yojana registration",
    "india benefits",
    "yojana ki jankari",
    "jansevahelp"
  ],
  alternates: {
    canonical: "https://www.jansevahelp.com",
    languages: {
      en: "https://www.jansevahelp.com",
      hi: "https://www.jansevahelp.com/hi",
      "x-default": "https://www.jansevahelp.com",
    },
  },
};

export default function Home() {
  return (
    <div className="w-full bg-slate-50 flex flex-col pb-16">
      <HeroSection />
      <LatestSlider /> {/* The Marquee */}
      <FeaturesGrid /> {/* The new Stats/Numbers */}
      <TrendingUpdates /> {/* Your Sarkari Boxes */}
      <HowItWorks /> {/* Modern Bento Grid */}
      <Testimonials /> {/* The Carousel */}
      <FaqSection />
    </div>
  );
}
