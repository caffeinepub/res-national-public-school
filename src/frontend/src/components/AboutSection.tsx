import { CheckCircle2 } from "lucide-react";

const points = [
  {
    title: "Qualified Faculty",
    desc: "Trained and experienced teachers for all subjects",
  },
  {
    title: "Affordable Fees",
    desc: "Quality education accessible to every family",
  },
  {
    title: "Safe Environment",
    desc: "Secure campus with CCTV and trained staff",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="reveal-left">
            <div className="relative">
              <img
                src="/assets/generated/about-school.dim_800x600.jpg"
                alt="School Activities"
                className="w-full rounded-2xl shadow-card-hover object-cover h-80 lg:h-96"
              />
              <div className="absolute -bottom-4 -right-4 bg-gold text-navy font-bold text-center py-4 px-6 rounded-xl shadow-gold">
                <div className="text-3xl font-black">5+</div>
                <div className="text-xs uppercase tracking-wide">
                  Years of Excellence
                </div>
              </div>
            </div>
          </div>

          <div className="reveal-right">
            <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-2">
              About Us
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold text-navy leading-tight mb-4">
              We Provide Quality Education for a Better Future
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              RES. National Public School, situated in Sarbahda, Gaya, Bihar, is
              committed to delivering holistic English-medium education from
              Nursery to Class 10. We focus on discipline, character building,
              and academic excellence — nurturing every child to become a
              confident and responsible citizen of tomorrow.
            </p>
            <div className="space-y-4 mb-8">
              {points.map((p) => (
                <div key={p.title} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-navy">{p.title}</span>
                    <span className="text-muted-foreground text-sm">
                      {" "}
                      — {p.desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                document
                  .querySelector("#features")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="inline-flex items-center gap-2 bg-navy text-white font-semibold px-6 py-3 rounded-full hover:bg-navy-light transition-all duration-200 shadow-card hover:shadow-lg"
              data-ocid="about.learn_more.button"
            >
              Learn More →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
