import { Metadata } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Inter } from "next/font/google";
import AIChatWidget from "@/components/AIChatWidget";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.jansevahelp.com"),
  title: {
    default: "JanSevaHelp | All Government Schemes & Services 2026",
    template: "%s | JanSevaHelp",
  },
  description:
    "Your trusted platform for Indian government schemes, financial benefits, application procedures, and essential public services.",
  keywords: [
    "sarkari yojana",
    "government schemes india",
    "online apply kaise kare",
    "sarkari yojana 2026",
    "sarkari yojana list",
    "pm yojana",
    "rozgar yojana",
    "check status",
    "nayi sarkari yojana",
    "india benefits",
    "online form kaise bhare",
    "jansevahelp",
    "pm kisan",
    "ration card"
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "JanSevaHelp",
    title: "JanSevaHelp | Sarkari Yojana & Government Schemes",
    description:
      "Browse our comprehensive directory of government schemes (Sarkari Yojana), check eligibility, and learn how to apply online.",
  },
  twitter: {
    card: "summary_large_image",
    title: "JanSevaHelp",
    description: "Your trusted platform for Indian government schemes.",
  },
  manifest: "/site.webmanifest",
  icons: {
    apple: "/apple-touch-icon.png",
  },
  verification: {
    google: "4YkIAWb0ntyrXs6VB7FsZbJh2fPUIsNPVvZ8pbfB8OY",
  },
  other: {
    "google-adsense-account": "ca-pub-5031448488869829",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "JanSevaHelp",
    "url": "https://www.jansevahelp.com",
    "logo": "https://www.jansevahelp.com/apple-touch-icon.png",
    "description": "Your trusted platform for Indian government schemes (Sarkari Yojana), financial benefits, application procedures, and essential public services.",
    "keywords": "sarkari yojana, government schemes india, online apply kaise kare, pm yojana, sarkari yojana list"
  };

  return (
    <html lang="en" className={`scroll-smooth ${inter.variable}`}>
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.google-analytics.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-slate-50 flex flex-col font-sans">
        {/* Google AdSense */}
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5031448488869829"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-9644E18V8K"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-9644E18V8K');
          `}
        </Script>
        <main className="flex-grow">{children}</main>
        <AIChatWidget />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
