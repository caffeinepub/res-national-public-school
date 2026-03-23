import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

const slides = [
  {
    image: "/assets/generated/hero-school.dim_1920x1080.jpg",
    alt: "School Building",
  },
  {
    image: "/assets/generated/hero-classroom.dim_1920x1080.jpg",
    alt: "Modern Classroom",
  },
  {
    image: "/assets/generated/hero-sports.dim_1920x1080.jpg",
    alt: "Sports Day",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  return (
    <section
      id="home"
      className="relative h-screen min-h-[600px] max-h-[900px] overflow-hidden"
    >
      {slides.map((slide, i) => (
        <div
          key={slide.alt}
          className="hero-slide"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <img
            src={slide.image}
            alt={slide.alt}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/60 to-transparent" />

      <div className="absolute inset-0 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-xl lg:max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white text-sm font-semibold px-4 py-2 rounded-full mb-4">
              🎓 Admissions Open 2026–27
            </div>
            <div className="inline-flex items-center gap-2 bg-gold/20 border border-gold/40 text-gold text-sm font-semibold px-4 py-2 rounded-full mb-6 backdrop-blur-sm ml-0 block w-fit">
              <span>⭐</span>
              <span>GAYA JEE No.1 School</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-black text-white uppercase leading-tight tracking-tight mb-4">
              RES. NATIONAL PUBLIC SCHOOL
            </h1>
            <p className="text-gold text-lg sm:text-xl lg:text-2xl font-semibold mb-8">
              Start Your Child&#39;s Bright Future Today
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                type="button"
                onClick={() =>
                  document
                    .querySelector("#admission")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="inline-flex items-center justify-center bg-gold hover:bg-gold-light text-navy font-bold text-sm lg:text-base px-6 py-3.5 rounded-full transition-all duration-200 shadow-gold hover:shadow-lg hover:-translate-y-0.5"
                data-ocid="hero.admission.button"
              >
                🎓 Apply for Admission
              </button>
              <a
                href="https://wa.me/919876543210?text=Hello%2C%20I%20want%20to%20know%20about%20admissions%20at%20RES.%20National%20Public%20School"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center border-2 border-white text-white hover:bg-white hover:text-navy font-bold text-sm lg:text-base px-6 py-3.5 rounded-full transition-all duration-200"
                data-ocid="hero.whatsapp.button"
              >
                💬 Contact Now
              </a>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full backdrop-blur-sm transition-all"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        type="button"
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full backdrop-blur-sm transition-all"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((slide, i) => (
          <button
            type="button"
            key={slide.alt}
            onClick={() => setCurrent(i)}
            className={`rounded-full transition-all duration-300 ${i === current ? "w-8 h-3 bg-gold" : "w-3 h-3 bg-white/50"}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
