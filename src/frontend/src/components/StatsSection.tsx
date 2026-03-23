import { useEffect, useRef, useState } from "react";

const stats = [
  { icon: "📖", value: 15, suffix: "+", label: "Classes" },
  { icon: "👨‍🎓", value: 650, suffix: "+", label: "Students" },
  { icon: "👩‍🏫", value: 30, suffix: "+", label: "Teachers" },
  { icon: "🏅", value: 8, suffix: "+", label: "Achievements" },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const step = (target / 1500) * 16;
          const interval = setInterval(() => {
            start += step;
            if (start >= target) {
              setCount(target);
              clearInterval(interval);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="text-4xl lg:text-5xl font-black text-gold">
      {count}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <section className="py-16 lg:py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="bg-white rounded-2xl p-6 lg:p-8 text-center shadow-card hover:shadow-card-hover transition-all duration-300 reveal"
              style={{ transitionDelay: `${i * 100}ms` }}
              data-ocid={`stats.item.${i + 1}`}
            >
              <div className="text-3xl mb-3">{s.icon}</div>
              <CountUp target={s.value} suffix={s.suffix} />
              <div className="text-navy font-semibold text-sm mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
