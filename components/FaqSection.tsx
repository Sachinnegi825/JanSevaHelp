import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Is this the official government website?",
    a: "No, JanSevaHelp is an independent, free platform. We simplify and aggregate data from official government sources (like india.gov.in) so citizens can find what they need quickly. Always verify and apply on official portals.",
  },
  {
    q: "How accurate is the eligibility engine?",
    a: "Our engine is updated regularly based on the latest 2026 ministry guidelines. However, it is an informational tool. Final eligibility is always determined by government officials when you submit your formal application.",
  },
  {
    q: "Do I need to upload my Aadhaar or PAN card?",
    a: "Absolutely not. We never ask for sensitive documents, Aadhaar numbers, or OTPs. Our checker only requires basic demographic info (like age, state, and income bracket) to show you relevant schemes.",
  },
  {
    q: "Is this service completely free?",
    a: "Yes. JanSevaHelp is a 100% free public service tool. We will never ask you for money to check eligibility or read our guides.",
  },
];

export default function FaqSection() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-slate-500">
            Everything you need to know about how JanSevaHelp works.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="bg-slate-50 border border-slate-100 rounded-2xl px-6 py-2 shadow-sm data-[state=open]:bg-white data-[state=open]:border-indigo-200 data-[state=open]:shadow-md transition-all"
            >
              <AccordionTrigger className="text-left text-lg md:text-xl font-bold text-slate-800 hover:text-indigo-600 hover:no-underline py-4">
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
