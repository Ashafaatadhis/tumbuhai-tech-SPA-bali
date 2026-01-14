"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Flower } from "lucide-react";
import Image from "next/image"; // Import komponen Image Next.js

const HeroBali = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen font-sans text-white bg-stone-900">
      {/* --- NAVBAR --- */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#1c1917]/90 shadow-xl py-4 backdrop-blur-md"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Flower className="text-orange-400" size={28} />
            <span className="text-2xl font-playfair font-bold tracking-widest text-orange-50">
              SARASWATI
            </span>
          </div>

          {/* Menu Desktop */}
          <div className="hidden md:flex items-center gap-8 text-sm tracking-widest uppercase font-light">
            <a href="#home" className="hover:text-orange-400 transition-colors">
              Home
            </a>
            <a
              href="#rituals"
              className="hover:text-orange-400 transition-colors"
            >
              Rituals
            </a>
            <a
              href="#about"
              className="hover:text-orange-400 transition-colors"
            >
              Philosophy
            </a>
            <a
              href="#gallery"
              className="hover:text-orange-400 transition-colors"
            >
              Gallery
            </a>
            <a
              href="#testimonials"
              className="hover:text-orange-400 transition-colors"
            >
              Reviews
            </a>
            <a
              href="#contact"
              className="px-6 py-2 border border-orange-400 text-orange-400 hover:bg-orange-400 hover:text-[#1c1917] transition-all duration-300"
            >
              Book Now
            </a>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-orange-50"
            aria-expanded={isMenuOpen}
            aria-controls="site-menu"
            aria-label="Toggle navigation"
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div
            id="site-menu"
            className="absolute top-full left-0 w-full bg-[#1c1917] border-t border-stone-800 p-6 flex flex-col gap-4 md:hidden"
          >
            <a
              href="#home"
              className="text-stone-300 hover:text-orange-400"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </a>
            <a
              href="#rituals"
              className="text-stone-300 hover:text-orange-400"
              onClick={() => setIsMenuOpen(false)}
            >
              Rituals
            </a>
            <a
              href="#about"
              className="text-stone-300 hover:text-orange-400"
              onClick={() => setIsMenuOpen(false)}
            >
              Philosophy
            </a>
            <a
              href="#gallery"
              className="text-stone-300 hover:text-orange-400"
              onClick={() => setIsMenuOpen(false)}
            >
              Gallery
            </a>
            <a
              href="#testimonials"
              className="text-stone-300 hover:text-orange-400"
              onClick={() => setIsMenuOpen(false)}
            >
              Reviews
            </a>
            <a
              href="#contact"
              className="text-stone-300 hover:text-orange-400"
              onClick={() => setIsMenuOpen(false)}
            >
              Book Now
            </a>
          </div>
        )}
      </nav>

      {/* --- HERO SECTION --- */}
      <section
        id="home"
        className="relative h-screen flex items-center justify-center overflow-hidden scroll-mt-24"
      >
        {/* 1. GAMBAR BACKGROUND (Fixed) */}
        {/* Menggunakan Next Image supaya lebih reliable */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=2070&auto=format&fit=crop"
            alt="Balinese Spa Atmosphere"
            fill
            className="object-cover"
            priority // Prioritas loading supaya cepat muncul
          />
          {/* 2. OVERLAY HITAM (Supaya tulisan terbaca, tapi jangan terlalu tebal) */}
          <div className="absolute inset-0 bg-black/40 mix-blend-multiply"></div>
          {/* 3. BATIK OVERLAY */}
          <div className="absolute inset-0 batik-overlay opacity-[0.18]"></div>
        </div>

        {/* 3. KONTEN TENGAH */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-10">
          <p className="text-orange-300 tracking-[0.3em] text-sm md:text-base uppercase mb-4 animate-fade-in">
            The Soul of Bali
          </p>

          <h1 className="font-playfair text-5xl md:text-7xl lg:text-8xl leading-tight mb-8 text-orange-50 drop-shadow-2xl">
            Ancient Healing <br />
            <span className="italic font-light text-white/90">Sanctuary</span>
          </h1>

          <div className="w-24 h-1 bg-orange-500 mx-auto mb-10 shadow-[0_0_15px_rgba(249,115,22,0.5)]"></div>

          <p className="font-light text-lg md:text-xl text-stone-100 max-w-2xl mx-auto mb-10 leading-relaxed drop-shadow-md">
            Rasakan sentuhan tradisi luhur Bali yang menyucikan jiwa dan raga.
            Kembalikan keseimbangan alami Anda.
          </p>

          <a
            href="#rituals"
            className="px-10 py-4 border border-white/50 text-white hover:bg-orange-600 hover:border-orange-600 hover:text-white transition-all duration-300 uppercase tracking-widest text-sm font-bold backdrop-blur-sm inline-flex"
          >
            Discover Rituals
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/70 animate-bounce flex flex-col items-center gap-2 z-10">
          <span className="text-[10px] tracking-widest uppercase">
            Scroll Down
          </span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
        </div>

        {/* --- TAMBAHKAN INI UNTUK GRADASI --- */}
        <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-[#1c1917] to-transparent z-20"></div>
      </section>
    </div>
  );
};

export default HeroBali;
