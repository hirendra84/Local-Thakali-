import { MapPin, Phone, Mail, Clock, Car, Compass } from "lucide-react";
import { PHYSICAL_ADDRESS, PHONE_NUMBER, RESERVATION_EMAIL, BUSINESS_HOURS } from "../data";

export default function LocationSection() {
  return (
    <section id="location" className="py-24 sm:py-32 bg-brand-ivory relative border-b border-brand-sage/50">
      
      {/* Decorative radial background overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand-brass/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-stretch">
          
          {/* Details Column (Left side) */}
          <div className="lg:col-span-12 xl:col-span-5 flex flex-col justify-center">
            
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs uppercase font-mono tracking-widest text-brand-brass font-bold">Directions & Hours</span>
              <div className="h-[1px] w-8 bg-brand-brass" />
            </div>

            <h2 className="text-3xl sm:text-4xl font-serif text-brand-charcoal tracking-tight leading-none mb-6">
              Come Dine With Us in Gairidhara
            </h2>

            <p className="text-sm text-brand-wood-light/95 leading-relaxed font-sans mb-10">
              Conveniently located on Gairidhara road near Baluwatar and Tangal, Kathmandu. Our courtyard is a tranquil garden bubble separated from the chaotic city pulse, complete with private parking.
            </p>

            {/* Quick Specs List */}
            <div className="space-y-6">
              
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded bg-brand-cream text-brand-terracotta shrink-0 mt-0.5 border border-brand-sage/50">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-brand-charcoal mb-0.5">Physical Address</h4>
                  <p className="text-xs sm:text-sm text-brand-wood-light">{PHYSICAL_ADDRESS}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded bg-brand-cream text-brand-terracotta shrink-0 mt-0.5 border border-brand-sage/50">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="flex-grow">
                  <h4 className="text-sm font-bold text-brand-charcoal mb-1">Serving Hours</h4>
                  <div className="grid grid-cols-1 gap-2">
                    {BUSINESS_HOURS.map((b, bIdx) => (
                      <div key={bIdx} className="flex justify-between max-w-xs text-xs text-brand-wood-light">
                        <span className="font-semibold">{b.days}:</span>
                        <span>{b.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded bg-brand-cream text-brand-terracotta shrink-0 mt-0.5 border border-brand-sage/50">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-brand-charcoal mb-0.5">Phone Inquiries</h4>
                  <p className="text-xs sm:text-sm text-brand-wood-light">{PHONE_NUMBER}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded bg-brand-cream text-brand-terracotta shrink-0 mt-0.5 border border-brand-sage/50">
                  <Car className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-brand-charcoal mb-0.5">Parking & Transit</h4>
                  <p className="text-xs text-brand-wood-light leading-relaxed">
                    Complimentary private parking space is fully available inside for both four-wheelers and motorcycles. Standard security guards stationed of ours will guide you inside directly sample.
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Map Column (Right side) */}
          <div className="lg:col-span-12 xl:col-span-7 h-[400px] lg:h-auto min-h-[420px] relative rounded-2xl overflow-hidden border border-brand-sage shadow-md flex flex-col group bg-brand-cream">
            
            {/* Live coordinates watermark */}
            <div className="absolute top-4 left-4 z-10 bg-brand-wood-dark/90 backdrop-blur-md px-3.5 py-1.5 rounded text-brand-brass font-mono text-[10px] uppercase border border-brand-brass/25 hover:opacity-10 transition-opacity">
              <Compass className="inline w-3.5 h-3.5 mr-1.5 animate-spin" />
              <span>LAT: 27.7175 | LNG: 85.3289</span>
            </div>

            {/* Google maps real iframe embedding */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14128.986348123282!2d85.31885834468641!3d27.717511425686004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19f20a75a5b9%3A0x3a68f2ff46f3aac3!2sLocal%20Thakali!5e0!3m2!1sen!2snp!4v1780224484000!5m2!1sen!2snp"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "420px", display: "block" }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="flex-grow grayscale-[20%] contrast-[110%] group-hover:grayscale-0 transition-all duration-700"
              title="Local Thakali Gairidhara Google Map Location"
            />
            
          </div>

        </div>

      </div>
    </section>
  );
}
