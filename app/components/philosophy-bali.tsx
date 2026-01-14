import React from "react";
import Image from "next/image";
import { Flower } from "lucide-react";

const PhilosophyBali = () => {
  return (
    <section
      id="about"
      className="relative py-24 bg-[#1c1917] text-white overflow-hidden scroll-mt-24"
    >
      <div className="absolute inset-0 batik-overlay opacity-[0.08] pointer-events-none"></div>
      <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* KOLOM KIRI: GAMBAR CANDI (ARCH) */}
        <div className="relative h-[500px] md:h-[600px] w-full">
          {/* Frame Garis Emas Tipis */}
          <div className="absolute top-4 left-4 w-full h-full border border-orange-500/30 rounded-t-full z-0"></div>

          {/* Gambar Utama dengan bentuk Lengkung (Candi) */}
          <div className="relative h-full w-full rounded-t-full overflow-hidden z-10 shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=1887&auto=format&fit=crop"
              alt="Balinese Woman Offering"
              fill
              className="object-cover hover:scale-105 transition-transform duration-1000"
            />

            {/* Overlay Gradasi Bawah Gambar */}
            <div className="absolute bottom-0 w-full h-1/3 bg-gradient-to-t from-[#1c1917] to-transparent"></div>
          </div>
        </div>

        {/* KOLOM KANAN: TEKS FILOSOFI */}
        <div className="space-y-8 relative">
          {/* Hiasan Bunga Background (Samar) */}
          <Flower className="absolute -top-10 -right-10 text-orange-500/5 w-64 h-64 rotate-12" />

          <div className="space-y-4 relative z-10">
            <span className="text-orange-400 tracking-[0.2em] text-sm uppercase font-bold">
              Om Swastiastu
            </span>
            <h2 className="font-playfair text-4xl md:text-5xl text-orange-50 leading-tight">
              Keseimbangan <br />
              <span className="italic text-stone-400">Tri Hita Karana</span>
            </h2>
          </div>

          <p className="text-stone-300 font-light leading-relaxed text-lg">
            Di Saraswati Spa, kami percaya bahwa kecantikan sejati terpancar
            dari keseimbangan antara jiwa (Atma), tubuh (Angga), dan alam
            semesta (Buana).
          </p>

          <p className="text-stone-400 font-light leading-relaxed">
            Setiap terapis kami dilatih tidak hanya dalam teknik pijat, tetapi
            juga dalam etika pelayanan yang tulus dari hati. Menggunakan
            rempah-rempah alami pilihan yang dipetik dari tanah subur Bali.
          </p>

          {/* List Keunggulan */}
          <ul className="space-y-4 mt-4">
            <li className="flex items-center gap-4">
              <div className="p-2 border border-orange-500/50 rounded-full text-orange-400">
                <Flower size={16} />
              </div>
              <span className="text-stone-300 font-playfair tracking-wide">
                Bahan Organik Murni
              </span>
            </li>
            <li className="flex items-center gap-4">
              <div className="p-2 border border-orange-500/50 rounded-full text-orange-400">
                <Flower size={16} />
              </div>
              <span className="text-stone-300 font-playfair tracking-wide">
                Terapis Asli Bali
              </span>
            </li>
          </ul>

          {/* Tanda Tangan / Quote */}
          <div className="pt-8 border-t border-stone-800">
            <p className="font-playfair italic text-xl text-orange-200">
              "We heal not just the body, but the spirit within."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhilosophyBali;
