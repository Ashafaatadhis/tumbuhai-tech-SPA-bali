import React from "react";
import { Star, Quote } from "lucide-react";

const TestimonialsBali = () => {
  const reviews = [
    {
      id: 1,
      name: "Sarah Jenkins",
      from: "Australia",
      text: "I felt like I was reborn. The atmosphere is so spiritual and the Boreh ritual was unlike anything I've experienced in Seminyak. Truly magical.",
      rating: 5,
    },
    {
      id: 2,
      name: "Putu Ayu",
      from: "Denpasar",
      text: "Suksma Saraswati Spa. Terapisnya sangat sopan dan teknik pijatannya menyentuh titik-titik lelah dengan tepat. Sangat recommended untuk healing.",
      rating: 5,
    },
    {
      id: 3,
      name: "Michael Chen",
      from: "Singapore",
      text: "The silence here is golden. No traffic noise, just the sound of flowing water and gamelan. A perfect escape from the city hustle.",
      rating: 5,
    },
  ];

  return (
    <section
      id="testimonials"
      className="py-24 bg-[#1c1917] relative overflow-hidden scroll-mt-24"
    >
      {/* Hiasan Lingkaran Cahaya (Moonlight Glow) di belakang */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-900/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute inset-0 batik-overlay opacity-[0.08] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-stone-500 tracking-[0.3em] text-xs uppercase font-bold">
            Real Stories
          </span>
          <h2 className="font-playfair text-4xl text-orange-50 mt-2 mb-6">
            Whispers of Harmony
          </h2>
          {/* Garis Hiasan */}
          <div className="flex items-center justify-center gap-4 opacity-50">
            <div className="h-[1px] w-12 bg-orange-500"></div>
            <div className="h-2 w-2 rotate-45 border border-orange-500"></div>
            <div className="h-[1px] w-12 bg-orange-500"></div>
          </div>
        </div>

        {/* Grid Reviews */}
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((item) => (
            <div
              key={item.id}
              className="bg-stone-900/50 border border-stone-800 p-8 rounded-none relative group hover:border-orange-500/50 transition-colors duration-500"
            >
              {/* Ikon Kutip Besar Pudar */}
              <Quote className="absolute top-4 right-4 text-stone-800 w-12 h-12 rotate-180 group-hover:text-orange-900/50 transition-colors" />

              {/* Bintang */}
              <div className="flex text-orange-500 mb-6 gap-1">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>

              {/* Text Review */}
              <p className="text-stone-300 font-light italic leading-relaxed mb-6 text-sm">
                "{item.text}"
              </p>

              {/* User Info */}
              <div className="flex items-center gap-3 border-t border-stone-800 pt-4">
                <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center text-orange-500 font-playfair font-bold">
                  {item.name[0]}
                </div>
                <div>
                  <h4 className="text-orange-50 font-playfair tracking-wide text-sm">
                    {item.name}
                  </h4>
                  <p className="text-stone-500 text-xs uppercase tracking-wider">
                    {item.from}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsBali;
