const reasons = [
  {
    icon: "🎯",
    title: "Modern Teaching Methods",
    description:
      "Activity-based and conceptual learning with digital tools for deeper understanding and better retention.",
  },
  {
    icon: "👤",
    title: "Individual Attention",
    description:
      "Small class sizes ensure every student gets personalized guidance and support from teachers.",
  },
  {
    icon: "⚖️",
    title: "Discipline Focus",
    description:
      "Strong values, code of conduct, and character-building programs that shape responsible individuals.",
  },
  {
    icon: "📊",
    title: "Strong Academic Results",
    description:
      "Consistent board exam performance with students excelling in competitive exams across Bihar.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 lg:py-24 bg-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 reveal">
          <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-2">
            Our Advantages
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white section-heading">
            Why Choose RES. NPS?
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 reveal"
              style={{ transitionDelay: `${i * 100}ms` }}
              data-ocid={`whychoose.item.${i + 1}`}
            >
              <div className="w-14 h-14 bg-gold/20 rounded-xl flex items-center justify-center mb-4 text-2xl">
                {r.icon}
              </div>
              <h3 className="font-bold text-white text-lg mb-2">{r.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                {r.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
