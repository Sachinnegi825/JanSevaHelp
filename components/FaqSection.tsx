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

export default function FaqSection() {
  return (
    <section className="py-16 bg-slate-50">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-slate-500 font-medium">
            Everything you need to know about using JanSevaHelp.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, i) => (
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
