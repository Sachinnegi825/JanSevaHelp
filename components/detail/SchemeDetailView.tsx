import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlug, getRelatedServices } from "@/app/actions/serviceActions";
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
  Languages,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FAQ } from "@/lib/types";
import { cleanHTML } from "@/lib/constants";
import { DETAIL_LABELS, getLocalizedService, Lang } from "@/lib/i18n";
import SimplifyButton from "@/components/SimplifyButton";
import RelatedItems from "@/components/detail/RelatedItems";

export async function buildSchemeMetadata(slug: string, lang: Lang): Promise<Metadata> {
  const scheme = await getServiceBySlug(slug);
  if (!scheme) return { title: "Not Found" };

  const content = getLocalizedService(scheme, lang);
  const enUrl = `https://www.jansevahelp.com/schemes/${slug}`;
  const hiUrl = `https://www.jansevahelp.com/hi/schemes/${slug}`;
  const canonical = lang === "hi" ? hiUrl : enUrl;

  const title =
    lang === "hi"
      ? `${content.name} - पात्रता, लाभ और आवेदन प्रक्रिया | JanSevaHelp`
      : `${content.name} - Eligibility, Benefits & Kaise Apply Kare | JanSevaHelp`;

  const description =
    lang === "hi"
      ? `${content.summary} - जानिए पात्रता, आवश्यक दस्तावेज़ और ऑनलाइन आवेदन प्रक्रिया।`
      : `${content.summary} - Jaaniye iske bare mein, zaroori documents, aur form kaise bhare.`;

  return {
    title,
    description,
    keywords:
      lang === "hi"
        ? [
            content.name,
            `${content.name} ऑनलाइन आवेदन`,
            `${content.name} पात्रता`,
            `${content.name} दस्तावेज़`,
            "सरकारी योजना",
            "सरकारी योजना 2026",
            scheme.name,
            scheme.category,
          ]
        : [
            content.name,
            scheme.name,
            `${scheme.name} online apply`,
            `${scheme.name} kaise bhare`,
            "sarkari yojana",
            scheme.category,
          ],
    alternates: {
      canonical,
      languages: {
        en: enUrl,
        hi: hiUrl,
        "x-default": enUrl,
      },
    },
    openGraph: {
      title: `${content.name} | JanSevaHelp`,
      description: content.summary,
      url: canonical,
      locale: lang === "hi" ? "hi_IN" : "en_IN",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${content.name} | JanSevaHelp`,
      description: content.summary,
    },
  };
}

export default async function SchemeDetailView({
  slug,
  lang,
}: {
  slug: string;
  lang: Lang;
}) {
  const scheme = await getServiceBySlug(slug);
  if (!scheme) notFound();

  const relatedItems = await getRelatedServices(scheme.category, slug, 6);

  const content = getLocalizedService(scheme, lang);
  const labels = DETAIL_LABELS[lang];
  const switchHref = lang === "hi" ? `/schemes/${slug}` : `/hi/schemes/${slug}`;

  const pageUrl =
    lang === "hi"
      ? `https://www.jansevahelp.com/hi/schemes/${slug}`
      : `https://www.jansevahelp.com/schemes/${slug}`;

  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: content.name,
    description: content.summary,
    datePublished: scheme.lastUpdated,
    dateModified: scheme.lastUpdated,
    mainEntityOfPage: pageUrl,
    author: { "@type": "Organization", name: "JanSevaHelp" },
    publisher: {
      "@type": "Organization",
      name: "JanSevaHelp",
      url: "https://www.jansevahelp.com",
    },
    inLanguage: lang === "hi" ? "hi-IN" : "en-IN",
    keywords:
      lang === "hi"
        ? `${content.name}, सरकारी योजना, पात्रता, ऑनलाइन आवेदन, दस्तावेज़`
        : `${content.name}, sarkari yojana, kaise apply kare, online form`,
  };

  const jsonLdBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: lang === "hi" ? "होम" : "Home",
        item: lang === "hi" ? "https://www.jansevahelp.com/hi" : "https://www.jansevahelp.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: lang === "hi" ? "सरकारी योजनाएं" : "Schemes",
        item: "https://www.jansevahelp.com/schemes",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: content.name,
        item: pageUrl,
      },
    ],
  };

  let jsonLdFaq = null;
  if (content.faqs && content.faqs.length > 0) {
    jsonLdFaq = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: lang === "hi" ? "hi-IN" : "en-IN",
      mainEntity: content.faqs.map((faq: FAQ) => ({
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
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
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3 sm:mb-4">
            <Badge className="bg-indigo-100 text-indigo-700 capitalize text-xs sm:text-sm px-3 py-1">
              {scheme.category}
            </Badge>
            <Link
              href={switchHref}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-white border border-slate-200 text-slate-700 hover:border-indigo-300 hover:text-indigo-700 shadow-sm transition-colors"
            >
              <Languages className="h-4 w-4 text-indigo-600" />
              {labels.switchToLabel}
            </Link>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 sm:mb-6 leading-tight">
            {content.name}
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed">
            {content.summary}
          </p>

          {/* AI Simplify Button */}
          <div className="mt-5">
            <SimplifyButton
              name={content.name}
              description={content.description}
              eligibility={content.eligibility}
              steps={content.steps}
            />
          </div>

          {scheme?.introducedDate && (
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs sm:text-sm font-semibold">
              <Calendar className="h-4 w-4" />
              {labels.lastUpdated}:{" "}
              {new Date(scheme.introducedDate).toLocaleDateString(
                lang === "hi" ? "hi-IN" : "en-IN",
                {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  timeZone: "Asia/Kolkata",
                }
              )}
            </div>
          )}
        </div>

        {/* IMAGE */}
        {scheme.imageUrl && (
          <img
            src={scheme.imageUrl}
            alt={content.name}
            width={1200}
            height={630}
            decoding="async"
            className="w-full h-48 sm:h-64 md:h-96 object-cover rounded-2xl sm:rounded-3xl shadow-md mb-8 sm:mb-10"
          />
        )}

        {/* CONTENT */}
        <div className="prose prose-sm sm:prose lg:prose-lg max-w-none text-slate-700 space-y-8 sm:space-y-10">
          {/* OVERVIEW */}
          {content.description && (
            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                {labels.overview}
              </h2>
              {/<[a-z][\s\S]*>/i.test(content.description) ? (
                <div
                  className="prose prose-sm sm:prose lg:prose-lg max-w-none leading-relaxed text-sm sm:text-base"
                  dangerouslySetInnerHTML={{ __html: cleanHTML(content.description) }}
                />
              ) : (
                <div className="whitespace-pre-line leading-relaxed text-sm sm:text-base">
                  {content.description}
                </div>
              )}
            </section>
          )}

          {/* ELIGIBILITY */}
          <Card className="bg-emerald-50 border-emerald-100 shadow-none">
            <CardContent className="pt-4 sm:pt-6">
              <h3 className="text-lg sm:text-xl font-bold text-emerald-900 flex items-center gap-2 mb-3 sm:mb-4">
                <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6" />
                {labels.eligibility}
              </h3>

              <ul className="list-disc pl-5 space-y-1 sm:space-y-2 text-sm sm:text-base">
                {content.eligibility.map((item: string, i: number) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* DOCUMENTS */}
          <section>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2 mb-3 sm:mb-4">
              <FileText className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
              {labels.documents}
            </h3>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
              {content.documents.map((doc: string, i: number) => (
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
              {labels.steps}
            </h3>

            <ol className="space-y-3 sm:space-y-4">
              {content.steps.map((step: string, i: number) => (
                <li key={i} className="flex gap-3 sm:gap-4">
                  <span className="bg-indigo-600 text-white rounded-full w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center shrink-0 text-xs sm:text-sm font-bold">
                    {i + 1}
                  </span>
                  <span className="text-sm sm:text-base whitespace-pre-line">
                    {step.replace(/\\n/g, "\n")}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          {/* FAQ */}
          {content.faqs && content.faqs.length > 0 && (
            <section className="bg-white border rounded-xl sm:rounded-2xl p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2 mb-4 sm:mb-6">
                <HelpCircle className="h-5 w-5 sm:h-6 sm:w-6 text-orange-600" />
                {labels.faqs}
              </h3>

              <Accordion type="single" collapsible className="w-full">
                {content.faqs.map((faq: FAQ, i: number) => (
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
                <span className="truncate">{labels.officialBtn}</span>
                <ExternalLink className="ml-2 h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
              </Button>
            </a>
          </div>

          <RelatedItems items={relatedItems} lang={lang} />
        </div>
      </div>
    </>
  );
}
