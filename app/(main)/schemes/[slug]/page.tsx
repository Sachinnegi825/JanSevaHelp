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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { IService, FAQ } from "@/lib/types";

// 1. DYNAMIC SEO METADATA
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
    alternates: { canonical: `https://jansevahelp.com/schemes/${slug}` },
  };
}

export default async function SchemeDetailPage({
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
        {/* Header */}
        <div className="mb-8">
          <Badge className="mb-4 bg-indigo-100 text-indigo-700 hover:bg-indigo-200 capitalize text-sm px-3 py-1">
            {scheme.category}
          </Badge>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
            {scheme.name}
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            {scheme.summary}
          </p>
          <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Last updated: {scheme.lastUpdated ? new Date(scheme.lastUpdated).toLocaleDateString() : 'N/A'}
            </div>
            {scheme.introducedDate && (
              <div className="flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full font-bold">
                <Calendar className="h-4 w-4" />
                Introduced: {new Date(scheme.introducedDate).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </div>
            )}
          </div>
        </div>

        {/* Hero Image */}
        {scheme.imageUrl && (
          <img
            src={scheme.imageUrl}
            alt={scheme.name}
            className="w-full h-64 md:h-96 object-fill rounded-3xl shadow-lg mb-10"
          />
        )}

        {/* Main Content */}
        <div className="prose prose-lg max-w-none text-slate-700 space-y-10">
          <section>
            <h2 className="text-2xl font-bold text-slate-900">Overview</h2>
            <div className="whitespace-pre-line leading-relaxed">
              {scheme.description}
            </div>
          </section>

          {/* Eligibility */}
          <Card className="bg-emerald-50 border-emerald-100 shadow-none">
            <CardContent className="pt-6">
              <h3 className="text-xl font-bold text-emerald-900 flex items-center gap-2 mb-4">
                <CheckCircle className="h-6 w-6" /> Who is Eligible?
              </h3>
              <ul className="list-disc pl-5 space-y-2">
                {scheme.eligibility.map((item: string, i: number) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Documents */}
          <section>
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-4">
              <FileText className="h-6 w-6 text-blue-600" /> Documents Required
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {scheme.documents.map((doc: string, i: number) => (
                <li key={i} className="bg-slate-100 p-3 rounded-lg font-medium">
                  {doc}
                </li>
              ))}
            </ul>
          </section>

          {/* Steps */}
          <section>
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-4">
              <ListChecks className="h-6 w-6 text-violet-600" /> How to Apply
            </h3>
            <ol className="space-y-4">
              {scheme.steps.map((step: string, i: number) => (
                <li key={i} className="flex gap-4">
                  <span className="bg-indigo-600 text-white rounded-full w-8 h-8 flex items-center justify-center shrink-0 font-bold">
                    {i + 1}
                  </span>
                  <span className="pt-1">{step}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* FAQs */}
          {scheme.faqs && scheme.faqs.length > 0 && (
            <section className="bg-white border rounded-2xl p-6">
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-6">
                <HelpCircle className="h-6 w-6 text-orange-600" /> Frequently
                Asked Questions
              </h3>
              <Accordion type="single" collapsible className="w-full">
                {scheme.faqs.map((faq: FAQ, i: number) => (
                  <AccordionItem key={i} value={`item-${i}`}>
                    <AccordionTrigger className="text-left cursor-pointer font-semibold">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-slate-600 leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          )}

          {/* CTA */}
          <div className="pt-8">
            <a
              href={scheme.officialLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                className="w-full md:w-auto text-lg h-14 px-8 rounded-2xl bg-indigo-600 hover:bg-indigo-700"
              >
                Visit Official Government Website{" "}
                <ExternalLink className="ml-2 h-5 w-5" />
              </Button>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
