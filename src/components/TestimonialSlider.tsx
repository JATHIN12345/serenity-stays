"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { testimonials } from "@/data/rooms";

export default function TestimonialSlider() {
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () =>
    setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  const t = testimonials[current];

  return (
    <div className="relative max-w-3xl mx-auto text-center">
      <Quote size={48} className="text-gold/20 mx-auto mb-6" />

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.4 }}
        >
          <p className="font-[family-name:var(--font-playfair)] text-xl md:text-2xl italic text-foreground/90 leading-relaxed mb-8">
            &ldquo;{t.text}&rdquo;
          </p>

          <div className="flex justify-center gap-1 mb-4">
            {Array.from({ length: t.rating }).map((_, i) => (
              <Star
                key={i}
                size={16}
                className="text-gold fill-gold"
              />
            ))}
          </div>

          <p className="text-gold font-semibold tracking-wide">{t.name}</p>
          <p className="text-muted text-sm">{t.location}</p>
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-center gap-4 mt-10">
        <button
          onClick={prev}
          className="w-10 h-10 border border-border flex items-center justify-center text-muted hover:text-gold hover:border-gold transition-all duration-300"
          aria-label="Previous testimonial"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={next}
          className="w-10 h-10 border border-border flex items-center justify-center text-muted hover:text-gold hover:border-gold transition-all duration-300"
          aria-label="Next testimonial"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
