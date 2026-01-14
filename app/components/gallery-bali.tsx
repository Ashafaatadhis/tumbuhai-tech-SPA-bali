import React from "react";
import Image from "next/image";

const GalleryBali = () => {
  // Data Gambar (URL Unsplash)
  const images = [
    {
      src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1000&auto=format&fit=crop",
      alt: "Flower Bath",
      className: "md:col-span-2 md:row-span-2 h-[400px]", // Gambar Besar Utama
    },
    {
      src: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=800&auto=format&fit=crop",
      alt: "Massage Therapy",
      className: "md:col-span-1 md:row-span-1 h-[200px]",
    },
    {
      src: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=800&auto=format&fit=crop",
      alt: "Aromatherapy Oil",
      className: "md:col-span-1 md:row-span-1 h-[200px]",
    },
    {
      src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800&auto=format&fit=crop",
      alt: "Spa Interior",
      className: "md:col-span-1 md:row-span-2 h-[400px]", // Gambar Tinggi Vertikal
    },
    {
      src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800&auto=format&fit=crop",
      alt: "Facial Treatment",
      className: "md:col-span-1 md:row-span-1 h-[200px]",
    },
  ];

  return (
    <section
      id="gallery"
      className="py-24 bg-[#1c1917] relative border-t border-stone-800 scroll-mt-24"
    >
      <div className="absolute inset-0 batik-overlay opacity-[0.07] pointer-events-none"></div>
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <span className="text-orange-500 tracking-widest text-xs uppercase font-bold block mb-2">
              Visual Journey
            </span>
            <h2 className="font-playfair text-4xl md:text-5xl text-orange-50">
              A Glimpse of Paradise
            </h2>
          </div>

          <button className="text-stone-400 hover:text-orange-400 border-b border-stone-600 hover:border-orange-400 pb-1 transition-all text-sm uppercase tracking-wider">
            View Full Gallery
          </button>
        </div>

        {/* Grid Gallery (Masonry Style) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {images.map((img, idx) => (
            <div
              key={idx}
              className={`relative rounded-sm overflow-hidden group ${img.className}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Overlay Hitam saat Hover */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500"></div>

              {/* Text Label (Muncul saat Hover) */}
              <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-2 group-hover:translate-y-0">
                <span className="text-white font-playfair text-lg italic">
                  {img.alt}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GalleryBali;
