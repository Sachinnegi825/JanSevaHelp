export default function FeaturesGrid() {
  return (
    <section className="py-12 container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4">
      {[
        { label: "Active Schemes", val: "250+" },
        { label: "Monthly Users", val: "50k+" },
        { label: "States Covered", val: "36" },
        { label: "Verified Links", val: "100%" },
      ].map((item, i) => (
        <div
          key={i}
          className="p-6 rounded-2xl bg-indigo-900 text-white text-center"
        >
          <div className="text-3xl font-black mb-1">{item.val}</div>
          <div className="text-xs uppercase tracking-widest opacity-70">
            {item.label}
          </div>
        </div>
      ))}
    </section>
  );
}
