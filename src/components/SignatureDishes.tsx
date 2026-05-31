import { motion } from "motion/react";
import { Sparkles, Flame, ThumbsUp, ArrowRight } from "lucide-react";
import { MENU_ITEMS } from "../data";

interface SignatureDishesProps {
  onExploreMenu: () => void;
}

export default function SignatureDishes({ onExploreMenu }: SignatureDishesProps) {
  // Filter for signatures from our data source
  const signatures = MENU_ITEMS.filter((item) => item.isSignature);

  // Render spice index icons
  const renderSpicy = (level: number) => {
    return Array.from({ length: 3 }).map((_, i) => (
      <span
        key={i}
        className={`h-2 w-2 rounded-full ${
          i < level ? "bg-brand-terracotta" : "bg-brand-sage/40"
        }`}
        title={`Spicy Level: ${level}`}
      />
    ));
  };

  return (
    <section className="py-24 sm:py-32 bg-brand-ivory relative border-b border-brand-sage/50">
      {/* Background visual cue: warm light splash */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand-brass/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <Sparkles className="w-4.5 h-4.5 text-brand-brass fill-brand-brass/25 animate-pulse" />
              <span className="text-xs uppercase font-mono tracking-widest text-brand-brass font-bold">Chef's Masterpieces</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-brand-charcoal tracking-tight leading-none">
              Signature Dining Plates
            </h2>
            <p className="text-sm text-brand-wood-light mt-2 max-w-xl">
              Carefully extracted from Thakali heritage and highly praised in guest reviews. Served in custom hand-beaten bronze.
            </p>
          </div>
          <button
            onClick={onExploreMenu}
            className="mt-6 md:mt-0 flex items-center gap-2 text-sm font-sans font-semibold text-brand-terracotta hover:text-brand-terracotta-hover transition-colors group cursor-pointer"
          >
            <span>View All Menu Categories</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>

        {/* Dishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {signatures.map((dish, idx) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group bg-brand-cream/40 border border-brand-sage/40 rounded-xl overflow-hidden hover:border-brand-brass/60 transition-all duration-300 flex flex-col h-full hover:shadow-[0_12px_30px_rgba(35,32,27,0.06)]"
            >
              {/* Image box with badges */}
              <div className="relative h-64 overflow-hidden bg-brand-sugar">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transform duration-500 group-hover:scale-103"
                  referrerPolicy="no-referrer"
                />
                
                {/* Vignette Layer */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/50 via-transparent to-transparent opacity-80" />

                {/* Categories Badge */}
                <span className="absolute top-4 left-4 bg-brand-wood-dark/85 text-brand-brass backdrop-blur-md px-3 py-1 text-[10px] uppercase font-mono tracking-wider items-center rounded-sm border border-brand-brass/25">
                  {dish.nativeName}
                </span>

                {/* Dietary badge */}
                {dish.isGlutenFree && (
                  <span className="absolute top-4 right-4 bg-brand-terracotta/90 text-brand-ivory backdrop-blur-md px-2.5 py-0.5 text-[9px] uppercase font-mono tracking-widest rounded-sm">
                    GLUTEN-FREE
                  </span>
                )}
                
                {dish.isVegetarian && !dish.isGlutenFree && (
                  <span className="absolute top-4 right-4 bg-emerald-700/90 text-brand-ivory backdrop-blur-md px-2.5 py-0.5 text-[9px] uppercase font-mono tracking-widest rounded-sm">
                    PURE VEG
                  </span>
                )}
                
                {/* Price tag */}
                <div className="absolute bottom-4 right-4 bg-brand-wood-dark/95 border-l-2 border-brand-brass text-brand-ivory px-3 py-1.5 rounded-sm font-mono text-sm font-bold shadow-md">
                  NPR {dish.price}
                </div>
              </div>

              {/* Card info */}
              <div className="p-6 sm:p-8 flex flex-col flex-grow">
                {/* Spicy indexing */}
                <div className="flex items-center gap-1.5 mb-2.5">
                  <span className="text-[10px] uppercase font-mono text-brand-wood-light/60 tracking-wider">Spiciness:</span>
                  <div className="flex gap-1 items-center">{renderSpicy(dish.spicyLevel)}</div>
                </div>

                <h3 className="text-xl sm:text-2xl font-serif text-brand-charcoal tracking-tight group-hover:text-brand-terracotta transition-colors mb-2.5 leading-snug">
                  {dish.name}
                </h3>

                <p className="text-xs sm:text-sm text-brand-wood-light font-sans leading-relaxed mb-6 flex-grow">
                  {dish.description}
                </p>

                {/* Ingredients/Highlights List */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-brand-sage/50 mt-auto">
                  {dish.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="bg-brand-sage/30 text-brand-wood-dark px-2.5 py-1 text-[10px] font-sans rounded-full flex items-center gap-1 text-xs"
                    >
                      <ThumbsUp className="w-3 h-3 text-brand-brass fill-brand-brass" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Craft Highlight Flag */}
        <div className="mt-16 bg-brand-cream/70 border border-brand-sage p-6 sm:p-8 rounded-lg flex flex-col sm:flex-row items-center gap-6 justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-brand-wood-dark text-brand-brass rounded-full shrink-0">
              <Flame className="w-6 h-6 animate-pulse text-brand-terracotta" />
            </div>
            <div>
              <h4 className="text-base font-bold text-brand-charcoal"> Refillable Hospitality Guarantee</h4>
              <p className="text-xs text-brand-wood-light">
                All Thali sets include continuous hand-poured refills of steamed basmati rice, Jimbu-spiced dal, seasonal vegetables, and pickles. Eat your fill with our blessing!
              </p>
            </div>
          </div>
          <button
            onClick={onExploreMenu}
            className="bg-brand-wood-dark hover:bg-brand-wood-light text-brand-brass hover:text-brand-brass-hover font-mono text-xs tracking-wider uppercase px-5 py-3 rounded border border-brand-brass/20 transition-all cursor-pointer whitespace-nowrap"
          >
            Explore Full Menu
          </button>
        </div>

      </div>
    </section>
  );
}
