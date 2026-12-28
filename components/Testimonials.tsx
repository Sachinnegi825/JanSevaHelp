import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Star, Quote, MessageSquarePlus } from "lucide-react";
import { getApprovedReviews } from "@/app/actions/reviewActions";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import ReviewForm from "./ReviewForm";

const FEATURED_TESTIMONIALS = [
  {
    id: "f1",
    name: "Rajesh K.",
    role: "Farmer, UP",
    text: "I didn't know I was eligible for the Awas Yojana until I used this. The UI is incredibly simple, even on my old mobile.",
    rating: 5,
  },
  {
    id: "f2",
    name: "Priya S.",
    role: "Student, MH",
    text: "Found a ₹50,000 scholarship scheme for my post-graduation in just 2 minutes. This site is a lifesaver for students.",
    rating: 5,
  },
  {
    id: "f3",
    name: "Amit P.",
    role: "Small Business, GJ",
    text: "No confusing government jargon. Just clear steps on what documents I needed to apply for my MSME loan.",
    rating: 5,
  },
  {
    id: "f4",
    name: "Neha R.",
    role: "Homemaker, MP",
    text: "Helped me register for Ladli Behna Yojana. The guide was 100% accurate and saved me a trip to the cyber cafe.",
    rating: 5,
  },
];

export default async function Testimonials({ lang = "en" }: { lang?: "en" | "hi" }) {
  const isHi = lang === "hi";
  const userReviews = await getApprovedReviews();
  const allTestimonials = [...FEATURED_TESTIMONIALS, ...userReviews];

  return (
    <section className="bg-slate-900 py-16 overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-600/20 blur-3xl rounded-full"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-violet-600/10 blur-3xl rounded-full"></div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
          <div className="text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
              {isHi ? "नागरिकों का " : "Loved by "}
              <span className="text-indigo-400">{isHi ? "भरोसा" : "Citizens"}</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-xl">
              {isHi
                ? "भारत भर के नागरिकों के अनुभव, जिन्होंने JanSevaHelp से सही सरकारी योजनाओं का लाभ पाया।"
                : "Real stories from people across India who found their government benefits using JanSevaHelp."}
            </p>
          </div>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                size="lg"
                className="w-full cursor-pointer md:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-black h-16 px-10 rounded-2xl shadow-xl shadow-indigo-600/30 transition-all hover:scale-105 active:scale-95 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] transition-transform"></div>
                <MessageSquarePlus className="mr-2 h-6 w-6 group-hover:rotate-12 transition-transform" />
                {isHi ? "अपना अनुभव साझा करें" : "Share Your Story"}
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full sm:max-w-md bg-slate-950 border-slate-900 text-white p-0 overflow-y-auto"
            >
              <div className="relative h-full flex flex-col">
                {/* Decorative background for sheet */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 blur-[100px] -z-10"></div>

                <SheetHeader className="p-8 pt-12 pb-6 border-b border-slate-900 bg-slate-950/50 backdrop-blur-md sticky top-0 z-10">
                  <SheetTitle className="text-3xl font-black text-white tracking-tight">
                    Your <span className="text-indigo-400">Story</span> Matters
                  </SheetTitle>
                  <SheetDescription className="text-slate-400 text-base">
                    Help other citizens by sharing how you found your benefits.
                  </SheetDescription>
                </SheetHeader>

                <div className="px-8 flex-1">
                  <ReviewForm />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <Carousel className="w-full">
          <CarouselContent className="-ml-4">
            {allTestimonials.map((t) => (
              <CarouselItem
                key={t.id || t._id}
                className="pl-4 md:basis-1/2 lg:basis-1/3"
              >
                <Card className="bg-slate-800/40 backdrop-blur-md border-slate-700/50 hover:bg-slate-800/60 transition-all duration-300 h-full rounded-[2.5rem] border-2 group hover:border-indigo-500/50">
                  <CardContent className="p-8 md:p-10 flex flex-col h-full">
                    <Quote className="h-10 w-10 text-indigo-400 mb-6 opacity-40 group-hover:opacity-100 transition-opacity" />

                    <div className="flex text-yellow-400 mb-6 gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-5 w-5 ${
                            i < (t.rating || 5)
                              ? "fill-current"
                              : "text-slate-600"
                          }`}
                        />
                      ))}
                    </div>

                    <p className="text-slate-200 text-xl leading-relaxed mb-8 font-medium italic">
                      "{t.text}"
                    </p>

                    <div className="mt-auto flex items-center gap-4">
                      <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white font-black text-xl shadow-lg">
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-white text-lg leading-tight">
                          {t.name}
                        </p>
                        <p className="text-sm font-semibold text-indigo-400 tracking-wide uppercase">
                          {t.role}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="flex justify-center gap-6 mt-12">
            <CarouselPrevious
              className="static translate-y-0 bg-slate-800 text-white border-slate-700 hover:bg-indigo-600 hover:text-white h-14 w-14 rounded-2xl border-2 transition-all"
              aria-label="Previous slide"
            />
            <CarouselNext
              className="static translate-y-0 bg-slate-800 text-white border-slate-700 hover:bg-indigo-600 hover:text-white h-14 w-14 rounded-2xl border-2 transition-all"
              aria-label="Next slide"
            />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
