import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Is JanSevaHelp an official government website?",
    a: "No, JanSevaHelp is an independent informational platform. We aggregate data from various official government sources to make it easier for citizens to discover and understand schemes. Always verify details on official government portals before applying.",
  },
  {
    q: "How often is the scheme information updated?",
    a: "Our team regularly monitors official government announcements and portals to ensure our data, application procedures, and deadlines are current for 2026.",
  },
  {
    q: "Do I need to pay to use this service?",
    a: "Absolutely not. JanSevaHelp is a 100% free public service. We will never ask you for money to view schemes, read guides, or access application links.",
  },
  {
    q: "Can I apply for schemes directly on your website?",
    a: "We provide direct, verified links to official government websites where you can safely submit your applications. We do not host the actual application forms to ensure your data remains secure on government servers.",
  },
  {
    q: "How can I find the right scheme for me?",
    a: "You can use the search bar or the category filters (e.g., Agriculture, Housing, Healthcare) on our directory page to find schemes that match your specific needs.",
  },
];

const hiFaqs = [
  {
    q: "क्या JanSevaHelp एक आधिकारिक सरकारी वेबसाइट है?",
    a: "नहीं, JanSevaHelp एक स्वतंत्र सूचना मंच है। हम विभिन्न आधिकारिक सरकारी स्रोतों से जानकारी एकत्र करके सरल भाषा में प्रस्तुत करते हैं। आवेदन करने से पहले हमेशा आधिकारिक सरकारी पोर्टल पर विवरण जांच लें।",
  },
  {
    q: "योजनाओं की जानकारी कितनी बार अपडेट की जाती है?",
    a: "हमारी टीम नियमित रूप से आधिकारिक सरकारी घोषणाओं और पोर्टल की निगरानी करती है ताकि 2026 के लिए सभी जानकारी, प्रक्रिया और तिथियां अपडेट रहें।",
  },
  {
    q: "क्या इस सेवा का उपयोग करने के लिए कोई शुल्क देना होगा?",
    a: "बिल्कुल नहीं। JanSevaHelp 100% मुफ्त सार्वजनिक सेवा है। हम योजनाएं देखने, गाइड पढ़ने या आधिकारिक लिंक पाने के लिए कभी पैसे नहीं मांगते।",
  },
  {
    q: "क्या मैं सीधे आपकी वेबसाइट पर योजनाओं के लिए आवेदन कर सकता हूं?",
    a: "हम आपको आधिकारिक सरकारी वेबसाइटों के सीधे और सत्यापित लिंक देते हैं, जहां आप सुरक्षित रूप से अपना आवेदन जमा कर सकते हैं।",
  },
  {
    q: "मैं अपने लिए सही योजना कैसे खोज सकता हूं?",
    a: "आप हमारे सर्च बार, श्रेणी फिल्टर या AI पात्रता जांच (Check Eligibility) टूल का उपयोग करके अपनी जरूरत के अनुसार सही योजना खोज सकते हैं।",
  },
];

export default function FaqSection({ lang = "en" }: { lang?: "en" | "hi" }) {
  const isHi = lang === "hi";
  const items = isHi ? hiFaqs : faqs;
  return (
    <section className="py-16 bg-slate-50">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
            {isHi ? "अक्सर पूछे जाने वाले प्रश्न" : "Frequently Asked Questions"}
          </h2>
          <p className="text-lg text-slate-500 font-medium">
            {isHi
              ? "JanSevaHelp के उपयोग से जुड़ी सभी जरूरी जानकारी।"
              : "Everything you need to know about using JanSevaHelp."}
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {items.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="bg-white cursor-pointer border border-slate-200 rounded-3xl px-6 py-2 shadow-sm hover:border-slate-300 data-[state=open]:border-slate-900 data-[state=open]:shadow-md transition-all duration-300"
            >
              <AccordionTrigger className="text-left cursor-pointer text-lg md:text-xl font-bold text-slate-900 hover:text-slate-600 hover:no-underline py-4">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-slate-600 text-base md:text-lg leading-relaxed pb-6">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
