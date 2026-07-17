import HeroSection from "@/components/HeroSection";
import SectionWrapper from "@/components/SectionWrapper";
import RoomCard from "@/components/RoomCard";
import AmenityGrid from "@/components/AmenityGrid";
import TestimonialSlider from "@/components/TestimonialSlider";
import { rooms } from "@/data/rooms";
import Link from "next/link";

const featuredRooms = rooms.filter((r) => r.featured);

export default function Home() {
  return (
    <>
      <HeroSection />

      {/* About Section */}
      <SectionWrapper>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">
              Our Story
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl mb-6 leading-tight">
              A Legacy of <br />
              <span className="text-gold italic">Gracious</span> Hospitality
            </h2>
            <p className="text-muted leading-relaxed mb-4">
              Tucked away in a quiet corner of Bangalore, Serenity Stays is a
              lovingly restored heritage home turned boutique guest house. Every
              room tells a story — of handpicked antiques, locally sourced
              textiles, and the quiet luxury of thoughtful details.
            </p>
            <p className="text-muted leading-relaxed mb-8">
              Whether you&apos;re here for a weekend escape, a celebration, or simply
              to slow down, our doors are always open. Join us for
              home-cooked breakfasts, evenings in the garden, and the kind
              of warmth that turns guests into family.
            </p>
            <Link
              href="/rooms"
              className="inline-block px-8 py-3 border border-gold text-gold text-sm tracking-widest uppercase hover:bg-gold hover:text-background transition-all duration-300"
            >
              Discover Our Rooms
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img
                src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&q=80"
                alt="Guest house interior"
                className="w-full h-48 object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80"
                alt="Guest house exterior"
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="mt-8 space-y-4">
              <img
                src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&q=80"
                alt="Guest house garden"
                className="w-full h-64 object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400&q=80"
                alt="Luxury room"
                className="w-full h-48 object-cover"
              />
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Featured Rooms */}
      <SectionWrapper className="bg-card/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">
              Accommodations
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl mb-4">
              Featured <span className="text-gold italic">Rooms</span>
            </h2>
            <p className="text-muted max-w-xl mx-auto">
              Each room has been curated with care — blending heritage charm
              with modern comforts for an unforgettable stay.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredRooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/rooms"
              className="inline-block px-10 py-4 bg-gold text-background font-semibold text-sm tracking-widest uppercase hover:bg-gold-light transition-all duration-300"
            >
              View All Rooms
            </Link>
          </div>
        </div>
      </SectionWrapper>

      {/* Amenities */}
      <SectionWrapper>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">
              What We Offer
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl mb-4">
              Guest <span className="text-gold italic">Amenities</span>
            </h2>
            <p className="text-muted max-w-xl mx-auto">
              From gourmet dining to poolside relaxation, every detail is
              designed for your comfort.
            </p>
          </div>
          <AmenityGrid />
        </div>
      </SectionWrapper>

      {/* Testimonials */}
      <SectionWrapper className="bg-card/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">
              Guest Experiences
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl mb-4">
              What Our Guests <span className="text-gold italic">Say</span>
            </h2>
          </div>
          <TestimonialSlider />
        </div>
      </SectionWrapper>

      {/* CTA Banner */}
      <SectionWrapper>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl mb-6">
            Ready for an{" "}
            <span className="text-gold italic">Unforgettable</span> Stay?
          </h2>
          <p className="text-muted mb-10 max-w-2xl mx-auto">
            Book your retreat today and experience the perfect blend of luxury,
            comfort, and warm hospitality that defines Serenity Stays.
          </p>
          <Link
            href="/booking"
            className="inline-block px-12 py-4 bg-gold text-background font-semibold text-sm tracking-widest uppercase hover:bg-gold-light transition-all duration-300"
          >
            Reserve Your Room
          </Link>
        </div>
      </SectionWrapper>
    </>
  );
}
