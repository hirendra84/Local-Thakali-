import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowRight, Clock, MapPin, Compass } from "lucide-react";
import { BRAND_NAME, BRAND_TAGLINE, PHYSICAL_ADDRESS } from "../data";

interface HeroSectionProps {
  onExploreMenu: () => void;
  onBookTable: () => void;
}

export default function HeroSection({ onExploreMenu, onBookTable }: HeroSectionProps) {
  const [openStatus, setOpenStatus] = useState({ state: "Closed", color: "bg-red-500", text: "Opens at 11:00 AM" });
  const [currentTime, setCurrentTime] = useState("");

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

  return (
    <section className="relative h-screen w-full overflow-hidden bg-brand-wood-dark flex items-center justify-center">
      {/* Background Image with Dark Vignette */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=1920"
          alt="Premium Thakali dining array background"
          className="h-full w-full object-cover opacity-35 scale-105 filter blur-[1px] brightness-[0.8]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-wood-dark/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-charcoal/90 via-transparent to-brand-charcoal/25" />
      </div>

      {/* Decorative Traditional Border Detail */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-brass via-brand-terracotta to-brand-brass opacity-80" />

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full flex flex-col justify-center h-full pt-20">
        
        {/* Dynamic Status / Coordinates bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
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
        </motion.div>

        {/* Brand Accents */}
        <div className="flex items-center gap-3 mb-4">
          <div className="h-[1px] w-8 bg-brand-brass" />
          <motion.p 
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            animate={{ opacity: 1, letterSpacing: "0.25em" }}
            transition={{ duration: 1 }}
            className="text-xs uppercase font-mono tracking-widest text-brand-brass font-bold"
          >
            {BRAND_TAGLINE}
          </motion.p>
        </div>

        {/* Title */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-serif text-brand-ivory tracking-tight leading-none mb-6 max-w-3xl"
        >
          Discover Authentic <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-brass via-brand-brass-hover to-brand-terracotta">
            Thakali Gastronomy
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-base sm:text-lg text-brand-sage max-w-xl mb-10 leading-relaxed font-sans"
        >
          Savor the culinary soul of the Thak Khola trade route. Slow-cooked lentils, molten hand-churned ghee, and heritage buckwheat Dhido, served with unmatched Nepalese warmth in Gairidhara, Kathmandu.
        </motion.p>

        {/* Dynamic CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 mb-12 sm:mb-16"
        >
          <button
            onClick={onExploreMenu}
            className="group relative inline-flex items-center justify-center gap-2 bg-brand-brass hover:bg-brand-brass-hover text-brand-wood-dark font-sans font-medium text-sm px-8 py-4 rounded-md transition-all duration-300 shadow-[0_4px_16px_rgba(197,160,47,0.25)] hover:shadow-[0_6px_24px_rgba(197,160,47,0.35)] cursor-pointer"
          >
            <span>Explore the Heritage Menu</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <button
            onClick={onBookTable}
            className="inline-flex items-center justify-center gap-2 border border-brand-sage/40 hover:border-brand-brass bg-brand-wood-dark/40 hover:bg-brand-wood-light/30 backdrop-blur-sm text-brand-ivory font-sans font-medium text-sm px-8 py-4 rounded-md transition-all duration-300 cursor-pointer"
          >
            <span>Reserve Table Seating</span>
          </button>
        </motion.div>

        {/* Quick Contact & Footer Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-auto pb-10 flex flex-col md:flex-row gap-6 md:gap-12 md:items-center text-xs text-brand-sage/85 border-t border-brand-sage/10 pt-4"
        >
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
        </motion.div>

      </div>
    </section>
  );
}
