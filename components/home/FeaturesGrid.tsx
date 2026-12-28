export default function FeaturesGrid() {
  const stats = [
    { val: "50+", label: "Schemes & Services", color: "from-indigo-500 to-indigo-600", bg: "bg-indigo-50", text: "text-indigo-700" },
    { val: "12", label: "Key Categories", color: "from-violet-500 to-violet-600", bg: "bg-violet-50", text: "text-violet-700" },
    { val: "36", label: "States Covered", color: "from-emerald-500 to-emerald-600", bg: "bg-emerald-50", text: "text-emerald-700" },
    { val: "100%", label: "Verified Links", color: "from-amber-500 to-orange-500", bg: "bg-amber-50", text: "text-amber-700" },
  ];

  return (
    <section className="py-14 bg-white border-b border-slate-100">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((item, i) => (
            <div
              key={i}
              className={`${item.bg} rounded-3xl p-6 md:p-8 text-center group hover:scale-105 transition-all duration-300`}
            >
              <div className={`text-3xl md:text-4xl font-black ${item.text} mb-2`}>
                {item.val}
              </div>
              <div className={`text-xs font-bold uppercase tracking-widest ${item.text} opacity-70`}>
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
