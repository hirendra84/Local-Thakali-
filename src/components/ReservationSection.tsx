import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Users, Coffee, Sparkles, Check, Flame, ClipboardCheck, ArrowRight } from "lucide-react";
import { RESERVATION_EMAIL, PHONE_NUMBER } from "../data";

export default function ReservationSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: 2,
    diningStyle: "bench" as "bench" | "floor",
    notes: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [resCode, setResCode] = useState("");

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleGuestsCount = (delta: number) => {
    setFormData((prev) => ({
      ...prev,
      guests: Math.max(1, Math.min(25, prev.guests + delta)),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date || !formData.time) {
      return;
    }
    setIsSubmitting(true);

    // Simulate database booking record creation
    setTimeout(() => {
      const code = `LT-${Math.floor(1000 + Math.random() * 9000)}`;
      setResCode(code);
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1800);
  };

  return (
    <section id="reservation" className="py-24 sm:py-32 bg-brand-cream/40 relative overflow-hidden">
      
      {/* Decorative vectors */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-brass/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-brand-terracotta/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">
          
          {/* Informative instructions side (Left) */}
          <div className="lg:col-span-12 xl:col-span-5 max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs uppercase font-mono tracking-widest text-brand-terracotta font-semibold">Hospitality Bookings</span>
              <div className="h-[1px] w-8 bg-brand-terracotta" />
            </div>

            <h2 className="text-3xl sm:text-4xl font-serif text-brand-charcoal tracking-tight leading-none mb-6">
              Reserve Your Hearth
            </h2>

            <p className="text-sm sm:text-base text-brand-wood-light/95 leading-relaxed font-sans mb-8">
              Due to physical seating caps in our outdoor garden and traditional floor section, we highly suggest securing your table at least 2 hours in advance during weekend blocks.
            </p>

            {/* Experience styles options */}
            <div className="space-y-6 mb-10">
              
              <div className="p-5 bg-brand-ivory border border-brand-sage/40 rounded-xl relative group">
                <div className="absolute top-4 right-4 bg-brand-brass/15 text-brand-brass font-mono text-[9px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                  Highly Requested
                </div>
                <h4 className="font-serif text-base text-brand-charcoal font-semibold mb-1 flex items-center gap-2">
                  <Coffee className="w-4 h-4 text-brand-brass" /> Traditional Floor Seating
                </h4>
                <p className="text-xs text-brand-wood-light leading-relaxed">
                  Sit on traditional woven straw mats (Gundri) and comfortable brocade cushions over beautiful hand-carved wood tables, dining in authentic Mustang style.
                </p>
              </div>

              <div className="p-5 bg-brand-ivory border border-brand-sage/40 rounded-xl group">
                <h4 className="font-serif text-base text-brand-charcoal font-semibold mb-1 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-brand-brass" /> Cozy Wooden Dining Benches
                </h4>
                <p className="text-xs text-brand-wood-light leading-relaxed">
                  Ergonomically crafted local pine-wood dining blocks, perfect for larger families, corporate hosting sessions, and elderly visitors.
                </p>
              </div>

            </div>

            {/* Phone backup line */}
            <div className="pt-8 border-t border-brand-sage flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 text-xs text-brand-wood-light">
              <div>
                <span className="block font-semibold text-brand-charcoal mb-0.5">Urgent Reservation Booking?</span>
                <span>Reach our receptionist immediately: <strong className="text-brand-charcoal">{PHONE_NUMBER}</strong></span>
              </div>
            </div>

          </div>

          {/* Table Interactive Reservation Booking Card (Right) */}
          <div className="lg:col-span-12 xl:col-span-7 bg-brand-ivory border border-brand-sage p-8 sm:p-10 rounded-2xl shadow-xl min-h-[500px] flex flex-col justify-center relative">
            
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form
                  key="booking-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <p className="text-xs text-brand-brass font-mono uppercase tracking-widest font-bold">
                    Secure Seating Form
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-brand-charcoal font-bold mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="e.g. Rohan Gurung"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full bg-brand-cream/30 border border-brand-sage text-sm px-4 py-3 rounded-lg text-brand-charcoal focus:outline-none focus:border-brand-brass"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-brand-charcoal font-bold mb-2">
                        Contact Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        placeholder="e.g. rohan@gmail.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full bg-brand-cream/30 border border-brand-sage text-sm px-4 py-3 rounded-lg text-brand-charcoal focus:outline-none focus:border-brand-brass"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-brand-charcoal font-bold mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="e.g. 9851XXXXXX"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full bg-brand-cream/30 border border-brand-sage text-sm px-4 py-3 rounded-lg text-brand-charcoal focus:outline-none focus:border-brand-brass"
                      />
                    </div>

                    {/* Guest Count (Custom Selector) */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-brand-charcoal font-bold mb-2">
                        Guests Number
                      </label>
                      <div className="flex h-11 items-center bg-brand-cream/30 border border-brand-sage rounded-lg overflow-hidden justify-between px-3">
                        <button
                          type="button"
                          onClick={() => handleGuestsCount(-1)}
                          className="w-8 h-8 rounded-full border border-brand-sage flex items-center justify-center font-bold text-brand-charcoal hover:bg-brand-sage/40 cursor-pointer"
                        >
                          -
                        </button>
                        <span className="text-sm font-bold font-mono text-brand-charcoal">
                          {formData.guests} {formData.guests === 1 ? "Guest" : "Guests"}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleGuestsCount(1)}
                          className="w-8 h-8 rounded-full border border-brand-sage flex items-center justify-center font-bold text-brand-charcoal hover:bg-brand-sage/40 cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Booking Date */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-brand-charcoal font-bold mb-2">
                        Dining Date *
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          name="date"
                          required
                          value={formData.date}
                          onChange={handleInputChange}
                          className="w-full bg-brand-cream/30 border border-brand-sage text-sm px-4 py-3 rounded-lg text-brand-charcoal focus:outline-none focus:border-brand-brass"
                        />
                      </div>
                    </div>

                    {/* Booking Time */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-brand-charcoal font-bold mb-2">
                        Dining Time *
                      </label>
                      <select
                        name="time"
                        required
                        value={formData.time}
                        onChange={handleInputChange}
                        className="w-full bg-brand-cream/30 border border-brand-sage text-sm px-4 py-3 rounded-lg text-brand-charcoal focus:outline-none focus:border-brand-brass"
                      >
                        <option value="">Select a slot</option>
                        <option value="11:30">11:30 AM</option>
                        <option value="12:30">12:30 PM (Peak Lunch)</option>
                        <option value="13:30">01:30 PM</option>
                        <option value="15:30">03:30 PM</option>
                        <option value="17:00">05:00 PM</option>
                        <option value="18:30">06:30 PM (Peak Dinner)</option>
                        <option value="19:30">07:30 PM</option>
                        <option value="20:30">08:30 PM</option>
                      </select>
                    </div>
                  </div>

                  {/* Seating Style Toggles */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-brand-charcoal font-bold mb-3">
                      Select Seating Experience *
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, diningStyle: "bench" }))}
                        className={`p-4 rounded-lg border text-left cursor-pointer transition-all duration-300 ${
                          formData.diningStyle === "bench"
                            ? "bg-brand-wood-dark text-brand-brass border-brand-brass font-bold shadow-sm"
                            : "bg-brand-cream/20 text-brand-wood-light border-brand-sage/60 hover:bg-brand-cream"
                        }`}
                      >
                        <span className="block text-xs font-mono font-bold uppercase mb-1">Standard Wooden</span>
                        <span className="block text-[10px] opacity-75">Dining chair bench style</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, diningStyle: "floor" }))}
                        className={`p-4 rounded-lg border text-left cursor-pointer transition-all duration-300 ${
                          formData.diningStyle === "floor"
                            ? "bg-brand-wood-dark text-brand-brass border-brand-brass font-bold shadow-sm"
                            : "bg-brand-cream/20 text-brand-wood-light border-brand-sage/60 hover:bg-brand-cream"
                        }`}
                      >
                        <span className="block text-xs font-mono font-bold uppercase mb-1">Traditional Floor</span>
                        <span className="block text-[10px] opacity-75">Brocade cushions over cushions</span>
                      </button>
                    </div>
                  </div>

                  {/* Notes for chef */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-brand-charcoal font-bold mb-2">
                      Indicate Dietary Requests / Occasion details
                    </label>
                    <textarea
                      name="notes"
                      rows={2}
                      placeholder="e.g. Celebrating anniversary, vegetarian preferences only, requesting highchair for child..."
                      value={formData.notes}
                      onChange={handleInputChange}
                      className="w-full bg-brand-cream/30 border border-brand-sage text-sm px-4 py-3 rounded-lg text-brand-charcoal focus:outline-none focus:border-brand-brass resize-none"
                    />
                  </div>

                  {/* Booking submit button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full group relative bg-brand-terracotta hover:bg-brand-terracotta-hover text-brand-ivory font-sans font-semibold text-xs uppercase tracking-widest py-4 rounded-lg shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span className="inline-block border-2 border-brand-ivory border-t-transparent rounded-full w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <span>Validate and Request Seating</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="booking-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-10 flex flex-col items-center justify-center"
                >
                  {/* Success seal */}
                  <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border-2 border-emerald-500/20 mb-6 animate-bounce">
                    <Check className="w-8 h-8 font-bold" />
                  </div>

                  <h3 className="text-2xl font-serif text-brand-charcoal font-bold leading-none mb-2">
                    Reservation Requested!
                  </h3>
                  <p className="text-xs text-brand-wood-light max-w-sm mb-8 font-sans">
                    Your table request has been registered in the Local Thakali ledger directory.
                  </p>

                  {/* Detailed Reciept layout */}
                  <div className="max-w-md w-full bg-brand-cream border border-brand-sage rounded-xl p-6 sm:p-8 text-left space-y-4 mb-8">
                    
                    <div className="flex justify-between items-center border-b border-brand-sage/60 pb-3 font-mono text-xs">
                      <span className="text-brand-wood-light/60">RESERVATION ID:</span>
                      <strong className="text-brand-terracotta text-sm">{resCode}</strong>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs font-sans">
                      <div>
                        <span className="block text-brand-wood-light/60 mb-0.5 uppercase text-[9px] font-mono font-bold">Dine Date:</span>
                        <strong className="text-brand-charcoal">{formData.date}</strong>
                      </div>
                      <div>
                        <span className="block text-brand-wood-light/60 mb-0.5 uppercase text-[9px] font-mono font-bold">Selected Time Slot:</span>
                        <strong className="text-brand-charcoal">{formData.time} PM</strong>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs font-sans">
                      <div>
                        <span className="block text-brand-wood-light/60 mb-0.5 uppercase text-[9px] font-mono font-bold">Dining Style:</span>
                        <strong className="text-brand-charcoal uppercase">{formData.diningStyle === "floor" ? "Floor Seating" : "Dining Bench"}</strong>
                      </div>
                      <div>
                        <span className="block text-brand-wood-light/60 mb-0.5 uppercase text-[9px] font-mono font-bold">Party Head Count:</span>
                        <strong className="text-brand-charcoal">{formData.guests} Guests</strong>
                      </div>
                    </div>

                    <div className="border-t border-brand-sage/60 pt-4 text-[10px] text-brand-wood-light/80 leading-relaxed font-sans italic flex gap-2">
                      <ClipboardCheck className="w-5 h-5 text-brand-brass shrink-0" />
                      <span>
                        A detailed confirmation SMS/Email has been routed to <strong>{formData.phone}</strong>. If your coordinates or arrival schedule shifts, please notify us immediately.
                      </span>
                    </div>

                  </div>

                  <button
                    onClick={() => {
                      setIsSuccess(false);
                      setFormData({
                        name: "",
                        email: "",
                        phone: "",
                        date: "",
                        time: "",
                        guests: 2,
                        diningStyle: "bench",
                        notes: "",
                      });
                    }}
                    className="border border-brand-sage hover:border-brand-brass text-brand-charcoal font-sans text-xs px-6 py-2.5 rounded hover:bg-brand-cream transition-colors cursor-pointer"
                  >
                    Deregister & New Booking
                  </button>

                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
