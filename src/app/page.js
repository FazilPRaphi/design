import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import FeaturesSection from "./components/FeaturesSection";
import AboutSection from "./components/AboutSection";
import StatsSection from "./components/StatsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import FAQSection from "./components/FAQSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="flex flex-col">
      <Navbar />
      <HeroSection />

      {/* Divider */}
      <div className="section-divider mx-6" />

      <FeaturesSection />

      <div className="section-divider mx-6" />

      <AboutSection />

      <div className="section-divider mx-6" />

      <StatsSection />

      <div className="section-divider mx-6" />

      <TestimonialsSection />

      <div className="section-divider mx-6" />

      <FAQSection />

      <Footer />
    </main>
  );
}
