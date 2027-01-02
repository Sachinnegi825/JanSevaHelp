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
  MapPin,
  Languages,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FAQ } from "@/lib/types";
import { cleanHTML } from "@/lib/constants";
import { DETAIL_LABELS, getLocalizedService, Lang } from "@/lib/i18n";
import SimplifyButton from "@/components/SimplifyButton";
import RelatedItems from "@/components/detail/RelatedItems";

export async function buildServiceMetadata(slug: string, lang: Lang): Promise<Metadata> {
  const scheme = await getServiceBySlug(slug);
  if (!scheme) return { title: "Not Found" };

  const content = getLocalizedService(scheme, lang);
  const enUrl = `https://www.jansevahelp.com/services/${slug}`;
  const hiUrl = `https://www.jansevahelp.com/hi/services/${slug}`;
  const canonical = lang === "hi" ? hiUrl : enUrl;

  const title =
    lang === "hi"
      ? `${content.name} - ऑनलाइन आवेदन, प्रक्रिया और दस्तावेज़ | JanSevaHelp`
      : `${content.name} - Online Application, Process & Kaise Apply Kare | JanSevaHelp`;

  const description =
    lang === "hi"
      ? `${content.summary} - जानिए ऑनलाइन आवेदन प्रक्रिया, आवश्यक दस्तावेज़ और आधिकारिक लिंक।`
      : `${content.summary} - Jaaniye iske bare mein, zaroori documents, aur form kaise bhare.`;

  return {
    title,
    description,
    keywords:
      lang === "hi"
        ? [
            content.name,
            `${content.name} ऑनलाइन आवेदन`,
            `${content.name} प्रक्रिया`,
            `${content.name} दस्तावेज़`,
            "सरकारी सेवाएं",
            "ऑनलाइन पोर्टल",
            scheme.name,
            scheme.category,
          ]
        : [
            content.name,
            scheme.name,
            `${scheme.name} online apply`,
            `${scheme.name} kaise bhare`,
            "sarkari yojana",
            "portal registration",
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

export default async function ServiceDetailView({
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
  const switchHref = lang === "hi" ? `/services/${slug}` : `/hi/services/${slug}`;

  const pageUrl =
    lang === "hi"
      ? `https://www.jansevahelp.com/hi/services/${slug}`
      : `https://www.jansevahelp.com/services/${slug}`;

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
        ? `${content.name}, सरकारी सेवाएं, ऑनलाइन आवेदन, प्रक्रिया, दस्तावेज़`
        : `${content.name}, sarkari yojana, portal registration, online form kaise bhare`,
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
        name: lang === "hi" ? "जन सेवाएं" : "Services",
        item: "https://www.jansevahelp.com/services",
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
        <div className="mb-8 sm:mb-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex flex-wrap gap-2">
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

            <Link
              href={switchHref}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-white border border-slate-200 text-slate-700 hover:border-indigo-300 hover:text-indigo-700 shadow-sm transition-colors"
            >
              <Languages className="h-4 w-4 text-indigo-600" />
              {labels.switchToLabel}
            </Link>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-slate-900 mb-4 sm:mb-6 tracking-tight leading-tight">
            {content.name}
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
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

          <div className="flex flex-wrap items-center gap-3 sm:gap-6 mt-4 sm:mt-6 text-xs sm:text-sm font-bold text-slate-400 uppercase tracking-wider">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {labels.lastUpdated}:{" "}
              {scheme.lastUpdated
                ? new Date(scheme.lastUpdated).toLocaleDateString(
                    lang === "hi" ? "hi-IN" : "en-IN",
                    {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    }
                  )
                : "N/A"}
            </div>

            {scheme.introducedDate && (
              <div className="flex items-center gap-2 px-2 sm:px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full">
                <Calendar className="h-4 w-4" />
                {labels.introduced}:{" "}
                {new Date(scheme.introducedDate).toLocaleDateString(
                  lang === "hi" ? "hi-IN" : "en-IN",
                  {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  }
                )}
              </div>
            )}
          </div>
        </div>

        {/* IMAGE */}
        {scheme.imageUrl && (
          <img
            src={scheme.imageUrl}
            alt={content.name}
            width={1200}
            height={630}
            decoding="async"
            className="w-full h-48 sm:h-64 md:h-96 object-fill rounded-2xl sm:rounded-[2rem] border border-slate-100 shadow-xl mb-8 sm:mb-12"
          />
        )}

        {/* CONTENT */}
        <div className="prose prose-sm sm:prose lg:prose-lg max-w-none text-slate-700 space-y-8 sm:space-y-12">
          {content.description && (
            <section>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-3 sm:mb-4">
                {labels.overview}
              </h2>
              {/<[a-z][\s\S]*>/i.test(content.description) ? (
                <div
                  className="prose prose-sm sm:prose lg:prose-lg max-w-none leading-relaxed text-sm sm:text-lg"
                  dangerouslySetInnerHTML={{ __html: cleanHTML(content.description) }}
                />
              ) : (
                <div className="whitespace-pre-line leading-relaxed text-sm sm:text-lg">
                  {content.description}
                </div>
              )}
            </section>
          )}

          {content.eligibility &&
            content.eligibility.length > 0 &&
            content.eligibility[0] !== "" && (
              <Card className="bg-emerald-50 border-emerald-100 shadow-none rounded-2xl sm:rounded-3xl">
                <CardContent className="pt-5 sm:pt-8 pb-6 sm:pb-8 px-4 sm:px-6 md:px-8">
                  <h3 className="text-lg sm:text-xl font-black text-emerald-900 flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                    <CheckCircle className="h-5 w-5 sm:h-7 sm:w-7 text-emerald-600" />
                    {labels.eligibility}
                  </h3>
                  <ul className="list-disc pl-5 space-y-2 sm:space-y-3 font-medium text-emerald-900/80 text-sm sm:text-base">
                    {content.eligibility.map((item: string, i: number) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

          {content.documents &&
            content.documents.length > 0 &&
            content.documents[0] !== "" && (
              <section>
                <h3 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                  <FileText className="h-5 w-5 sm:h-7 sm:w-7 text-blue-600" />
                  {labels.documents}
                </h3>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {content.documents.map((doc: string, i: number) => (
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
          {content.steps && content.steps.length > 0 && (
            <section>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                <ListChecks className="h-5 w-5 sm:h-7 sm:w-7 text-violet-600" />
                {labels.steps}
              </h3>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl sm:rounded-[2rem] p-4 sm:p-6 md:p-8 shadow-sm">
                <div className="space-y-1">
                  {content.steps.map((step: string, i: number) => {
                    const cleanStep = step.replace(/\u200B/g, "").trim();
                    const isSeparator = cleanStep === "";

                    const prevClean = content.steps[i - 1]
                      ?.replace(/\u200B/g, "")
                      .trim();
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
          {content.faqs && content.faqs.length > 0 && (
            <section className="bg-white border border-slate-200 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm">
              <h3 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8">
                <HelpCircle className="h-5 w-5 sm:h-7 sm:w-7 text-orange-500" />
                {labels.faqs}
              </h3>

              <Accordion type="single" collapsible className="w-full">
                {content.faqs.map((faq: FAQ, i: number) => (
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
                  <span className="truncate">{labels.officialBtn}</span>
                  <ExternalLink className="ml-2 h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
                </Button>
              </a>
            </div>
          )}

          <RelatedItems items={relatedItems} lang={lang} />
        </div>
      </div>
    </>
  );
}
