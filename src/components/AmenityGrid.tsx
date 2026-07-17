"use client";

import { motion } from "framer-motion";
import {
  Wifi,
  UtensilsCrossed,
  Car,
  Waves,
  Flower2,
  ShieldCheck,
  Coffee,
  ConciergeBell,
} from "lucide-react";

const amenities = [
  { icon: Wifi, label: "High-Speed Wi-Fi" },
  { icon: UtensilsCrossed, label: "Gourmet Breakfast" },
  { icon: Car, label: "Valet Parking" },
  { icon: Waves, label: "Swimming Pool" },
  { icon: Flower2, label: "Garden Lounge" },
  { icon: ShieldCheck, label: "24/7 Security" },
  { icon: Coffee, label: "In-Room Dining" },
  { icon: ConciergeBell, label: "Concierge Service" },
];

export default function AmenityGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {amenities.map((amenity, i) => (
        <motion.div
          key={amenity.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="flex flex-col items-center gap-3 p-6 border border-border hover:border-gold/30 transition-colors duration-300 group"
        >
          <amenity.icon
            size={28}
            className="text-gold group-hover:scale-110 transition-transform duration-300"
          />
          <span className="text-sm text-muted text-center tracking-wide">
            {amenity.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
