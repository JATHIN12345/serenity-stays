"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import RoomCard from "@/components/RoomCard";
import { rooms } from "@/data/rooms";

const types = ["All", "Standard", "Deluxe", "Suite"] as const;

export default function RoomsPage() {
  const [activeType, setActiveType] = useState<string>("All");

  const filtered =
    activeType === "All" ? rooms : rooms.filter((r) => r.type === activeType);

  return (
    <>
      {/* Page Header */}
      <section className="relative pt-32 pb-20 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">
              Our Collection
            </p>
            <h1 className="font-[family-name:var(--font-playfair)] text-5xl md:text-6xl mb-6">
              Rooms & <span className="text-gold italic">Suites</span>
            </h1>
            <p className="text-muted max-w-2xl mx-auto">
              From intimate standard rooms to our expansive suites, each space
              has been thoughtfully designed to offer a unique experience.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="px-6 md:px-12 lg:px-24 pb-8">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-4">
          {types.map((type) => (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              className={`px-6 py-2.5 text-sm tracking-widest uppercase border transition-all duration-300 ${
                activeType === type
                  ? "bg-gold text-background border-gold"
                  : "border-border text-muted hover:border-gold hover:text-gold"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </section>

      {/* Room Grid */}
      <section className="px-6 md:px-12 lg:px-24 pb-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filtered.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </motion.div>

          {filtered.length === 0 && (
            <p className="text-center text-muted py-20">
              No rooms found for this category.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
