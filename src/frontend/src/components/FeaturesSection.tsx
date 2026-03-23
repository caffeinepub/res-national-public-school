const features = [
  {
    icon: "🎓",
    title: "Scholarship Facility",
    description:
      "Merit-based scholarships to support bright and deserving students, ensuring no talent goes unrecognized.",
  },
  {
    icon: "👨‍🏫",
    title: "Skilled Lecturers",
    description:
      "Highly qualified and experienced teachers dedicated to bringing out the best in every student.",
  },
  {
    icon: "📚",
    title: "Library Facility",
    description:
      "A well-stocked library with books, reference materials, and resources for students from Nursery to Class 10.",
  },
  {
    icon: "💰",
    title: "Affordable Fees",
    description:
      "Quality English medium education made accessible to every family in Gaya at affordable fee structures.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-16 lg:py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 reveal">
          <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-2">
            What Makes Us Special
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy section-heading">
            Our Key Facilities
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 reveal"
              style={{ transitionDelay: `${i * 100}ms` }}
              data-ocid={`features.item.${i + 1}`}
            >
              <div className="w-14 h-14 bg-gold/10 rounded-xl flex items-center justify-center mb-4 text-2xl">
                {f.icon}
              </div>
              <h3 className="font-bold text-navy text-lg mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
