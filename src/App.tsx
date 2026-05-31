import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone, Utensils, CalendarDays, ChevronUp, MapPin } from "lucide-react";

// Components
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SignatureDishes from "./components/SignatureDishes";
import MenuShowcase from "./components/MenuShowcase";
import WhyChooseUs from "./components/WhyChooseUs";
import CustomerReviews from "./components/CustomerReviews";
import PhotoGallery from "./components/PhotoGallery";
import LocationSection from "./components/LocationSection";
import ReservationSection from "./components/ReservationSection";
import Footer from "./components/Footer";

// Branded variables
import { BRAND_NAME, PHONE_NUMBER } from "./data";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor general layout scroll states
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      if (window.scrollY > 600) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Soft trigger for jumping into specific layout sections
  const navigateToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (sectionId === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      const offset = 80; // height of our fixed navigation header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-brand-ivory text-brand-charcoal selection:bg-brand-brass selection:text-brand-wood-dark">
      
      {/* Sticky Header Navigation bar */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-brand-wood-dark/95 backdrop-blur-md shadow-md py-4 border-b border-brand-wood-light/30"
            : "bg-gradient-to-b from-brand-charcoal/80 to-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
          
          {/* Logo Brand Title */}
          <div 
            onClick={() => navigateToSection("top")}
            className="flex items-center gap-2.5 cursor-pointer select-none group"
          >
            <div className="w-8 h-8 rounded-full bg-brand-brass flex items-center justify-center font-serif text-brand-wood-dark font-bold text-sm transition-transform duration-300 group-hover:rotate-12">
              LT
            </div>
            <div>
              <span className="block font-serif font-bold text-base text-brand-ivory leading-none group-hover:text-brand-brass transition-colors">
                {BRAND_NAME}
              </span>
              <span className="text-[9px] uppercase font-mono tracking-widest text-brand-sage/60 font-semibold group-hover:text-brand-ivory transition-colors">
                Katmandu Gairidhara
              </span>
            </div>
          </div>

          {/* Desktop Links (Center-right aligned) */}
          <nav className="hidden md:flex items-center gap-7 text-xs font-sans font-semibold uppercase tracking-wider text-brand-sage">
            <button
              onClick={() => navigateToSection("about")}
              className="hover:text-brand-brass transition-colors duration-200 cursor-pointer"
            >
              The Story
            </button>
            <button
              onClick={() => navigateToSection("menu")}
              className="hover:text-brand-brass transition-colors duration-200 cursor-pointer"
            >
              Menu
            </button>
            <button
              onClick={() => navigateToSection("gallery")}
              className="hover:text-brand-brass transition-colors duration-200 cursor-pointer"
            >
              Gallery
            </button>
            <button
              onClick={() => navigateToSection("location")}
              className="hover:text-brand-brass transition-colors duration-200 cursor-pointer"
            >
              Location
            </button>
          </nav>

          {/* Call line & Booking Action buttons (Desktop) */}
          <div className="hidden lg:flex items-center gap-6 text-xs text-brand-ivory">
            <a 
              href={`tel:${PHONE_NUMBER}`}
              className="flex items-center gap-2 font-mono hover:text-brand-brass transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-brand-brass" />
              <span>{PHONE_NUMBER}</span>
            </a>

            <button
              onClick={() => navigateToSection("reservation")}
              className="group relative bg-brand-brass hover:bg-brand-brass-hover text-brand-wood-dark font-sans font-bold uppercase tracking-wider px-5 py-2.5 rounded-sm transition-all duration-300 shadow-[0_2px_10px_rgba(197,160,47,0.15)] cursor-pointer-not-allowed cursor-pointer flex items-center gap-2"
            >
              <CalendarDays className="w-3.5 h-3.5" />
              <span>Reserve Table</span>
            </button>
          </div>

          {/* Mobile responsive toggle */}
          <div className="flex md:hidden items-center gap-4">
            <button
              onClick={() => navigateToSection("reservation")}
              className="p-2 bg-brand-brass text-brand-wood-dark rounded-full cursor-pointer hover:bg-brand-brass-hover transition-colors"
              title="Quick reserve widget"
            >
              <CalendarDays className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-brand-sage hover:text-brand-ivory duration-300 cursor-pointer"
              title="Menu Drawer toggler"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer menu backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-brand-wood-dark z-30 pt-24 px-6 flex flex-col justify-start gap-8 border-b border-brand-wood-light/65"
          >
            {/* Quick Links layout inside drawer */}
            <nav className="flex flex-col gap-6 text-xl font-serif text-brand-ivory text-left pt-6">
              <button
                onClick={() => navigateToSection("about")}
                className="hover:text-brand-brass flex items-center gap-3 py-2 cursor-pointer border-b border-brand-wood-light/35"
              >
                <span>01. The Mustang Heritage</span>
              </button>
              <button
                onClick={() => navigateToSection("menu")}
                className="hover:text-brand-brass flex items-center gap-3 py-2 cursor-pointer border-b border-brand-wood-light/35"
              >
                <span>02. Gastronomical Menu</span>
              </button>
              <button
                onClick={() => navigateToSection("gallery")}
                className="hover:text-brand-brass flex items-center gap-3 py-2 cursor-pointer border-b border-brand-wood-light/35"
              >
                <span>03. Sensory Gallery</span>
              </button>
              <button
                onClick={() => navigateToSection("location")}
                className="hover:text-brand-brass flex items-center gap-3 py-2 cursor-pointer border-b border-brand-wood-light/35"
              >
                <span>04. Gairidhara Address</span>
              </button>
              <button
                onClick={() => navigateToSection("reservation")}
                className="hover:text-brand-brass flex items-center gap-3 py-2 cursor-pointer border-b border-brand-wood-light/35"
              >
                <span>05. Secure Seating Form</span>
              </button>
            </nav>

            {/* Quick contacts for mobile */}
            <div className="mt-auto pb-12 space-y-4 text-xs font-mono text-brand-sage/60">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-brand-brass" />
                <span>Gairidhara Road, Ward No. 2, Kathmandu</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-brass" />
                <span>Direct Line: {PHONE_NUMBER}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Sections flow */}
      <main className="flex-grow">
        {/* Section 1: Hero Container */}
        <HeroSection
          onExploreMenu={() => navigateToSection("menu")}
          onBookTable={() => navigateToSection("reservation")}
        />

        {/* Section 2: About Story */}
        <AboutSection />

        {/* Section 3: Signature Dishes */}
        <SignatureDishes onExploreMenu={() => navigateToSection("menu")} />

        {/* Section 4: Categorized Menu Showcase */}
        <MenuShowcase />

        {/* Section 7: Why Choose Us (Review Accolades) */}
        <WhyChooseUs />

        {/* Section 5: Customer Reviews */}
        <CustomerReviews />

        {/* Section 6: Photo Gallery Lightbox */}
        <PhotoGallery />

        {/* Section 8: Location & directions Map */}
        <LocationSection />

        {/* Section 9: Seating reservation widget */}
        <ReservationSection />
      </main>

      {/* Section 10: Structural Footer */}
      <Footer onNavigate={navigateToSection} />

      {/* Floating Scroll back to top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => navigateToSection("top")}
            className="fixed bottom-6 right-6 p-3 bg-brand-wood-dark hover:bg-brand-brass text-brand-brass hover:text-brand-wood-dark rounded-full shadow-lg border border-brand-brass/25 hover:border-brand-wood-dark duration-300 z-40 cursor-pointer"
            title="Return to hearth top"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
