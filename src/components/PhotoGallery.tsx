import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Maximize2, X, Image, Info } from "lucide-react";
import { GALLERY_ITEMS } from "../data";
import { GalleryItem } from "../types";

export default function PhotoGallery() {
  const [filter, setFilter] = useState<GalleryItem["category"] | "all">("all");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const categories: { key: GalleryItem["category"] | "all"; label: string }[] = [
    { key: "all", label: "All Photos" },
    { key: "food", label: "Dish Presentations" },
    { key: "ambiance", label: "Interior & Gardens" },
    { key: "heritage", label: "Ancestral Mustang Roots" },
  ];

  const filteredGallery = GALLERY_ITEMS.filter(
    (item) => filter === "all" || item.category === filter
  );

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-brand-ivory relative border-b border-brand-sage/50">
      
      {/* Visual background splash */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand-brass/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Title row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <Image className="w-4 h-4 text-brand-brass fill-brand-brass/25" />
              <span className="text-xs uppercase font-mono tracking-widest text-brand-brass font-bold">The Visual Hearth</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-brand-charcoal tracking-tight">
              Sensory Gallery
            </h2>
            <p className="text-sm text-brand-wood-light mt-1.5 max-w-lg">
              Explore the warm visual elements of our Gairidhara kitchen, wood benches, and high-altitude Mustang origins.
            </p>
          </div>

          {/* Filtering tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setFilter(cat.key)}
                className={`px-4 py-2 rounded-md text-xs font-sans transition-all cursor-pointer ${
                  filter === cat.key
                    ? "bg-brand-wood-dark text-brand-brass border border-brand-brass font-bold"
                    : "bg-brand-cream/40 text-brand-wood-light border border-brand-sage hover:bg-brand-cream"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Masonry Layout Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                key={item.id}
                onClick={() => setActiveItem(item)}
                className="group relative h-80 rounded-xl overflow-hidden cursor-pointer shadow-sm border border-brand-sage/40 hover:border-brand-brass duration-300"
              >
                {/* Visual */}
                <img
                  src={item.url}
                  alt={item.caption}
                  className="w-full h-full object-cover transform duration-700 ease-out group-hover:scale-104 group-hover:brightness-95"
                  referrerPolicy="no-referrer"
                />

                {/* Cover Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-charcoal/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6" />

                {/* Overlay details */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-brand-ivory opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 z-10">
                  <span className="text-[9px] uppercase font-mono tracking-widest text-brand-brass font-bold mb-1 block">
                    {categories.find((c) => c.key === item.category)?.label || item.category}
                  </span>
                  <p className="text-xs text-brand-sage/95 font-sans leading-relaxed mb-4">
                    {item.caption}
                  </p>
                  <div className="inline-flex items-center gap-1.5 text-brand-brass font-mono text-[10px] font-bold uppercase tracking-wider">
                    <Maximize2 className="w-3 h-3" />
                    <span>Expand Frame</span>
                  </div>
                </div>

                {/* Small static indicator card */}
                <div className="absolute top-3 right-3 bg-brand-wood-dark/65 backdrop-blur-sm p-1.5 rounded-full text-brand-brass/80 group-hover:scale-0 transition-transform duration-300 z-10 border border-brand-brass/10">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Lightbox Modal Card overlay */}
        <AnimatePresence>
          {activeItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-brand-charcoal/95 backdrop-blur-md z-50 flex items-center justify-center p-6 sm:p-10"
              onClick={() => setActiveItem(null)}
            >
              <div 
                className="relative max-w-5xl w-full flex flex-col bg-brand-wood-dark border border-brand-wood-light/50 rounded-2xl overflow-hidden shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => setActiveItem(null)}
                  className="absolute top-4 right-4 p-2 bg-brand-charcoal/90 hover:bg-brand-brass hover:text-brand-charcoal text-brand-sage rounded-full border border-brand-wood-light duration-300 z-20 cursor-pointer"
                  title="Close frame"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Modal Inner Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  
                  {/* Photo area */}
                  <div className="lg:col-span-8 h-[350px] sm:h-[480px] bg-brand-charcoal">
                    <img
                      src={activeItem.url}
                      alt={activeItem.caption}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Caption info sidebar */}
                  <div className="lg:col-span-4 p-8 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-brand-wood-light/30 text-brand-sage">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-brand-brass font-bold mb-2 block">
                      {categories.find((c) => c.key === activeItem.category)?.label || activeItem.category}
                    </span>
                    
                    <h3 className="text-xl font-serif text-brand-ivory leading-snug mb-4">
                      {activeItem.category === "food" ? "Gourmet Heritage Plate" : activeItem.category === "ambiance" ? "The Dining Ambiance" : "The Heritage roots"}
                    </h3>

                    <p className="text-xs font-sans leading-relaxed mb-6">
                      {activeItem.caption}
                    </p>

                    <div className="border-t border-brand-wood-light/30 pt-6 mt-6 flex items-start gap-2.5 text-[10px] text-brand-sage/40">
                      <Info className="w-4.5 h-4.5 text-brand-brass shrink-0" />
                      <span className="font-sans">
                        All images capture authentic portions and the actual live dining setup layout inside Gairidhara, Ward 2, Kathmandu, Nepal.
                      </span>
                    </div>
                  </div>

                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
