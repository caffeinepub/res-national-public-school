import { ArrowRight, Bell } from "lucide-react";

const notices = [
  {
    date: "Apr 1, 2026",
    title: "Admissions Open 2026–27",
    desc: "Enroll now for all classes from Nursery to Class 10. Limited seats available.",
    badge: "New",
  },
  {
    date: "Mar 14, 2026",
    title: "Holiday Notice – Holi",
    desc: "School will remain closed on March 14, 2026 on account of Holi festival.",
    badge: "Holiday",
  },
  {
    date: "Mar 10, 2026",
    title: "Exam Schedule Released",
    desc: "Annual examination schedule for Classes 1–10 has been released. Check with class teacher.",
    badge: "Exam",
  },
];

export default function NoticeBoard() {
  return (
    <section id="notices" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 reveal">
          <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-2">
            Updates
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy section-heading">
            Notice Board
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-4 reveal-left">
            {notices.map((n, i) => (
              <div
                key={n.title}
                className="bg-secondary rounded-2xl p-5 hover:shadow-card transition-all duration-300 group"
                data-ocid={`noticeboard.item.${i + 1}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Bell className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-navy text-sm">
                          {n.title}
                        </span>
                        <span className="bg-gold/20 text-gold text-xs font-semibold px-2 py-0.5 rounded-full">
                          {n.badge}
                        </span>
                      </div>
                      <p className="text-muted-foreground text-xs leading-relaxed">
                        {n.desc}
                      </p>
                      <p className="text-gold text-xs font-medium mt-1">
                        {n.date}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gold flex-shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
          <div className="reveal-right">
            <img
              src="/assets/generated/hero-school.dim_1920x1080.jpg"
              alt="School Building"
              className="w-full h-72 lg:h-80 object-cover rounded-2xl shadow-card-hover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
