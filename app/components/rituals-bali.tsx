import React from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";

const RitualsBali = () => {
  // Data Dummy Layanan
  const rituals = [
    {
      id: 1,
      title: "Balinese Boreh",
      desc: "Lulur hangat rempah kuno para petani Bali untuk melancarkan peredaran darah.",
      price: "IDR 250k",
      duration: "90 Min",
    },
    {
      id: 2,
      title: "Royal Javanese",
      desc: "Pijatan lembut ala keraton dengan minyak melati dan masker bengkoang.",
      price: "IDR 300k",
      duration: "120 Min",
    },
    {
      id: 3,
      title: "Deep Tissue Ubud",
      desc: "Tekanan kuat pada titik otot untuk melepas lelah setelah seharian beraktivitas.",
      price: "IDR 280k",
      duration: "90 Min",
    },
  ];

  return (
    <section
      id="rituals"
      className="relative py-24 bg-[#1c1917] overflow-hidden scroll-mt-24"
    >
      {/* --- BACKGROUND UKIRAN BALI --- */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        {/* Gambar Ukiran Batu Paras Bali */}
        <Image
          src="https://images.unsplash.com/photo-1596520786311-53644e5d8f63?q=80&w=2070&auto=format&fit=crop"
          alt="Ukiran Bali Pattern"
          fill
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 batik-overlay opacity-[0.12] pointer-events-none"></div>

      {/* Konten */}
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Judul Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <Sparkles className="text-orange-500 animate-pulse" />
          </div>
          <h2 className="font-playfair text-4xl md:text-5xl text-orange-50 mb-6">
            Signature Rituals
          </h2>
          <div className="w-16 h-0.5 bg-orange-500 mx-auto mb-6"></div>
          <p className="text-stone-400 font-light max-w-2xl mx-auto">
            Perawatan tubuh otentik yang diwariskan turun-temurun, menggunakan
            bahan alami dari tanah Dewata.
          </p>
        </div>

        {/* Grid Card */}
        <div className="grid md:grid-cols-3 gap-8">
          {rituals.map((item) => (
            <div
              key={item.id}
              className="group relative border border-stone-800 bg-stone-900/50 p-8 hover:bg-stone-800/80 transition-all duration-500 backdrop-blur-sm"
            >
              {/* Garis Aksen Emas saat Hover */}
              <div className="absolute top-0 left-0 w-full h-1 bg-orange-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

              <div className="flex justify-between items-start mb-4">
                <h3 className="font-playfair text-2xl text-white group-hover:text-orange-200 transition-colors">
                  {item.title}
                </h3>
                <span className="text-xs font-bold text-orange-500 border border-orange-500/30 px-2 py-1 rounded">
                  {item.duration}
                </span>
              </div>

              <p className="text-stone-400 font-light text-sm leading-relaxed mb-8 min-h-[60px]">
                {item.desc}
              </p>

              <div className="flex items-center justify-between border-t border-stone-800 pt-6">
                <span className="font-playfair text-xl text-orange-400">
                  {item.price}
                </span>
                <a
                  href="#contact"
                  className="text-xs uppercase tracking-widest text-white hover:text-orange-400 transition-colors"
                >
                  Book Now &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RitualsBali;
