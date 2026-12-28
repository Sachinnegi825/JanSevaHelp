import { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import TrendingUpdates from "@/components/TrendingUpdates";
import HowItWorks from "@/components/HowItWorks";
import FaqSection from "@/components/FaqSection";
import LatestSlider from "@/components/home/LatestSlider";
import Testimonials from "@/components/Testimonials";
import FeaturesGrid from "@/components/home/FeaturesGrid";

export const metadata: Metadata = {
  title: "JanSevaHelp | सरकारी योजनाएं और जन सेवाएं 2026 - सरल हिंदी में",
  description:
    "सभी प्रमुख भारतीय सरकारी योजनाओं, पीएम किसान, ई-श्रम, आयुष्मान भारत और जन सेवाओं की पात्रता, दस्तावेज़ और ऑनलाइन आवेदन प्रक्रिया सरल हिंदी में जानें।",
  keywords: [
    "सरकारी योजना",
    "सरकारी योजना 2026",
    "सरकारी योजना लिस्ट",
    "पीएम किसान योजना",
    "आयुष्मान भारत",
    "ऑनलाइन आवेदन कैसे करें",
    "योजना की जानकारी",
    "सरकारी सेवाएं",
    "JanSevaHelp",
  ],
  alternates: {
    canonical: "https://www.jansevahelp.com/hi",
    languages: {
      en: "https://www.jansevahelp.com",
      hi: "https://www.jansevahelp.com/hi",
      "x-default": "https://www.jansevahelp.com",
    },
  },
  openGraph: {
    type: "website",
    locale: "hi_IN",
    siteName: "JanSevaHelp",
    title: "JanSevaHelp | सरकारी योजनाएं और जन सेवाएं 2026",
    description:
      "भारत की सभी प्रमुख सरकारी योजनाओं और ऑनलाइन सेवाओं की जानकारी सरल हिंदी में।",
    url: "https://www.jansevahelp.com/hi",
  },
  twitter: {
    card: "summary_large_image",
    title: "JanSevaHelp | सरकारी योजनाएं 2026",
    description:
      "भारत की सभी प्रमुख सरकारी योजनाओं और जन सेवाओं की पूरी जानकारी सरल हिंदी में।",
  },
};

export default function HindiHomePage() {
  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "JanSevaHelp - सरकारी योजनाएं और जन सेवाएं 2026",
    description:
      "सभी प्रमुख भारतीय सरकारी योजनाओं और जन सेवाओं की पात्रता, दस्तावेज़ और ऑनलाइन आवेदन प्रक्रिया सरल हिंदी में।",
    url: "https://www.jansevahelp.com/hi",
    inLanguage: "hi-IN",
    isPartOf: {
      "@type": "WebSite",
      name: "JanSevaHelp",
      url: "https://www.jansevahelp.com",
    },
  };

  return (
    <div className="w-full bg-slate-50 flex flex-col pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <HeroSection lang="hi" />
      <LatestSlider lang="hi" />
      <FeaturesGrid lang="hi" />
      <TrendingUpdates lang="hi" />
      <HowItWorks lang="hi" />
      <Testimonials lang="hi" />
      <FaqSection lang="hi" />
    </div>
  );
}
