import React from "react";
import { Flower, Instagram, Facebook, Mail } from "lucide-react";

const FooterBali = () => {
  return (
    <footer className="bg-[#0c0a09] text-stone-400 py-16 border-t border-stone-800 font-sans">
      <div className="max-w-4xl mx-auto px-6 text-center space-y-12">
        {/* Logo Tengah */}
        <div className="flex flex-col items-center gap-3">
          <Flower className="text-orange-500 w-10 h-10 animate-pulse-slow" />
          <h2 className="text-3xl font-playfair font-bold text-orange-50 tracking-widest">
            SARASWATI
          </h2>
          <p className="text-xs uppercase tracking-[0.3em] text-stone-600">
            Ancient Healing Sanctuary
          </p>
        </div>

        {/* Navigasi Simpel */}
        <div className="flex flex-wrap justify-center gap-8 text-sm tracking-wider uppercase">
          <a href="#home" className="hover:text-orange-400 transition-colors">
            Home
          </a>
          <a
            href="#rituals"
            className="hover:text-orange-400 transition-colors"
          >
            Rituals
          </a>
          <a href="#about" className="hover:text-orange-400 transition-colors">
            Philosophy
          </a>
          <a href="#gallery" className="hover:text-orange-400 transition-colors">
            Gallery
          </a>
          <a
            href="#testimonials"
            className="hover:text-orange-400 transition-colors"
          >
            Reviews
          </a>
          <a href="#contact" className="hover:text-orange-400 transition-colors">
            Contact
          </a>
        </div>

        {/* Info Kontak & Social */}
        <div className="space-y-6">
          <div className="flex justify-center gap-6">
            <a
              href="#"
              className="p-3 border border-stone-800 rounded-full hover:border-orange-500 hover:text-orange-500 transition-all"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#"
              className="p-3 border border-stone-800 rounded-full hover:border-orange-500 hover:text-orange-500 transition-all"
            >
              <Facebook size={18} />
            </a>
            <a
              href="#"
              className="p-3 border border-stone-800 rounded-full hover:border-orange-500 hover:text-orange-500 transition-all"
            >
              <Mail size={18} />
            </a>
          </div>

          <div className="text-sm font-light">
            <p>Jalan Raya Ubud No. 88, Gianyar, Bali</p>
            <p>+62 812 3456 7890 | hello@saraswatispa.com</p>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-stone-900 text-xs text-stone-700">
          &copy; {new Date().getFullYear()} Saraswati Spa Bali. All Rights
          Reserved.
        </div>
      </div>
    </footer>
  );
};

export default FooterBali;
