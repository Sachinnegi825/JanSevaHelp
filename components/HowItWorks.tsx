import { FileText, Sparkles, CheckCircle2 } from "lucide-react";

const steps = [
  {
    id: 1,
    title: "Answer 6 Questions",
    description:
      "Provide basic, non-sensitive details like state, age, and occupation in our secure form.",
    icon: <FileText className="h-7 w-7 text-indigo-600" />,
    color: "bg-indigo-100",
  },
  {
    id: 2,
    title: "AI Rule Matching",
    description:
      "Our engine instantly scans 1000+ state and central government rules to find your matches.",
    icon: <Sparkles className="h-7 w-7 text-violet-600" />,
    color: "bg-violet-100",
  },
  {
    id: 3,
    title: "Claim Your Benefits",
    description:
      "Get personalized application links, official portals, and exact document checklists.",
    icon: <CheckCircle2 className="h-7 w-7 text-emerald-600" />,
    color: "bg-emerald-100",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            How It Works
          </h2>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto">
            From confusing government portals to a clear list of benefits in
            just 3 simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Desktop connecting line */}
          <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-indigo-100 via-violet-100 to-emerald-100 z-0"></div>

          {steps.map((step) => (
            <div
              key={step.id}
              className="relative z-10 flex flex-col items-center text-center p-8 bg-white rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
            >
              <div
                className={`w-20 h-20 ${step.color} rounded-2xl flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform duration-300 transform rotate-3 group-hover:rotate-0`}
              >
                {step.icon}
              </div>
              <div className="absolute top-6 right-6 text-6xl font-black text-slate-50 opacity-50 select-none z-0">
                {step.id}
              </div>
              <h3 className="text-2xl font-bold mb-3 text-slate-900 relative z-10">
                {step.title}
              </h3>
              <p className="text-slate-500 leading-relaxed text-lg relative z-10">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
