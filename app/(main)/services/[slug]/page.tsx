import { getServiceBySlug } from "@/app/actions/serviceActions";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ExternalLink,
  CheckCircle,
  FileText,
  ListChecks,
  HelpCircle,
  Calendar,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { IService, FAQ } from "@/lib/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const scheme = await getServiceBySlug(slug);
  if (!scheme) return { title: "Not Found" };

  return {
    title: `${scheme.name} | JanSevaHelp`,
    description: scheme.summary,
    alternates: { canonical: `https://jansevahelp.com/services/${slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const scheme = await getServiceBySlug(slug);
  
  if (!scheme) notFound();

  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: scheme.name,
    description: scheme.summary,
    datePublished: scheme.lastUpdated,
    author: { "@type": "Organization", name: "JanSevaHelp" },
  };

  // 2. FAQ Schema (Only if FAQs exist)
  let jsonLdFaq = null;
  if (scheme.faqs && scheme.faqs.length > 0) {
    jsonLdFaq = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: scheme.faqs.map((faq: FAQ) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    };
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
      />
      {jsonLdFaq && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
        />
      )}
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="mb-10">
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge className="bg-indigo-100 text-indigo-700 hover:bg-indigo-200 capitalize text-xs font-black tracking-widest px-3 py-1">
              {scheme.type}
            </Badge>
            <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-200 capitalize text-xs font-black tracking-widest px-3 py-1">
              {scheme.category}
            </Badge>
            <Badge className="bg-slate-100 text-slate-700 hover:bg-slate-200 capitalize text-xs font-black tracking-widest px-3 py-1 flex items-center gap-1">
              <MapPin className="w-3 h-3" />{" "}
              {scheme.rules?.state || "All India"}
            </Badge>
          </div>

          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
            {scheme.name}
          </h1>
          <p className="text-xl text-slate-600 font-medium leading-relaxed">
            {scheme.summary}
          </p>

          <div className="flex items-center gap-2 mt-6 text-sm font-bold text-slate-400 uppercase tracking-wider">
            <Calendar className="h-4 w-4" />
            Last updated:{" "}
            {scheme.lastUpdated ? new Date(scheme.lastUpdated).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            }) : 'N/A'}
          </div>
        </div>

        {scheme.imageUrl && (
          <img
            src={scheme.imageUrl}
            alt={scheme.name}
            className="w-full h-64 md:h-96 object-fill rounded-[2rem] border border-slate-100 shadow-xl mb-12"
          />
        )}

        <div className="prose prose-lg max-w-none text-slate-700 space-y-12">
          {scheme.description && (
            <section>
              <h2 className="text-2xl font-black text-slate-900 mb-4">
                Overview
              </h2>
              <div className="whitespace-pre-line leading-relaxed text-lg">
                {scheme.description}
              </div>
            </section>
          )}

          {scheme.eligibility &&
            scheme.eligibility.length > 0 &&
            scheme.eligibility[0] !== "" && (
              <Card className="bg-emerald-50 border-emerald-100 shadow-none rounded-3xl">
                <CardContent className="pt-8 pb-8 px-6 md:px-8">
                  <h3 className="text-xl font-black text-emerald-900 flex items-center gap-3 mb-6">
                    <CheckCircle className="h-7 w-7 text-emerald-600" /> Who is
                    Eligible?
                  </h3>
                  <ul className="list-disc pl-5 space-y-3 font-medium text-emerald-900/80">
                    {scheme.eligibility.map((item: string, i: number) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

          {scheme.documents &&
            scheme.documents.length > 0 &&
            scheme.documents[0] !== "" && (
              <section>
                <h3 className="text-xl font-black text-slate-900 flex items-center gap-3 mb-6">
                  <FileText className="h-7 w-7 text-blue-600" /> Documents
                  Required
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {scheme.documents.map((doc: string, i: number) => (
                    <li
                      key={i}
                      className="bg-white border border-slate-200 p-4 rounded-2xl font-bold text-slate-700 shadow-sm"
                    >
                      {doc}
                    </li>
                  ))}
                </ul>
              </section>
            )}

          {/* STEPS & PROCESS SECTION */}
          {scheme.steps && scheme.steps.length > 0 && (
            <section>
              <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3 mb-6">
                <ListChecks className="h-7 w-7 text-violet-600" /> Process &
                Guidelines
              </h3>

              <div className="bg-slate-50 border border-slate-200 rounded-[2rem] p-6 md:p-8 shadow-sm">
                <div className="space-y-1">
                  {scheme.steps.map((step: string, i: number) => {
                    const isSeparator = step.trim() === "";
                    const isBoldStep =
                      i === 0 || scheme.steps[i - 1]?.trim() === "";

                    return (
                      <div key={i} className="group">
                        {isSeparator ? (
                          <div className="h-6 md:h-8" aria-hidden="true" />
                        ) : (
                          <div className="flex items-start gap-4 mb-3">
                            {/* Dot only for normal steps */}
                            {!isBoldStep && (
                              <div className="mt-2.5 h-2 w-2 rounded-full bg-violet-300 shrink-0 group-hover:bg-violet-600 group-hover:scale-125 transition-all duration-300" />
                            )}

                            <p
                              className={`text-[1.1rem] leading-relaxed ${
                                isBoldStep
                                  ? "font-bold text-slate-900"
                                  : "font-medium text-slate-700"
                              }`}
                            >
                              {step}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {scheme.faqs && scheme.faqs.length > 0 && (
            <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm">
              <h3 className="text-xl font-black text-slate-900 flex items-center gap-3 mb-8">
                <HelpCircle className="h-7 w-7 text-orange-500" /> Frequently
                Asked Questions
              </h3>
              <Accordion type="single" collapsible className="w-full">
                {scheme.faqs.map((faq: FAQ, i: number) => (
                  <AccordionItem
                    key={i}
                    value={`item-${i}`}
                    className="border-b-slate-100 last:border-0"
                  >
                    <AccordionTrigger className="text-left font-bold text-lg hover:text-indigo-600 py-4">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-slate-600 font-medium leading-relaxed pb-4 text-base">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          )}

          {scheme.officialLink && (
            <div className="pt-8 pb-12">
              <a
                href={scheme.officialLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full md:w-auto"
              >
                <Button
                  size="lg"
                  className="w-full md:w-auto text-lg h-16 px-10 rounded-2xl bg-indigo-600 hover:bg-indigo-700 font-black shadow-xl shadow-indigo-600/20 transition-all hover:-translate-y-1"
                >
                  Visit Official Government Website{" "}
                  <ExternalLink className="ml-3 h-6 w-6" />
                </Button>
              </a>
            </div>
          )}

          {scheme?.otherLink && (
            <div className="pt-8 pb-12">
              <a
                href={scheme.otherLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full md:w-auto"
              >
                <Button
                  size="lg"
                  className="w-full md:w-auto text-lg h-16 px-10 rounded-2xl bg-indigo-600 hover:bg-indigo-700 font-black shadow-xl shadow-indigo-600/20 transition-all hover:-translate-y-1"
                >
                  Visit Other Link <ExternalLink className="ml-3 h-6 w-6" />
                </Button>
              </a>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
