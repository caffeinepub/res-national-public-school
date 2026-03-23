const events = [
  {
    emoji: "🏃",
    month: "MAR",
    day: "22",
    title: "Annual Sports Day",
    description:
      "A grand celebration of athleticism featuring track and field events, team sports, and prize distribution for outstanding student athletes.",
    color: "bg-blue-50 border-blue-200",
  },
  {
    emoji: "🇮🇳",
    month: "AUG",
    day: "15",
    title: "Independence Day",
    description:
      "A patriotic event with flag hoisting, cultural performances, speeches, and activities fostering national pride among students.",
    color: "bg-orange-50 border-orange-200",
  },
  {
    emoji: "🎭",
    month: "DEC",
    day: "15",
    title: "Annual Function",
    description:
      "The highlight of the academic year — showcasing student talents through drama, dance, music, and academic award ceremonies.",
    color: "bg-purple-50 border-purple-200",
  },
];

export default function EventsSection() {
  return (
    <section id="events" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 reveal">
          <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-2">
            Calendar
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy section-heading">
            Upcoming Events
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {events.map((e, i) => (
            <div
              key={e.title}
              className={`rounded-2xl border p-6 hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 reveal ${e.color}`}
              style={{ transitionDelay: `${i * 100}ms` }}
              data-ocid={`events.item.${i + 1}`}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-navy text-white text-center rounded-xl px-3 py-2 flex-shrink-0">
                  <div className="text-gold text-xs font-bold uppercase">
                    {e.month}
                  </div>
                  <div className="text-2xl font-black leading-none">
                    {e.day}
                  </div>
                </div>
                <div>
                  <div className="text-2xl mb-1">{e.emoji}</div>
                  <h3 className="font-bold text-navy text-lg leading-tight">
                    {e.title}
                  </h3>
                </div>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {e.description}
              </p>
              <button
                type="button"
                className="text-gold font-semibold text-sm hover:underline"
                data-ocid={`events.learn_more.${i + 1}`}
              >
                Learn More →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
