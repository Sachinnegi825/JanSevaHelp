import { Metadata } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.jansevahelp.com"),
  title: {
    default: "JanSevaHelp | All Government Schemes & Services Guide 2026",
    template: "%s | JanSevaHelp",
  },
  description:
    "Your trusted platform for Indian government schemes, financial benefits, application procedures, and essential public services.",
  keywords: [
    "government schemes",
    "india",
    "sarkari yojana",
    "pm kisan",
    "ration card",
    "how to apply",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "JanSevaHelp",
    title: "JanSevaHelp | Government Schemes & Services Guide",
    description:
      "Browse our comprehensive directory of government schemes and public services in India.",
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.google-analytics.com" />
      </head>
      <body className="min-h-screen bg-slate-50 flex flex-col font-sans">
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
        <Analytics />
        <SpeedInsights />{" "}
      </body>
    </html>
  );
}
