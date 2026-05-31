import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Quote, Star, ArrowLeft, ArrowRight, CheckCircle2, MessageSquareText } from "lucide-react";
import { REVIEWS } from "../data";

export default function CustomerReviews() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<"left" | "right">("right");

  const nextReview = () => {
    setSlideDirection("right");
    setCurrentIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const prevReview = () => {
    setSlideDirection("left");
    setCurrentIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const currentReview = REVIEWS[currentIndex];

  // Animated slider variations
  const sliderVariants = {
    enter: (dir: "left" | "right") => ({
      x: dir === "right" ? 180 : -180,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir: "left" | "right") => ({
      x: dir === "right" ? -180 : 180,
      opacity: 0
    })
  };

  return (
    <section className="py-24 sm:py-32 bg-brand-charcoal text-brand-ivory relative overflow-hidden border-b border-brand-wood-dark">
      {/* Decorative background lights */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-brand-brass/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-brand-terracotta/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Sentiment Summary (Left box) */}
          <div className="lg:col-span-4 max-w-md">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs uppercase font-mono tracking-widest text-brand-brass font-bold">Community Sentiment</span>
              <div className="h-[1px] w-8 bg-brand-brass" />
            </div>

            <h2 className="text-3xl sm:text-4xl font-serif tracking-tight leading-none text-brand-ivory mb-6">
              Praised by Visitors
            </h2>

            <p className="text-sm text-brand-sage/85 leading-relaxed font-sans mb-8">
              Based on over 420 verified Google Reviews with an aggregate 4.4★ score, reflecting our strict focus on traditional consistency.
            </p>

            {/* Sentiment highlights */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-brass shrink-0" />
                <span className="text-sm font-sans text-brand-sage/95 font-medium">Warm, unasked-for refills (Bhat & Dal)</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-brass shrink-0" />
                <span className="text-sm font-sans text-brand-sage/95 font-medium">Proper sticky buckwheat Dhido texture</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-brass shrink-0" />
                <span className="text-sm font-sans text-brand-sage/95 font-medium">Garden terrace peacefulness (Baluwatar-vibe)</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-brass shrink-0" />
                <span className="text-sm font-sans text-brand-sage/95 font-medium">Dazzling hand-polished brass sets</span>
              </div>
            </div>

            {/* Stats display */}
            <div className="mt-10 pt-8 border-t border-brand-wood-light flex items-center gap-8">
              <div>
                <span className="block text-4xl font-serif text-brand-brass font-bold leading-none mb-1">4.4</span>
                <span className="text-[10px] uppercase font-mono text-brand-sage/50">Google Rating</span>
              </div>
              <div className="h-10 w-[1px] bg-brand-wood-light" />
              <div>
                <span className="block text-4xl font-serif text-brand-brass font-bold leading-none mb-1">100%</span>
                <span className="text-[10px] uppercase font-mono text-brand-sage/50">Organic Spices</span>
              </div>
            </div>

          </div>

          {/* Testimonial Active Slider (Right box) */}
          <div className="lg:col-span-8 flex flex-col justify-between h-full bg-brand-wood-dark/70 border border-brand-wood-light/40 rounded-2xl p-8 sm:p-12 relative shadow-2xl">
            
            {/* Quote watermark icon */}
            <Quote className="w-24 h-24 text-brand-wood-light/15 absolute right-8 top-6 pointer-events-none" />

            <div className="min-h-[220px] relative overflow-hidden flex flex-col justify-center">
              <AnimatePresence mode="wait" custom={slideDirection}>
                <motion.div
                  key={currentIndex}
                  custom={slideDirection}
                  variants={sliderVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="w-full flex flex-col justify-center"
                >
                  {/* Rating stars */}
                  <div className="flex gap-1 items-center mb-6">
                    {Array.from({ length: currentReview.rating }).map((_, rIdx) => (
                      <Star key={rIdx} className="w-4 h-4 text-brand-brass fill-brand-brass" />
                    ))}
                    <span className="text-[10px] font-mono uppercase bg-brand-brass/10 border border-brand-brass/25 text-brand-brass px-2 py-0.5 rounded ml-2">
                      Verified Review
                    </span>
                  </div>

                  {/* Comment */}
                  <p className="text-base sm:text-lg text-brand-sage font-serif italic leading-relaxed mb-8">
                    "{currentReview.text}"
                  </p>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    {/* User Profile */}
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border border-brand-brass/30">
                        <img
                          src={currentReview.avatar}
                          alt={currentReview.author}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-brand-ivory leading-none mb-1">
                          {currentReview.author}
                        </h4>
                        <span className="text-[10px] uppercase font-mono text-brand-sage/40">
                          {currentReview.date}
                        </span>
                      </div>
                    </div>

                    {/* Highly Praised Tags */}
                    <div className="flex flex-wrap gap-1.5 items-center">
                      {currentReview.highlights.map((tag, tagIdx) => (
                        <span
                          key={tagIdx}
                          className="font-sans text-[9px] bg-brand-wood-light/40 border border-brand-wood-light/60 px-2.5 py-1 rounded text-brand-sage uppercase font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slider Switch Controls */}
            <div className="flex items-center justify-between border-t border-brand-wood-light/40 pt-8 mt-8">
              {/* Counter progress */}
              <div className="flex items-center gap-2">
                {REVIEWS.map((_, dotIdx) => (
                  <button
                    key={dotIdx}
                    onClick={() => {
                      setSlideDirection(dotIdx > currentIndex ? "right" : "left");
                      setCurrentIndex(dotIdx);
                    }}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      dotIdx === currentIndex ? "w-8 bg-brand-brass" : "w-1.5 bg-brand-wood-light"
                    }`}
                  />
                ))}
              </div>

              {/* Arrow keys */}
              <div className="flex gap-3">
                <button
                  onClick={prevReview}
                  className="p-2.5 rounded-full bg-brand-wood-light/35 hover:bg-brand-wood-light/80 border border-brand-wood-light text-brand-sage hover:text-brand-ivory duration-300 cursor-pointer"
                  title="Previous testimonial"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextReview}
                  className="p-2.5 rounded-full bg-brand-brass/10 hover:bg-brand-brass text-brand-brass hover:text-brand-wood-dark border border-brand-brass/35 duration-300 cursor-pointer"
                  title="Next testimonial"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

        </div>

        {/* Dynamic Reviews Quote Accent */}
        <div className="mt-16 text-center border-t border-brand-wood-light/40 pt-10 flex flex-col items-center justify-center">
          <MessageSquareText className="w-6 h-6 text-brand-brass mb-3 opacity-80" />
          <p className="text-xs font-mono tracking-widest text-brand-sage/60 uppercase">
            Have you dined with us? Mention "Local Thakali Gairidhara" on Google to share your experience.
          </p>
        </div>

      </div>
    </section>
  );
}
