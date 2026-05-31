import { BRAND_NAME, BRAND_TAGLINE, PHYSICAL_ADDRESS, PHONE_NUMBER, RESERVATION_EMAIL, BUSINESS_HOURS } from "../data";
import { Compass, Flame, ArrowUp, Mail, Phone, CalendarRange } from "lucide-react";

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  // Smooth scroll back to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Structured Data (JSON-LD LocalBusiness SEO Schema)
  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": BRAND_NAME,
    "image": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=1200",
    "@id": "https://maps.app.goo.gl/9QDGN33Y5VAwd137A",
    "url": "https://maps.app.goo.gl/9QDGN33Y5VAwd137A",
    "telephone": PHONE_NUMBER,
    "priceRange": "$$",
    "menu": "https://maps.app.goo.gl/9QDGN33Y5VAwd137A",
    "servesCuisine": "Traditional Nepalese, Thakali Cuisine, Himalayan dal-bhat",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Gairidhara Road, Ward No. 2",
      "addressLocality": "Kathmandu, Bagmati",
      "postalCode": "44600",
      "addressCountry": "NP"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 27.7174993,
      "longitude": 85.3289087
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        "opens": "11:00",
        "closes": "22:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Friday", "Saturday"],
        "opens": "11:00",
        "closes": "23:00"
      }
    ]
  };

  return (
    <footer className="bg-brand-charcoal text-brand-sage pt-20 pb-10 relative overflow-hidden border-t-2 border-brand-wood-light">
      
      {/* Dynamic SEO JSON-LD inscript */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
      />

      {/* Decorative vector layout */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none bg-[radial-gradient(#C5A02F_1.5px,transparent_1.5px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-brand-wood-light/40">
          
          {/* Brand Presentation Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-full bg-brand-brass flex items-center justify-center font-serif text-brand-wood-dark font-bold">
                LT
              </div>
              <div>
                <span className="block font-serif font-bold text-lg text-brand-ivory leading-none">{BRAND_NAME}</span>
                <span className="text-[10px] uppercase font-mono tracking-widest text-brand-brass font-bold">{BRAND_TAGLINE}</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-brand-sage/80 leading-relaxed font-sans mb-8">
              Conserving and serving the pure gourmet lineage of Thak Khola and Mustang trading inns. Sourced organically, hand-tempered with wild Jimbu, and served in copper-beaten brassware cutlery.
            </p>

            <div className="flex items-center gap-2 text-brand-brass font-mono text-[10px] uppercase tracking-widest border border-brand-brass/15 bg-brand-wood-dark py-1.5 px-3 rounded w-fit">
              <Compass className="w-3.5 h-3.5 animate-spin" />
              <span>Gairidhara Kathmandu</span>
            </div>
          </div>

          {/* Quick Nav links */}
          <div className="lg:col-span-2.5 md:col-span-1">
            <h4 className="text-xs font-mono uppercase tracking-widest font-bold text-brand-ivory mb-6 pb-2 border-b border-brand-wood-light/40">
              Navigation Menu
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm font-sans font-medium text-brand-sage/85">
              <li>
                <button onClick={() => onNavigate("top")} className="hover:text-brand-brass duration-300 cursor-pointer">
                  Hearth / Welcome
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("about")} className="hover:text-brand-brass duration-300 cursor-pointer">
                  The Mustang Path
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("menu")} className="hover:text-brand-brass duration-300 cursor-pointer">
                  Gastronomy Menu
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("gallery")} className="hover:text-brand-brass duration-300 cursor-pointer">
                  Sensory Frames
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("reservation")} className="hover:text-brand-brass duration-300 cursor-pointer">
                  Reserve Seating
                </button>
              </li>
            </ul>
          </div>

          {/* Sourcing Ingredients */}
          <div className="lg:col-span-2.5 md:col-span-1">
            <h4 className="text-xs font-mono uppercase tracking-widest font-bold text-brand-ivory mb-6 pb-2 border-b border-brand-wood-light/40">
              Mustang Ingredients
            </h4>
            <ul className="space-y-3.5 text-xs font-sans text-brand-sage/75">
              <li className="flex gap-2">
                <Flame className="w-4 h-4 text-brand-terracotta shrink-0 mt-0.5" />
                <span><strong>Jimbu</strong>: Aromatic wild chive harvested from high-elevation rocky hillsides. Used to temper Kaalo Daal.</span>
              </li>
              <li className="flex gap-2">
                <Flame className="w-4 h-4 text-brand-terracotta shrink-0 mt-0.5" />
                <span><strong>Timur</strong>: Local high-potency Sichuan pepper. Infuses appetizers with citrus buzz notes.</span>
              </li>
              <li className="flex gap-2">
                <Flame className="w-4 h-4 text-brand-terracotta shrink-0 mt-0.5" />
                <span><strong>Gundruk</strong>: Natural sun-fermented local mustard leaves. Creates savory acidic chutneys.</span>
              </li>
            </ul>
          </div>

          {/* Business details Column */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-mono uppercase tracking-widest font-bold text-brand-ivory mb-6 pb-2 border-b border-brand-wood-light/40">
              Contact & Ledger
            </h4>
            <div className="space-y-4 text-xs font-sans text-brand-sage/85">
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-brass shrink-0" />
                <span>{PHONE_NUMBER}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-brass shrink-0" />
                <span className="break-all">{RESERVATION_EMAIL}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <CalendarRange className="w-4 h-4 text-brand-brass shrink-0" />
                <span>Open Everyday except national strike blocks</span>
              </p>
              
              <div className="pt-4 border-t border-brand-wood-light/35 mt-4">
                <span className="block text-[10px] font-mono text-brand-sage/40 uppercase mb-1">Business coordinate ledger</span>
                <span className="block text-[10px] text-brand-sage/80 font-mono italic">{PHYSICAL_ADDRESS}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Closing details and legal */}
        <div className="pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5 text-xs text-brand-sage/55 font-mono">
            <span>© {new Date().getFullYear()} {BRAND_NAME} PVT LTD.</span>
            <span>•</span>
            <span>GAIRIDHARA, KATHMANDU. ALL RIGHTS CONSERVED.</span>
          </div>

          <button
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 bg-brand-wood-light/35 hover:bg-brand-brass hover:text-brand-wood-dark border border-brand-wood-light border-b-2 font-mono text-[10px] uppercase font-bold tracking-widest py-2.5 px-4 rounded transition-all duration-300 cursor-pointer"
            title="Return to topmost hearth details"
          >
            <span>Back to topmost hearth</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
