import { GraduationCap, Mail, MapPin, Phone } from "lucide-react";

const quickLinks = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Academics", id: "features" },
  { label: "Admissions", id: "admission" },
  { label: "Gallery", id: "gallery" },
  { label: "Contact", id: "footer" },
];
const studentCorner = ["Exam Schedule", "Holiday List", "Syllabus", "Results"];

export default function Footer() {
  const scrollTo = (id: string) => {
    document.querySelector(`#${id}`)?.scrollIntoView({ behavior: "smooth" });
  };

  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer id="footer" className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Col 1 */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-navy" />
              </div>
              <div className="font-bold text-sm leading-tight">
                RES. NATIONAL
                <br />
                PUBLIC SCHOOL
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              English Medium school from Nursery to Class 10, dedicated to
              shaping bright futures with quality education in Sarbahda, Gaya,
              Bihar.
            </p>
            <div className="mt-4 flex gap-3">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white/10 hover:bg-gold hover:text-navy rounded-full flex items-center justify-center text-xs transition-colors"
              >
                💬
              </a>
              <a
                href="tel:+919876543210"
                className="w-8 h-8 bg-white/10 hover:bg-gold hover:text-navy rounded-full flex items-center justify-center text-xs transition-colors"
              >
                📞
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="font-bold text-gold mb-4 text-sm uppercase tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="text-white/60 hover:text-gold text-sm transition-colors flex items-center gap-2"
                    data-ocid={`footer.${link.label.toLowerCase()}.link`}
                  >
                    <span className="text-gold text-xs">›</span>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Student Corner */}
          <div>
            <h4 className="font-bold text-gold mb-4 text-sm uppercase tracking-wide">
              Student Corner
            </h4>
            <ul className="space-y-2">
              {studentCorner.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => {}}
                    className="text-white/60 hover:text-gold text-sm transition-colors flex items-center gap-2"
                    data-ocid={`footer.${item.toLowerCase().replace(/\s+/g, "_")}.link`}
                  >
                    <span className="text-gold text-xs">›</span>
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact + Map */}
          <div>
            <h4 className="font-bold text-gold mb-4 text-sm uppercase tracking-wide">
              Contact Us
            </h4>
            <div className="space-y-3 mb-4">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <span className="text-white/60 text-sm">
                  Sarbahda, Gaya, Bihar – 823001
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <a
                  href="tel:+919876543210"
                  className="text-white/60 hover:text-gold text-sm transition-colors"
                >
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <a
                  href="mailto:resnps@gmail.com"
                  className="text-white/60 hover:text-gold text-sm transition-colors"
                >
                  resnps@gmail.com
                </a>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden">
              <iframe
                src="https://maps.google.com/maps?q=Sarbahda,+Gaya,+Bihar&output=embed"
                width="100%"
                height="120"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="School Location Map"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-white/40 text-xs text-center sm:text-left">
            © {year} RES. National Public School. All Rights Reserved.
          </p>
          <p className="text-white/40 text-xs">
            Built with ❤️ using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
