import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the privacy policy of JanSevaHelp to understand how we handle data and protect user privacy.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white p-8 md:p-12 rounded-[2rem] border border-slate-200 shadow-sm prose prose-lg max-w-none text-slate-700">
          <h1 className="text-4xl font-black text-slate-900 mb-2">
            Privacy Policy
          </h1>
          <p className="text-slate-500 mb-8">Effective Date: March 2026</p>

          <p>
            At JanSevaHelp, the privacy of our visitors is of extreme importance
            to us. This privacy policy document outlines the types of personal
            information is received and collected by JanSevaHelp and how it is
            used.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">
            1. Information We Do NOT Collect
          </h2>
          <p>
            We are a strictly informational website. We do <strong>not</strong>{" "}
            ask for, collect, or store sensitive personal information such as
            your Aadhaar Card number, PAN Card number, Bank Account details, or
            OTPs. If any website claiming to be us asks for this information, it
            is a scam.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">2. Log Files</h2>
          <p>
            Like many other Web sites, JanSevaHelp makes use of log files. The
            information inside the log files includes internet protocol (IP)
            addresses, type of browser, Internet Service Provider (ISP),
            date/time stamp, referring/exit pages, and number of clicks to
            analyze trends, administer the site, track user’s movement around
            the site, and gather demographic information. IP addresses and other
            such information are not linked to any information that is
            personally identifiable.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">
            3. Cookies and Web Beacons
          </h2>
          <p>
            JanSevaHelp uses cookies to store information about visitors'
            preferences, record user-specific information on which pages the
            user access or visit, customize Web page content based on visitors'
            browser type or other information that the visitor sends via their
            browser.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">
            4. Google AdSense (Future Implementation)
          </h2>
          <p>
            Third party vendors, including Google, use cookies to serve ads
            based on a user's prior visits to your website or other websites.
            Google's use of advertising cookies enables it and its partners to
            serve ads to your users based on their visit to your sites and/or
            other sites on the Internet. Users may opt out of personalized
            advertising by visiting Google's Ads Settings.
          </p>

          <h2 className="text-2xl font-bold text-slate-900">5. Contact Us</h2>
          <p>
            If you require any more information or have any questions about our
            privacy policy, please feel free to contact us by email at
            support@jansevahelp.com.
          </p>
        </div>
      </div>
    </div>
  );
}
