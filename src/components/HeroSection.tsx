import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Clock, MapPin, Compass, ChevronLeft, ChevronRight } from "lucide-react";
import { BRAND_NAME, BRAND_TAGLINE, PHYSICAL_ADDRESS } from "../data";

interface HeroSectionProps {
  onExploreMenu: () => void;
  onBookTable: () => void;
}

interface Slide {
  image: string;
  tagline: string;
  titleNormal: string;
  titleAccent: string;
  subtitle: string;
}

const CAROUSEL_SLIDES: Slide[] = [
  {
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=1920",
    tagline: BRAND_TAGLINE,
    titleNormal: "Discover Authentic",
    titleAccent: "Thakali Gastronomy",
    subtitle: "Savor the culinary soul of the Thak Khola trade route. Slow-cooked lentils, molten hand-churned ghee, and heritage buckwheat Dhido, served with unmatched Nepalese warmth in Gairidhara, Kathmandu."
  },
  {
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=1920",
    tagline: "ORGANIC & HERITAGE INGREDIENTS",
    titleNormal: "Sourced Directly From",
    titleAccent: "Mustang's Heights",
    subtitle: "Pure, high-altitude crops nurtured in the shadows of the Himalayas. Tempered with wild aromatic Jimbu, citrusy Timur pepper, and freshly milled buckwheat."
  },
  {
    image: "https://images.unsplash.com/photo-1585938338392-50a59970d2ee?auto=format&fit=crop&q=80&w=1920",
    tagline: "TRADITIONAL INN HOSPITALITY",
    titleNormal: "Reserve Your Hearth &",
    titleAccent: "Traditional Seating",
    subtitle: "Choose between traditional comfortable floor cushions over fine low wooden tables or beautiful carved family dining benches. An oasis of calm waiting for you."
  }
];

export default function HeroSection({ onExploreMenu, onBookTable }: HeroSectionProps) {
  const [openStatus, setOpenStatus] = useState({ state: "Closed", color: "bg-red-500", text: "Opens at 11:00 AM" });
  const [currentTime, setCurrentTime] = useState("");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Current time update
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      setCurrentTime(timeStr);

      // Simple status calculation for Gairidhara Local Thakali (11:00 AM - 10:00 PM)
      if (hours >= 11 && hours < 22) {
        setOpenStatus({
          state: "Open Now",
          color: "bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.5)]",
          text: "Fresh Thali Serving Until 10:00 PM",
        });
      } else if (hours === 10 && minutes >= 30) {
        setOpenStatus({
          state: "Opening Soon",
          color: "bg-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.5)]",
          text: "Kitchen warming up. Opens at 11:00 AM",
        });
      } else {
        setOpenStatus({
          state: "Closed",
          color: "bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.5)]",
          text: "Doors open tomorrow at 11:00 AM",
        });
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 10000); // update every 10s
    return () => clearInterval(interval);
  }, []);

  // Set up the carousel rotation timer
  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      handleNextSlide();
    }, 6500);
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentSlide]);

  const handleNextSlide = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
  };

  const handlePrevSlide = () => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length);
  };

  const goToSlide = (idx: number) => {
    setDirection(idx > currentSlide ? 1 : -1);
    setCurrentSlide(idx);
  };

  // Variants for custom transition experience
  const slideVariants = {
    enter: (dir: number) => ({
      opacity: 0,
      scale: 1.03,
    }),
    center: {
      zIndex: 1,
      opacity: 1,
      scale: 1,
      transition: {
        opacity: { duration: 0.8, ease: "easeInOut" },
        scale: { duration: 1.2, ease: "easeOut" }
      }
    },
    exit: (dir: number) => ({
      zIndex: 0,
      opacity: 0,
      transition: {
        opacity: { duration: 0.8, ease: "easeInOut" }
      }
    })
  };

  const currentSlideData = CAROUSEL_SLIDES[currentSlide];

  return (
    <section className="relative h-screen w-full overflow-hidden bg-brand-wood-dark flex items-center justify-center">
      {/* Absolute Slide Images Carousel with AnimatePresence */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={currentSlideData.image}
              alt={currentSlideData.titleAccent}
              className="h-full w-full object-cover opacity-40 filter brightness-[0.75]"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>
        
        {/* Soft Vignettes */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-wood-dark/70 to-transparent z-[2]" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-charcoal/90 via-transparent to-brand-charcoal/25 z-[2]" />
      </div>

      {/* Decorative Traditional Border Detail */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-brass via-brand-terracotta to-brand-brass opacity-80 z-[3]" />

      {/* Tactile Next / Prev Chevron Controls */}
      <button
        onClick={handlePrevSlide}
        className="absolute left-4 sm:left-6 rounded-full w-11 h-11 bg-brand-charcoal/30 hover:bg-brand-brass hover:text-brand-wood-dark text-brand-ivory/80 border border-brand-sage/20 flex items-center justify-center cursor-pointer transition-all duration-300 transform -translate-y-1/2 top-1/2 z-20 group"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-0.5" />
      </button>

      <button
        onClick={handleNextSlide}
        className="absolute right-4 sm:right-6 rounded-full w-11 h-11 bg-brand-charcoal/30 hover:bg-brand-brass hover:text-brand-wood-dark text-brand-ivory/80 border border-brand-sage/20 flex items-center justify-center cursor-pointer transition-all duration-300 transform -translate-y-1/2 top-1/2 z-20 group"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5" />
      </button>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full flex flex-col justify-center h-full pt-20">
        
        {/* Dynamic Status / Coordinates bar (Static/Sticky across slides for consistency) */}
        <div
          className="flex flex-wrap items-center gap-4 text-xs font-mono text-brand-cream/80 mb-6 bg-brand-wood-dark/60 backdrop-blur-md py-2 px-4 rounded-full w-fit border border-brand-wood-light/50"
        >
          <div className="flex items-center gap-2">
            <span className={`inline-block w-2.5 h-2.5 rounded-full ${openStatus.color} animate-pulse`} />
            <span className="font-semibold text-brand-ivory">{openStatus.state}</span>
          </div>
          <span className="text-brand-sage/40">|</span>
          <span className="text-brand-sage">{openStatus.text}</span>
          <span className="hidden md:inline text-brand-sage/40">|</span>
          <div className="hidden md:flex items-center gap-1.5 text-brand-brass">
            <Compass className="w-3.5 h-3.5" />
            <span>27.7175° N, 85.3289° E</span>
          </div>
        </div>

        {/* Dynamic Carousel Slides Text Content */}
        <div className="min-h-[340px] sm:min-h-[300px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="space-y-4"
            >
              {/* Brand Accent */}
              <div className="flex items-center gap-3">
                <div className="h-[1px] w-8 bg-brand-brass" />
                <p className="text-xs uppercase font-mono tracking-[0.25em] text-brand-brass font-bold">
                  {currentSlideData.tagline}
                </p>
              </div>

              {/* Slide Custom Title */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-brand-ivory tracking-tight leading-none">
                {currentSlideData.titleNormal} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-brass via-brand-brass-hover to-brand-terracotta leading-normal py-1 inline-block">
                  {currentSlideData.titleAccent}
                </span>
              </h1>

              {/* Slide Custom Subtitle */}
              <p className="text-sm sm:text-base text-brand-sage max-w-xl leading-relaxed font-sans mt-2">
                {currentSlideData.subtitle}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Common Dynamic CTAs */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 mt-6 mb-12 sm:mb-16 z-10">
          <button
            onClick={onExploreMenu}
            className="group relative inline-flex items-center justify-center gap-2 bg-brand-brass hover:bg-brand-brass-hover text-brand-wood-dark font-sans font-semibold text-xs uppercase tracking-wider px-8 py-4 rounded-md transition-all duration-300 shadow-[0_4px_16px_rgba(197,160,47,0.25)] hover:shadow-[0_6px_24px_rgba(197,160,47,0.35)] cursor-pointer"
          >
            <span>Explore the Heritage Menu</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <button
            onClick={onBookTable}
            className="inline-flex items-center justify-center gap-2 border border-brand-sage/40 hover:border-brand-brass bg-brand-wood-dark/40 hover:bg-brand-wood-light/30 backdrop-blur-sm text-brand-ivory font-sans font-semibold text-xs uppercase tracking-wider px-8 py-4 rounded-md transition-all duration-300 cursor-pointer"
          >
            <span>Reserve Table Seating</span>
          </button>
        </div>

        {/* Dynamic Dot Indicators Overlay */}
        <div className="flex items-center gap-3.5 mb-6">
          {CAROUSEL_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              className="group relative h-4 w-12 flex items-center justify-center py-2 cursor-pointer focus:outline-none"
              aria-label={`Go to slide ${idx + 1}`}
            >
              {/* Dot visual wrapper */}
              <div 
                className={`h-1.5 transition-all duration-300 rounded-full ${
                  currentSlide === idx ? "bg-brand-brass w-10" : "bg-brand-sage/30 hover:bg-brand-sage/60 w-5"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Quick Contact & Footer Indicator (Static) */}
        <div className="mt-auto pb-10 flex flex-col md:flex-row gap-6 md:gap-12 md:items-center text-xs text-brand-sage/85 border-t border-brand-sage/10 pt-4 z-10">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-brand-brass shrink-0" />
            <span>{PHYSICAL_ADDRESS}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-brand-brass shrink-0" />
            <span>Serving Daily: 11:00 AM - 10:00 PM</span>
          </div>
          <div className="ml-auto font-mono text-brand-sage/50 text-[10px]">
            L.T. EST. 2020 • LOCAL SOURCE GUARANTEE
          </div>
        </div>

      </div>
    </section>
  );
}
