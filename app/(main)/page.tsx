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
  title: "JanSevaHelp | Find Government Schemes & Services",
  description:
    "Browse our comprehensive directory of government schemes, scholarships, and public services in India.",
  keywords: [
    "government schemes",
    "pm kisan",
    "ayushman bharat",
    "sarkari yojana",
    "india benefits",
  ],
};

export default function Home() {
  return (
    <div className="w-full bg-slate-50 flex flex-col gap-16 pb-16">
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
