"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Star, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Rajesh K.",
    role: "Farmer, UP",
    text: "I didn't know I was eligible for the Awas Yojana until I used this. The UI is incredibly simple, even on my old mobile.",
  },
  {
    id: 2,
    name: "Priya S.",
    role: "Student, MH",
    text: "Found a ₹50,000 scholarship scheme for my post-graduation in just 2 minutes. This site is a lifesaver for students.",
  },
  {
    id: 3,
    name: "Amit P.",
    role: "Small Business, GJ",
    text: "No confusing government jargon. Just clear steps on what documents I needed to apply for my MSME loan.",
  },
  {
    id: 4,
    name: "Neha R.",
    role: "Homemaker, MP",
    text: "Helped me register for Ladli Behna Yojana. The guide was 100% accurate and saved me a trip to the cyber cafe.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-slate-900 py-20 overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-600/20 blur-3xl rounded-full"></div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Loved by Citizens
          </h2>
          <p className="text-slate-400 text-lg">
            Real stories from people who found benefits using JanSevaHelp.
          </p>
        </div>

        <Carousel className="w-full max-w-5xl mx-auto">
          <CarouselContent className="-ml-2 md:-ml-4">
            {TESTIMONIALS.map((t) => (
              <CarouselItem
                key={t.id}
                className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3"
              >
                <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700/50 hover:bg-slate-800 transition-colors h-full rounded-3xl">
                  <CardContent className="p-8 flex flex-col h-full">
                    <Quote className="h-8 w-8 text-indigo-400 mb-4 opacity-50" />
                    <div className="flex text-yellow-400 mb-4 gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-slate-300 text-lg leading-relaxed mb-6 flex-grow">
                      "{t.text}"
                    </p>
                    <div className="mt-auto border-t border-slate-700/50 pt-4">
                      <p className="font-bold text-white text-lg">{t.name}</p>
                      <p className="text-sm text-indigo-400">{t.role}</p>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          {/* Custom positioned Carousel Controls */}
          <div className="flex justify-center gap-4 mt-8 hidden md:flex">
            <CarouselPrevious className="relative inset-0 translate-y-0 bg-slate-800 text-white border-slate-700 hover:bg-indigo-600 hover:text-white h-12 w-12" />
            <CarouselNext className="relative inset-0 translate-y-0 bg-slate-800 text-white border-slate-700 hover:bg-indigo-600 hover:text-white h-12 w-12" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
