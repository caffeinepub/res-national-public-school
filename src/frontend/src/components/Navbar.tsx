import { GraduationCap, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Student Corner", href: "#student-corner" },
  { label: "Admissions", href: "#admission" },
  { label: "Downloads", href: "#downloads" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#footer" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-navy transition-shadow duration-300 ${isScrolled ? "nav-scrolled" : ""}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button
            type="button"
            className="flex items-center gap-3 cursor-pointer bg-transparent border-0 p-0"
            onClick={() => scrollTo("#home")}
            onKeyDown={(e) => e.key === "Enter" && scrollTo("#home")}
          >
            <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-gold flex items-center justify-center shadow-gold flex-shrink-0">
              <GraduationCap className="w-6 h-6 text-navy" />
            </div>
            <div className="text-left">
              <div className="text-white font-bold text-sm lg:text-base leading-tight">
                RES. NATIONAL PUBLIC SCHOOL
              </div>
              <div className="text-gold text-xs hidden sm:block">
                Sarbahda, Gaya, Bihar
              </div>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-5">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="text-white/80 hover:text-gold text-sm font-medium transition-colors duration-200"
                data-ocid={`nav.${link.label.toLowerCase().replace(/\s+/g, "_")}.link`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo("#admission")}
              className="bg-gold hover:bg-gold-light text-navy font-bold text-sm px-5 py-2.5 rounded-full transition-all duration-200 shadow-gold hover:shadow-lg"
              data-ocid="nav.admission.button"
            >
              Admission Open
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-white p-2"
            data-ocid="nav.menu.toggle"
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden bg-navy-light border-t border-white/10 py-4 space-y-1">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="block w-full text-left text-white/80 hover:text-gold px-4 py-3 text-sm font-medium transition-colors"
              >
                {link.label}
              </button>
            ))}
            <div className="px-4 pt-2">
              <button
                type="button"
                onClick={() => scrollTo("#admission")}
                className="w-full bg-gold text-navy font-bold text-sm py-3 rounded-full"
                data-ocid="nav.admission_mobile.button"
              >
                Admission Open 2026–27
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
