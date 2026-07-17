"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Users } from "lucide-react";
import type { Room } from "@/data/rooms";

export default function RoomCard({ room }: { room: Room }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group bg-card border border-border overflow-hidden"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={room.images[0]}
          alt={room.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute top-4 right-4 bg-gold/90 text-background px-3 py-1 text-xs tracking-widest uppercase font-semibold">
          {room.type}
        </div>
      </div>

      <div className="p-6">
        <h3 className="font-[family-name:var(--font-playfair)] text-xl mb-2">
          {room.name}
        </h3>
        <p className="text-muted text-sm leading-relaxed mb-4">
          {room.shortDescription}
        </p>

        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 text-muted text-sm">
            <Users size={14} className="text-gold" />
            <span>Up to {room.capacity} guests</span>
          </div>
          <div className="text-right">
            <span className="text-gold font-[family-name:var(--font-playfair)] text-2xl">
              &#8377;{room.price.toLocaleString("en-IN")}
            </span>
            <span className="text-muted text-xs block">/night</span>
          </div>
        </div>

        <Link
          href={`/rooms/${room.id}`}
          className="block text-center py-3 border border-gold/30 text-gold text-sm tracking-widest uppercase hover:bg-gold hover:text-background transition-all duration-300"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
}
