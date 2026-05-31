import { motion } from "motion/react";
import { Sparkles, Mountain, Droplet, Flame, HeartHandshake } from "lucide-react";
import { WHY_CHOOSE_US_ITEMS } from "../data";

export default function WhyChooseUs() {
  // Map our dynamic item icon names to actual Lucide component templates
  const getIcon = (name: string) => {
    switch (name) {
      case "FlameKindling":
        return <HeartHandshake className="w-8 h-8 text-brand-terracotta" />;
      case "Sparkles":
        return <Sparkles className="w-8 h-8 text-brand-brass" />;
      case "Mountain":
        return <Mountain className="w-8 h-8 text-brand-brass" />;
      case "Droplet":
        return <Droplet className="w-8 h-8 text-brand-terracotta" />;
      default:
        return <Sparkles className="w-8 h-8 text-brand-brass" />;
    }
  };

  return (
    <section className="py-24 sm:py-32 bg-brand-cream relative overflow-hidden border-b border-brand-sage/50">
      
      {/* Dynamic background accents */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-brand-terracotta/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <span className="text-xs uppercase font-mono tracking-widest text-brand-terracotta font-semibold">The Local Pledge</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-brand-charcoal tracking-tight leading-tight mt-3">
            What Sets Our Kitchen Apart
          </h2>
          <p className="text-sm sm:text-base text-brand-wood-light mt-4 max-w-xl mx-auto font-sans">
            Our pillars are derived straight from the heartfelt consensus of our guests: we believe a meal should be generous, pure, and spiritually satisfying.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_CHOOSE_US_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="group bg-brand-ivory border border-brand-sage/50 rounded-xl p-8 relative flex flex-col justify-between hover:border-brand-brass transition-all duration-300 hover:shadow-md h-full"
            >
              <div>
                {/* Icon box */}
                <div className="w-14 h-14 rounded-lg bg-brand-cream flex items-center justify-center mb-6 group-hover:scale-105 duration-300">
                  {getIcon(item.iconName)}
                </div>

                {/* Subtitle / Stat flag */}
                {item.stat && (
                  <span className="text-[9px] uppercase font-mono tracking-wider text-brand-terracotta font-semibold block mb-2">
                    {item.stat}
                  </span>
                )}

                {/* Heading */}
                <h3 className="text-xl font-serif text-brand-charcoal leading-snug mb-3">
                  {item.title}
                </h3>

                {/* Detail */}
                <p className="text-xs sm:text-sm text-brand-wood-light/95 font-sans leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Minimal styling detail at bottom */}
              <div className="mt-8 border-t border-brand-sage/35 pt-4 text-brand-brass font-mono text-[10px] uppercase font-bold tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Traditional Standards Guaranteed
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
