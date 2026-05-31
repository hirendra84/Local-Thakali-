import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Leaf, Info, Flame, Wine, Search } from "lucide-react";
import { MENU_ITEMS } from "../data";
import { MenuItem } from "../types";

export default function MenuShowcase() {
  const [activeCategory, setActiveCategory] = useState<MenuItem["category"] | "all">("all");
  const [vegetarianOnly, setVegetarianOnly] = useState(false);
  const [glutenFreeOnly, setGlutenFreeOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const categories: { key: MenuItem["category"] | "all"; label: string }[] = [
    { key: "all", label: "All Offerings" },
    { key: "thali", label: "Heritage Thali Sets" },
    { key: "dhido", label: "Mustang Dhido Sets" },
    { key: "appetizers", label: "Bites & Appetizers" },
    { key: "himalayan-elixirs", label: "Himalayan Elixirs" },
  ];

  // Filtering logic
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // 1. Category search
      if (activeCategory !== "all" && item.category !== activeCategory) {
        return false;
      }
      // 2. Vegetarian filter
      if (vegetarianOnly && !item.isVegetarian) {
        return false;
      }
      // 3. Gluten Free filter
      if (glutenFreeOnly && !item.isGlutenFree) {
        return false;
      }
      // 4. Text Search
      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase();
        return (
          item.name.toLowerCase().includes(query) ||
          (item.nativeName?.toLowerCase() || "").includes(query) ||
          item.description.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [activeCategory, vegetarianOnly, glutenFreeOnly, searchQuery]);

  return (
    <section id="menu" className="py-24 sm:py-32 bg-brand-cream/60 relative border-b border-brand-sage/50">
      
      {/* Texture overlays */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#121211_1px,transparent_1px)] [background-size:16px_16px]" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-brand-terracotta/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase font-mono tracking-widest text-brand-terracotta font-semibold">The Gastronomy Library</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-brand-charcoal tracking-tight leading-tight mt-3">
            Our Heritage Menu
          </h2>
          <p className="text-sm sm:text-base text-brand-wood-light mt-4 font-sans">
            Every dish is made from scratch with zero MSG, synthetic colors, or seed oils. Prepared over moderate heat and finished with hand-poured mountain butter.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-brand-ivory border border-brand-sage rounded-2xl p-6 sm:p-8 shadow-sm mb-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-4 sm:px-5 py-2.5 rounded-lg text-xs font-sans font-medium transition-all duration-300 cursor-pointer ${
                  activeCategory === cat.key
                    ? "bg-brand-wood-dark text-brand-brass font-bold border border-brand-brass shadow-sm"
                    : "bg-brand-cream/40 text-brand-wood-light hover:bg-brand-cream border border-brand-sage"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search and Boolean Toggles */}
          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center lg:shrink-0">
            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search menu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-48 bg-brand-cream/30 border border-brand-sage px-9 py-2 rounded-lg text-xs font-sans text-brand-charcoal focus:outline-none focus:border-brand-brass focus:ring-1 focus:ring-brand-brass"
              />
              <Search className="w-4 h-4 text-brand-wood-light absolute left-3 top-2.5" />
            </div>

            {/* Checkbox Toggles */}
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={vegetarianOnly}
                  onChange={(e) => setVegetarianOnly(e.target.checked)}
                  className="accent-brand-terracotta h-4.5 w-4.5 rounded border-brand-sage transition cursor-pointer"
                />
                <span className="text-xs font-sans text-brand-charcoal flex items-center gap-1 font-medium">
                  <Leaf className="w-3.5 h-3.5 text-emerald-600" /> Veg
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={glutenFreeOnly}
                  onChange={(e) => setGlutenFreeOnly(e.target.checked)}
                  className="accent-brand-terracotta h-4.5 w-4.5 rounded border-brand-sage transition cursor-pointer"
                />
                <span className="text-xs font-sans text-brand-charcoal flex items-center gap-1 font-medium">
                  <Wine className="w-3.5 h-3.5 text-orange-600" /> Gluten-Free
                </span>
              </label>
            </div>
          </div>

        </div>

        {/* Dynamic Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 min-h-[300px]">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="bg-brand-ivory border border-brand-sage/40 rounded-xl overflow-hidden hover:border-brand-brass hover:shadow-lg duration-300 flex flex-col sm:flex-row h-full group"
              >
                {/* Product Thumbnail (Square/Layout adapt) */}
                <div className="relative w-full sm:w-44 h-48 sm:h-auto shrink-0 overflow-hidden bg-brand-cream select-none">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transform duration-500 group-hover:scale-103"
                    referrerPolicy="no-referrer"
                  />
                  {item.isSignature && (
                    <span className="absolute top-2 left-2 bg-brand-brass text-brand-wood-dark font-sans font-bold text-[9px] px-2 py-0.5 rounded-sm uppercase tracking-wider">
                      SIGNATURE
                    </span>
                  )}
                  {item.isVegetarian && (
                    <span className="absolute bottom-2 left-2 bg-emerald-600/90 text-brand-ivory font-sans font-bold text-[8px] px-1.5 py-0.5 rounded-sm uppercase">
                      VEG
                    </span>
                  )}
                </div>

                {/* Info block */}
                <div className="p-6 flex flex-col flex-grow">
                  {/* Category and Price row */}
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-brand-terracotta font-semibold">
                      {categories.find((c) => c.key === item.category)?.label || item.category}
                    </span>
                    <span className="text-sm font-bold font-mono text-brand-charcoal">
                      NPR {item.price}
                    </span>
                  </div>

                  {/* Names */}
                  <h3 className="text-lg font-serif text-brand-charcoal group-hover:text-brand-terracotta transition-colors mb-0.5 leading-snug">
                    {item.name}
                  </h3>
                  {item.nativeName && (
                    <p className="text-xs italic text-brand-brass font-bold mb-3 font-mono">
                      {item.nativeName}
                    </p>
                  )}

                  {/* Description */}
                  <p className="text-xs text-brand-wood-light/90 leading-relaxed font-sans mb-4 flex-grow">
                    {item.description}
                  </p>

                  {/* Bottom indicators */}
                  <div className="flex items-center justify-between border-t border-brand-sage/35 pt-3.5 mt-auto text-[10px] text-brand-wood-light/65">
                    <span className="flex items-center gap-1">
                      {item.spicyLevel > 0 ? (
                        <>
                          <Flame className="w-3.5 h-3.5 text-brand-terracotta fill-brand-terracotta" />
                          <span className="font-sans">Spicy X {item.spicyLevel}</span>
                        </>
                      ) : (
                        <span className="font-sans text-brand-sage/80 italic">Mild spice profile</span>
                      )}
                    </span>
                    <div className="flex gap-1.5">
                      {item.isGlutenFree && (
                        <span className="bg-brand-cream px-2 py-0.5 rounded text-brand-wood-dark font-medium font-sans">GF</span>
                      )}
                      {item.tags.length > 0 && (
                        <span className="bg-brand-sage/30 px-2 py-0.5 rounded text-brand-wood-dark font-sans leading-none">
                          {item.tags[0]}
                        </span>
                      )}
                    </div>
                  </div>

                </div>
              </motion.div>
            ))}

            {/* Zero items view */}
            {filteredItems.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-1 md:col-span-2 py-20 text-center bg-brand-ivory border border-brand-sage/60 rounded-xl flex flex-col items-center justify-center"
              >
                <div className="p-3 bg-brand-cream text-brand-brass rounded-full mb-4">
                  <Info className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-brand-charcoal">No culinary matches found</h4>
                <p className="text-xs text-brand-wood-light mt-1 max-w-sm">
                  We don't currently have anything matching your exact filter setup. Try relaxing the search queries or dietary selectors!
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
