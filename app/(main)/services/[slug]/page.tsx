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
import { cleanHTML } from "@/lib/constants";
import SimplifyButton from "@/components/SimplifyButton";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const scheme = await getServiceBySlug(slug);
  if (!scheme) return { title: "Not Found" };

  return {
    title: `${scheme.name} - Online Application, Process & Kaise Apply Kare | JanSevaHelp`,
    description: `${scheme.summary} - Jaaniye iske bare mein, zaroori documents, aur form kaise bhare.`,
    keywords: [
      scheme.name,
      `${scheme.name} online apply`,
      `${scheme.name} kaise bhare`,
      `${scheme.name} download form`,
      `${scheme.name} check status`,
      "sarkari yojana",
      "portal registration",
      scheme.category
    ],
    alternates: { canonical: `https://www.jansevahelp.com/services/${slug}` },
    openGraph: {
      title: `${scheme.name} | JanSevaHelp`,
      description: scheme.summary,
      url: `https://www.jansevahelp.com/services/${slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${scheme.name} | JanSevaHelp`,
      description: scheme.summary,
    },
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
    inLanguage: ["en-IN", "hi-IN"],
    keywords: `${scheme.name}, sarkari yojana, portal registration, online form kaise bhare, download form`,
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
        <div className="mb-8 sm:mb-10">
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge className="bg-indigo-100 text-indigo-700 capitalize text-[10px] sm:text-xs font-black tracking-widest px-2 sm:px-3 py-1">
              {scheme.type}
            </Badge>

            <Badge className="bg-emerald-100 text-emerald-700 capitalize text-[10px] sm:text-xs font-black tracking-widest px-2 sm:px-3 py-1">
              {scheme.category}
            </Badge>

            <Badge className="bg-slate-100 text-slate-700 capitalize text-[10px] sm:text-xs font-black tracking-widest px-2 sm:px-3 py-1 flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {scheme.rules?.state || "All India"}
            </Badge>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-slate-900 mb-4 sm:mb-6 tracking-tight leading-tight">
            {scheme.name}
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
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

          <div className="flex flex-wrap items-center gap-3 sm:gap-6 mt-4 sm:mt-6 text-xs sm:text-sm font-bold text-slate-400 uppercase tracking-wider">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Last updated:
              {scheme.lastUpdated
                ? new Date(scheme.lastUpdated).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })
                : "N/A"}
            </div>

            {scheme.introducedDate && (
              <div className="flex items-center gap-2 px-2 sm:px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full">
                <Calendar className="h-4 w-4" />
                Introduced:
                {new Date(scheme.introducedDate).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </div>
            )}
          </div>
        </div>

        {/* IMAGE */}
        {scheme.imageUrl && (
          <img
            src={scheme.imageUrl}
            alt={scheme.name}
            className="w-full h-48 sm:h-64 md:h-96 object-fill rounded-2xl sm:rounded-[2rem] border border-slate-100 shadow-xl mb-8 sm:mb-12"
          />
        )}

        {/* CONTENT */}
        <div className="prose prose-sm sm:prose lg:prose-lg max-w-none text-slate-700 space-y-8 sm:space-y-12">

          {scheme.description && (
            <section>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-3 sm:mb-4">
                Overview (Iske Baare Mein)
              </h2>
              {/<[a-z][\s\S]*>/i.test(scheme.description) ? (
                <div
                  className="prose prose-sm sm:prose lg:prose-lg max-w-none leading-relaxed text-sm sm:text-lg"
                  dangerouslySetInnerHTML={{ __html: cleanHTML(scheme.description) }}
                />
              ) : (
                <div className="whitespace-pre-line leading-relaxed text-sm sm:text-lg">
                  {scheme.description}
                </div>
              )}
            </section>
          )}

          {scheme.eligibility &&
            scheme.eligibility.length > 0 &&
            scheme.eligibility[0] !== "" && (
              <Card className="bg-emerald-50 border-emerald-100 shadow-none rounded-2xl sm:rounded-3xl">
                <CardContent className="pt-5 sm:pt-8 pb-6 sm:pb-8 px-4 sm:px-6 md:px-8">
                  <h3 className="text-lg sm:text-xl font-black text-emerald-900 flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                    <CheckCircle className="h-5 w-5 sm:h-7 sm:w-7 text-emerald-600" />
                    Who is Eligible? (Kaun Apply Kar Sakta Hai?)
                  </h3>
                  <ul className="list-disc pl-5 space-y-2 sm:space-y-3 font-medium text-emerald-900/80 text-sm sm:text-base">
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
                <h3 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                  <FileText className="h-5 w-5 sm:h-7 sm:w-7 text-blue-600" />
                  Documents Required (Zaroori Dastavez)
                </h3>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {scheme.documents.map((doc: string, i: number) => (
                    <li
                      key={i}
                      className="bg-white border border-slate-200 p-3 sm:p-4 rounded-xl sm:rounded-2xl font-bold text-slate-700 shadow-sm"
                    >
                      {doc.split("|").map((part, idx) => (
                        <div
                          key={idx}
                          className={
                            idx === 0
                              ? "font-semibold text-black text-sm sm:text-base"
                              : "text-black font-normal text-sm sm:text-base"
                          }
                        >
                          {part}
                        </div>
                      ))}
                    </li>
                  ))}
                </ul>
              </section>
            )}

          {/* STEPS */}
          {scheme.steps && scheme.steps.length > 0 && (
            <section>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                <ListChecks className="h-5 w-5 sm:h-7 sm:w-7 text-violet-600" />
                Process & Guidelines (Kaise Apply Kare)
              </h3>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl sm:rounded-[2rem] p-4 sm:p-6 md:p-8 shadow-sm">
                <div className="space-y-1">
                  {scheme.steps.map((step: string, i: number) => {
                    const cleanStep = step.replace(/\u200B/g, "").trim();
                    const isSeparator = cleanStep === "";

                    const prevClean =
                      scheme.steps[i - 1]?.replace(/\u200B/g, "").trim();
                    const isBoldStep = i === 0 || prevClean === "";

                    return (
                      <div key={i}>
                        {isSeparator ? (
                          <div className="h-4 sm:h-6 md:h-8" />
                        ) : (
                          <div className="flex items-start gap-3 sm:gap-4 mb-2 sm:mb-3">
                            {!isBoldStep && (
                              <div className="mt-2 h-2 w-2 rounded-full bg-violet-300 shrink-0" />
                            )}
                            <p
                              className={`leading-relaxed text-sm sm:text-[1.05rem] ${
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

          {/* FAQ */}
          {scheme.faqs && scheme.faqs.length > 0 && (
            <section className="bg-white border border-slate-200 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm">
              <h3 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8">
                <HelpCircle className="h-5 w-5 sm:h-7 sm:w-7 text-orange-500" />
                Frequently Asked Questions (Aksar Puche Jane Wale Sawal)
              </h3>

              <Accordion type="single" collapsible className="w-full">
                {scheme.faqs.map((faq: FAQ, i: number) => (
                  <AccordionItem key={i} value={`item-${i}`}>
                    <AccordionTrigger className="text-left font-bold text-sm sm:text-lg py-3 sm:py-4">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-slate-600 font-medium text-sm sm:text-base pb-3 sm:pb-4">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          )}

          {/* CTA */}
          {scheme.officialLink && (
            <div className="pt-6 sm:pt-8 flex justify-center md:justify-start">
              <a
                href={scheme.officialLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button className="w-full sm:w-auto text-base sm:text-lg h-12 sm:h-14 px-6 sm:px-8 rounded-xl sm:rounded-2xl bg-indigo-600 hover:bg-indigo-700 flex items-center justify-center">
                  <span className="truncate">
                    Visit Official Government Website
                  </span>
                  <ExternalLink className="ml-2 h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
                </Button>
              </a>
            </div>
          )}
        </div>
      </div>
    </>
  );
}