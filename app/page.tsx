import FooterBali from "./components/footer";
import GalleryBali from "./components/gallery-bali";
import HeroBali from "./components/hero-bali";
import BookingBali from "./components/booking-bali";
import PhilosophyBali from "./components/philosophy-bali";
import RitualsBali from "./components/rituals-bali";
import TestimonialsBali from "./components/testimonials-bali";

export default function Home() {
  return (
    <main className="bg-[#1c1917]">
      <HeroBali />
      <RitualsBali />
      <PhilosophyBali />
      <TestimonialsBali />
      <GalleryBali />
      <BookingBali />
      <FooterBali />
    </main>
  );
}
