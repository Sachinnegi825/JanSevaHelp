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
import { cleanHTML } from "@/lib/constants";
import SimplifyButton from "@/components/SimplifyButton";

// SEO
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const scheme = await getServiceBySlug(slug);
  if (!scheme) return { title: "Not Found" };

  return {
    title: `${scheme.name} - Eligibility, Benefits & Kaise Apply Kare | JanSevaHelp`,
    description: `${scheme.summary} - Jaaniye iske bare mein, zaroori documents, aur form kaise bhare.`,
    keywords: [
      scheme.name,
      `${scheme.name} online apply`,
      `${scheme.name} kaise bhare`,
      `${scheme.name} check status`,
      "sarkari yojana",
      "sarkari yojana list",
      scheme.category
    ],
    alternates: { canonical: `https://www.jansevahelp.com/schemes/${slug}` },
    openGraph: {
      title: `${scheme.name} | JanSevaHelp`,
      description: scheme.summary,
      url: `https://www.jansevahelp.com/schemes/${slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${scheme.name} | JanSevaHelp`,
      description: scheme.summary,
    },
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
    inLanguage: ["en-IN", "hi-IN"],
    keywords: `${scheme.name}, sarkari yojana, kaise apply kare, online form`,
  };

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

      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 max-w-4xl">

        {/* HEADER */}
        <div className="mb-6 sm:mb-8">
          <Badge className="mb-3 sm:mb-4 bg-indigo-100 text-indigo-700 capitalize text-xs sm:text-sm px-3 py-1">
            {scheme.category}
          </Badge>

          <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 sm:mb-6 leading-tight">
            {scheme.name}
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed">
            {scheme.summary}
          </p>

          {/* AI Simplify Button */}
          <div className="mt-5">
            <SimplifyButton
              name={scheme.name}
              description={scheme.description}
              eligibility={scheme.eligibility}
              steps={scheme.steps}
            />
          </div>

          {scheme?.introducedDate && (
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs sm:text-sm font-semibold">
              <Calendar className="h-4 w-4" />
              Last Updated:{" "}
              {new Date(scheme.introducedDate).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
                timeZone: "Asia/Kolkata",
              })}
            </div>
          )}
        </div>

        {/* IMAGE */}
        {scheme.imageUrl && (
          <img
            src={scheme.imageUrl}
            alt={scheme.name}
            className="w-full h-48 sm:h-64 md:h-96 object-cover rounded-2xl sm:rounded-3xl shadow-md mb-8 sm:mb-10"
          />
        )}

        {/* CONTENT */}
        <div className="prose prose-sm sm:prose lg:prose-lg max-w-none text-slate-700 space-y-8 sm:space-y-10">

          {/* OVERVIEW */}
          {scheme.description && (
            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                Overview (Iske Baare Mein)
              </h2>
              {/<[a-z][\s\S]*>/i.test(scheme.description) ? (
                <div
                  className="prose prose-sm sm:prose lg:prose-lg max-w-none leading-relaxed text-sm sm:text-base"
                  dangerouslySetInnerHTML={{ __html: cleanHTML(scheme.description) }}
                />
              ) : (
                <div className="whitespace-pre-line leading-relaxed text-sm sm:text-base">
                  {scheme.description}
                </div>
              )}
            </section>
          )}

          {/* ELIGIBILITY */}
          <Card className="bg-emerald-50 border-emerald-100 shadow-none">
            <CardContent className="pt-4 sm:pt-6">
              <h3 className="text-lg sm:text-xl font-bold text-emerald-900 flex items-center gap-2 mb-3 sm:mb-4">
                <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6" />
                Who is Eligible? (Kaun Apply Kar Sakta Hai?)
              </h3>

              <ul className="list-disc pl-5 space-y-1 sm:space-y-2 text-sm sm:text-base">
                {scheme.eligibility.map((item: string, i: number) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* DOCUMENTS */}
          <section>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2 mb-3 sm:mb-4">
              <FileText className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
              Documents Required (Zaroori Dastavez)
            </h3>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
              {scheme.documents.map((doc: string, i: number) => (
                <li
                  key={i}
                  className="bg-slate-100 p-2 sm:p-3 rounded-lg text-sm sm:text-base font-medium"
                >
                  {doc}
                </li>
              ))}
            </ul>
          </section>

          {/* STEPS */}
          <section>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2 mb-3 sm:mb-4">
              <ListChecks className="h-5 w-5 sm:h-6 sm:w-6 text-violet-600" />
              How to Apply (Form Kaise Bhare)
            </h3>

            <ol className="space-y-3 sm:space-y-4">
              {scheme.steps.map((step: string, i: number) => (
                <li key={i} className="flex gap-3 sm:gap-4">
                  <span className="bg-indigo-600 text-white rounded-full w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center shrink-0 text-xs sm:text-sm font-bold">
                    {i + 1}
                  </span>
                  <span className="text-sm sm:text-base whitespace-pre-line">{step.replace(/\\n/g, '\n')}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          {/* FAQ */}

          {scheme.faqs && scheme.faqs.length > 0 && (
            <section className="bg-white border rounded-xl sm:rounded-2xl p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2 mb-4 sm:mb-6">
                <HelpCircle className="h-5 w-5 sm:h-6 sm:w-6 text-orange-600" />
                Frequently Asked Questions (Aksar Puche Jane Wale Sawal)
              </h3>

              <Accordion type="single" collapsible className="w-full">
                {scheme.faqs.map((faq: FAQ, i: number) => (
                  <AccordionItem key={i} value={`item-${i}`}>
                    <AccordionTrigger className="text-left text-sm sm:text-base font-semibold">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-slate-600 text-sm sm:text-base">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          )}

          {/* CTA */}
          <div className="pt-6 sm:pt-8 flex justify-center md:justify-start">
            <a
              href={scheme.officialLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <Button
                size="lg"
                className="w-full sm:w-auto text-base sm:text-lg h-12 sm:h-14 px-6 sm:px-8 rounded-xl sm:rounded-2xl bg-indigo-600 hover:bg-indigo-700 flex items-center justify-center"
              >
                <span className="truncate">
                  Visit Official Government Website
                </span>
                <ExternalLink className="ml-2 h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
              </Button>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}