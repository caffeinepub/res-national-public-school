import { useEffect } from "react";
import AboutSection from "./components/AboutSection";
import AdmissionForm from "./components/AdmissionForm";
import DirectorMessage from "./components/DirectorMessage";
import EventsSection from "./components/EventsSection";
import FeaturesSection from "./components/FeaturesSection";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import Footer from "./components/Footer";
import GallerySection from "./components/GallerySection";
import HeroSlider from "./components/HeroSlider";
import Navbar from "./components/Navbar";
import NoticeBoard from "./components/NoticeBoard";
import NoticeTicker from "./components/NoticeTicker";
import StatsSection from "./components/StatsSection";
import Testimonials from "./components/Testimonials";
import WhyChooseUs from "./components/WhyChooseUs";

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        }
      },
      { threshold: 0.1 },
    );
    const elements = document.querySelectorAll(
      ".reveal, .reveal-left, .reveal-right",
    );
    for (const el of elements) {
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div className="font-poppins min-h-screen bg-white">
      <Navbar />
      <main>
        <HeroSlider />
        <NoticeTicker />
        <FeaturesSection />
        <AboutSection />
        <DirectorMessage />
        <WhyChooseUs />
        <StatsSection />
        <NoticeBoard />
        <GallerySection />
        <EventsSection />
        <AdmissionForm />
        <Testimonials />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
