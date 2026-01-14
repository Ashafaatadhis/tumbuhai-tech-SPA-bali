import React from "react";
import { Flower, Phone, Mail, MapPin, Sparkles } from "lucide-react";

const BookingBali = () => {
  return (
    <section
      id="contact"
      className="relative py-24 bg-[#1c1917] overflow-hidden scroll-mt-24"
    >
      <div className="absolute inset-0 batik-overlay opacity-[0.1] pointer-events-none"></div>
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/40 to-transparent pointer-events-none"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left content */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 text-orange-400">
            <Sparkles size={18} />
            <span className="tracking-[0.3em] uppercase text-xs font-bold">
              Reservation
            </span>
          </div>
          <h2 className="font-playfair text-4xl md:text-5xl text-orange-50 leading-tight">
            Book Your <br />
            <span className="italic text-stone-400">Balinese Ritual</span>
          </h2>
          <p className="text-stone-300 font-light leading-relaxed text-lg">
            Nikmati ruang privat yang hening, musik gamelan lembut, serta aroma
            rempah dan bunga yang menenangkan. Kami siap menyiapkan ritual
            terbaik untuk Anda.
          </p>

          <div className="grid gap-4 text-sm text-stone-300">
            <div className="flex items-center gap-3">
              <MapPin className="text-orange-400" size={16} />
              <span>Jalan Raya Ubud No. 88, Gianyar, Bali</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="text-orange-400" size={16} />
              <span>+62 812 3456 7890 (09.00 - 21.00)</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="text-orange-400" size={16} />
              <span>hello@saraswatispa.com</span>
            </div>
          </div>
        </div>

        {/* Right card */}
        <div className="relative border border-stone-800 bg-stone-900/60 p-10 backdrop-blur-sm">
          <div className="absolute -top-6 -right-6">
            <Flower className="text-orange-500/20 w-20 h-20" />
          </div>
          <h3 className="font-playfair text-2xl text-orange-50 mb-4">
            Private Healing Session
          </h3>
          <p className="text-stone-400 font-light mb-8">
            Pilih waktu favorit Anda dan biarkan kami menyiapkan wewangian
            khusus sesuai suasana hati.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://wa.me/6281234567890?text=Halo%20Saraswati%20Spa,%20saya%20ingin%20booking%20ritual."
              className="px-6 py-3 text-center border border-orange-400 text-orange-300 hover:bg-orange-500 hover:text-[#1c1917] transition-all uppercase tracking-widest text-xs font-bold"
            >
              Book via WhatsApp
            </a>
            <a
              href="mailto:hello@saraswatispa.com"
              className="px-6 py-3 text-center border border-stone-700 text-stone-300 hover:border-orange-400 hover:text-orange-300 transition-all uppercase tracking-widest text-xs font-bold"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingBali;
