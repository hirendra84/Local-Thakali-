import { motion } from "motion/react";
import { Coffee, Flame, HeartHandshake, ShieldCheck } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-brand-cream relative overflow-hidden">
      {/* Subtle organic background vector overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#C5A02F_1.5px,transparent_1.5px)] [background-size:24px_24px]" />
      
      {/* Warm corner lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-brass/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-terracotta/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* About Inner Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">
          
          {/* Images Presentation Block */}
          <div className="lg:col-span-5 grid grid-cols-12 gap-4 relative">
            
            {/* Main Visual: Himalayan trade route origin */}
            <div className="col-span-12 relative rounded-xl overflow-hidden shadow-2xl group border-2 border-brand-sage/50">
              <img
                src="https://images.unsplash.com/photo-1486915309851-b0cc1f8a0084?auto=format&fit=crop&q=80&w=800"
                alt="Mustang high mountains"
                className="w-full h-80 object-cover transform duration-700 ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/75 to-transparent" />
              <div className="absolute bottom-4 left-4 text-brand-ivory font-mono text-xs tracking-wider">
                THAK KHOLA VALLEYS, MUSTANG
              </div>
            </div>

            {/* Inset Visual: Traditional copper-boiled lentils close-up */}
            <div className="col-span-8 -mt-16 ml-auto -mr-6 z-20 relative rounded-xl overflow-hidden shadow-xl border-4 border-brand-cream transform hover:-translate-y-2 duration-300">
              <img
                src="https://images.unsplash.com/photo-1596790011462-b36011181f1d?auto=format&fit=crop&q=80&w=800"
                alt="Organic whole spices"
                className="w-full h-48 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-wood-dark/10" />
            </div>

            {/* Decorative stamp */}
            <div className="absolute -bottom-6 -left-6 bg-brand-wood-dark text-brand-brass p-4 rounded-lg flex items-center gap-3 shadow-lg border border-brand-brass/25 font-mono text-xs z-20">
              <Flame className="w-5 h-5 text-brand-terracotta animate-pulse" />
              <div>
                <span className="block font-semibold text-brand-ivory">SLOW SIMMERED</span>
                <span>In Copper Vessels</span>
              </div>
            </div>

          </div>

          {/* Text storytelling Block */}
          <div className="lg:col-span-12 xl:col-span-7 flex flex-col justify-center">
            
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs uppercase font-mono tracking-widest text-brand-terracotta font-semibold">Our Heritage Path</span>
              <div className="h-[1px] w-6 bg-brand-terracotta" />
            </div>

            <h2 className="text-4xl sm:text-5xl font-serif text-brand-charcoal tracking-tight leading-tight mb-8">
              Sustaining the Culinary Hearth of <br />
              <span className="italic text-brand-terracotta">Thak Khola Trade Routes</span>
            </h2>

            <div className="space-y-6 text-brand-wood-light/95 text-base leading-relaxed font-sans max-w-3xl">
              <p>
                In the cold, salt-swept plateaus of the <strong className="text-brand-charcoal">Mustang region in Kathmandu</strong>, the Thakali people thrived as legendary trading negotiators and hosts. Along the rugged Salt Trade Route between Tibet and southern Nepal, their homes evolved into welcoming wayside inns, serving the most nourishing, warm culinary assemblies to brave mountaineers and merchants.
              </p>
              <p>
                At <strong className="text-brand-charcoal">Local Thakali</strong> in Gairidhara, we keep this sacred flame alive. We do not compromise on the ancient recipes. Our signature Kaalo Daal is slow-boiled in heavy custom copper pots to naturally enrich its consistency, then aggressively tempered with <span className="text-brand-terracotta font-medium">Jimbu</span>—a rare, wild aromatic chive hand-scavenged from Mustang’s rock faces.
              </p>
              <p>
                We believe that dining is a form of deep hospitality (<em>Athithi Devo Bhava</em>). The gold streams of hot home-churned ghee poured over your rice and the continuous, smile-served refills are our tribute to our ancestors who kept travelers warm in the mountain nights.
              </p>
            </div>

            {/* Value cards for trust */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 pt-8 border-t border-brand-sage">
              
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded bg-brand-sage/40 text-brand-terracotta shrink-0">
                  <Coffee className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-brand-charcoal mb-1">Authentic Ghyu</h4>
                  <p className="text-xs text-brand-wood-light">Pure, hand-churned cow ghee poured hot.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded bg-brand-sage/40 text-brand-terracotta shrink-0">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-brand-charcoal mb-1">Infinite Honor</h4>
                  <p className="text-xs text-brand-wood-light">Unlimited refills of rice, dal, and cold soup.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded bg-brand-sage/40 text-brand-terracotta shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-brand-charcoal mb-1">Pure Terroir</h4>
                  <p className="text-xs text-brand-wood-light">No MSG, synthetic coloring, or modern shortcuts.</p>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
