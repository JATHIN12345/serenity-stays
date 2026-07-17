import { notFound } from "next/navigation";
import Link from "next/link";
import { rooms } from "@/data/rooms";
import { Users, Check } from "lucide-react";
import ImageGallery from "@/components/ImageGallery";

export function generateStaticParams() {
  return rooms.map((room) => ({ id: room.id }));
}

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const room = rooms.find((r) => r.id === id);

  if (!room) notFound();

  return (
    <>
      <section className="pt-28 pb-20 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted mb-8">
            <Link href="/" className="hover:text-gold transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/rooms" className="hover:text-gold transition-colors">
              Rooms
            </Link>
            <span>/</span>
            <span className="text-gold">{room.name}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <ImageGallery images={room.images} alt={room.name} />

            {/* Room Details */}
            <div>
              <div className="inline-block bg-gold/10 text-gold px-3 py-1 text-xs tracking-widest uppercase mb-4">
                {room.type}
              </div>
              <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl mb-4">
                {room.name}
              </h1>

              <div className="flex items-center gap-6 mb-6 pb-6 border-b border-border">
                <div className="flex items-center gap-2 text-muted">
                  <Users size={16} className="text-gold" />
                  <span className="text-sm">Up to {room.capacity} guests</span>
                </div>
                <div>
                  <span className="text-gold font-[family-name:var(--font-playfair)] text-3xl">
                    &#8377;{room.price.toLocaleString("en-IN")}
                  </span>
                  <span className="text-muted text-sm"> /night</span>
                </div>
              </div>

              <p className="text-muted leading-relaxed mb-8">
                {room.description}
              </p>

              {/* Amenities */}
              <h3 className="font-[family-name:var(--font-playfair)] text-xl mb-4 text-gold">
                Amenities
              </h3>
              <div className="grid grid-cols-2 gap-3 mb-10">
                {room.amenities.map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-2 text-sm text-muted"
                  >
                    <Check size={14} className="text-gold shrink-0" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>

              <Link
                href={`/booking?room=${room.id}`}
                className="inline-block w-full text-center py-4 bg-gold text-background font-semibold text-sm tracking-widest uppercase hover:bg-gold-light transition-all duration-300"
              >
                Book This Room
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
