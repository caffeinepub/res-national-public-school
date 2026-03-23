const testimonials = [
  {
    quote:
      "My child has truly blossomed here. The teachers are so dedicated and the environment is incredibly positive. Best decision we made!",
    name: "Ramesh Kumar",
    role: "Parent of Class 5 Student",
    initials: "RK",
    color: "bg-blue-100 text-blue-700",
  },
  {
    quote:
      "Best school in Gaya without a doubt! The academic results speak for themselves and the extracurricular activities are excellent.",
    name: "Priya Sharma",
    role: "Parent of Class 8 Student",
    initials: "PS",
    color: "bg-purple-100 text-purple-700",
  },
  {
    quote:
      "The teachers are very caring and patient. They make learning fun and help us understand everything clearly. I love my school!",
    name: "Amit Singh",
    role: "Class 9 Student",
    initials: "AS",
    color: "bg-green-100 text-green-700",
  },
  {
    quote:
      "Great infrastructure, qualified faculty, and a safe environment. My child is thriving both academically and in sports. Highly recommend!",
    name: "Sunita Devi",
    role: "Parent of Class 3 Student",
    initials: "SD",
    color: "bg-orange-100 text-orange-700",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 reveal">
          <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-2">
            What People Say
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy section-heading">
            Parent &amp; Student Reviews
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 reveal"
              style={{ transitionDelay: `${i * 100}ms` }}
              data-ocid={`testimonials.item.${i + 1}`}
            >
              <div className="flex gap-0.5 mb-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className="text-gold text-base">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4 italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${t.color}`}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="font-bold text-navy text-sm">{t.name}</div>
                  <div className="text-muted-foreground text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
