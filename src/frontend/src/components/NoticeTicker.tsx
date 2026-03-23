export default function NoticeTicker() {
  const notices = [
    "📢 Admissions Open for 2026–27 – Enroll Now!",
    "🎉 Holiday: Holi – March 14, 2026",
    "📝 Exam Schedule Released – Check Notice Board",
    "🎭 Annual Function: December 15, 2026",
    "🏆 Sports Day: March 22, 2026",
    "📚 New Session Begins: April 1, 2026",
  ];
  const text = notices.join("   ✦   ");

  return (
    <div className="bg-navy py-3 overflow-hidden relative">
      <div className="flex items-center">
        <div className="flex-shrink-0 bg-gold text-navy font-bold text-xs sm:text-sm px-4 py-1.5 ml-4 rounded-full z-10 whitespace-nowrap">
          📢 NOTICE
        </div>
        <div className="flex-1 overflow-hidden ml-3">
          <div className="ticker-content text-white text-sm font-medium">
            {text}
          </div>
        </div>
      </div>
    </div>
  );
}
