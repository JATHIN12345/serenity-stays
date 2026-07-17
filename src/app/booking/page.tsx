"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { motion } from "framer-motion";
import BookingForm from "@/components/BookingForm";

function BookingContent() {
  const searchParams = useSearchParams();
  const room = searchParams.get("room") || undefined;

  return <BookingForm preselectedRoom={room} />;
}

export default function BookingPage() {
  return (
    <section className="pt-32 pb-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">
            Reservations
          </p>
          <h1 className="font-[family-name:var(--font-playfair)] text-5xl md:text-6xl mb-4">
            Book Your <span className="text-gold italic">Stay</span>
          </h1>
          <p className="text-muted max-w-xl mx-auto">
            Select your preferred room, choose your dates, and we&apos;ll take care
            of the rest.
          </p>
        </motion.div>

        <Suspense
          fallback={
            <div className="text-center text-muted py-20">Loading...</div>
          }
        >
          <BookingContent />
        </Suspense>
      </div>
    </section>
  );
}
