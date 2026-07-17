"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  User,
  FileText,
  ChevronRight,
  ChevronLeft,
  Check,
} from "lucide-react";
import { rooms } from "@/data/rooms";

const steps = [
  { label: "Dates & Room", icon: Calendar },
  { label: "Guest Details", icon: User },
  { label: "Review", icon: FileText },
];

export default function BookingForm({
  preselectedRoom,
}: {
  preselectedRoom?: string;
}) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    room: preselectedRoom || "",
    checkIn: "",
    checkOut: "",
    guests: "2",
    name: "",
    email: "",
    phone: "",
    requests: "",
  });

  const selectedRoom = rooms.find((r) => r.id === form.room);

  const nights =
    form.checkIn && form.checkOut
      ? Math.max(
          1,
          Math.ceil(
            (new Date(form.checkOut).getTime() -
              new Date(form.checkIn).getTime()) /
              (1000 * 60 * 60 * 24)
          )
        )
      : 0;

  const subtotal = selectedRoom ? selectedRoom.price * nights : 0;
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + tax;

  const update = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const canProceed = () => {
    if (step === 0) return form.room && form.checkIn && form.checkOut && nights > 0;
    if (step === 1) return form.name && form.email && form.phone;
    return true;
  };

  return (
    <div>
      {/* Step Indicator */}
      <div className="flex items-center justify-center mb-12">
        {steps.map((s, i) => (
          <div key={s.label} className="flex items-center">
            <div
              className={`flex items-center gap-2 px-4 py-2 text-sm transition-all duration-300 ${
                i === step
                  ? "text-gold"
                  : i < step
                  ? "text-gold/60"
                  : "text-muted"
              }`}
            >
              <div
                className={`w-8 h-8 flex items-center justify-center border transition-all duration-300 ${
                  i <= step ? "border-gold" : "border-border"
                }`}
              >
                {i < step ? (
                  <Check size={14} />
                ) : (
                  <s.icon size={14} />
                )}
              </div>
              <span className="hidden sm:inline tracking-wider uppercase text-xs">
                {s.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`w-12 h-px transition-all duration-300 ${
                  i < step ? "bg-gold" : "bg-border"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {step === 0 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm text-muted mb-2 tracking-wider uppercase">
                  Select Room
                </label>
                <select
                  value={form.room}
                  onChange={(e) => update("room", e.target.value)}
                  className="w-full bg-card border border-border px-4 py-3 text-foreground focus:border-gold focus:outline-none transition-colors"
                >
                  <option value="">Choose a room...</option>
                  {rooms.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} — ₹{r.price.toLocaleString("en-IN")}/night
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-muted mb-2 tracking-wider uppercase">
                    Check-in Date
                  </label>
                  <input
                    type="date"
                    value={form.checkIn}
                    onChange={(e) => update("checkIn", e.target.value)}
                    className="w-full bg-card border border-border px-4 py-3 text-foreground focus:border-gold focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted mb-2 tracking-wider uppercase">
                    Check-out Date
                  </label>
                  <input
                    type="date"
                    value={form.checkOut}
                    min={form.checkIn}
                    onChange={(e) => update("checkOut", e.target.value)}
                    className="w-full bg-card border border-border px-4 py-3 text-foreground focus:border-gold focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-muted mb-2 tracking-wider uppercase">
                  Number of Guests
                </label>
                <select
                  value={form.guests}
                  onChange={(e) => update("guests", e.target.value)}
                  className="w-full bg-card border border-border px-4 py-3 text-foreground focus:border-gold focus:outline-none transition-colors"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>
              </div>

              {selectedRoom && nights > 0 && (
                <div className="bg-card border border-border p-6 mt-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted">
                      {selectedRoom.name} × {nights} night{nights > 1 ? "s" : ""}
                    </span>
                    <span>₹{subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-3">
                    <span className="text-muted">GST (18%)</span>
                    <span>₹{tax.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between border-t border-border pt-3 font-semibold">
                    <span className="text-gold">Total</span>
                    <span className="text-gold font-[family-name:var(--font-playfair)] text-xl">
                      ₹{total.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm text-muted mb-2 tracking-wider uppercase">
                  Full Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full bg-card border border-border px-4 py-3 text-foreground placeholder:text-muted/50 focus:border-gold focus:outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-muted mb-2 tracking-wider uppercase">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="your@email.com"
                    className="w-full bg-card border border-border px-4 py-3 text-foreground placeholder:text-muted/50 focus:border-gold focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted mb-2 tracking-wider uppercase">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-card border border-border px-4 py-3 text-foreground placeholder:text-muted/50 focus:border-gold focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-muted mb-2 tracking-wider uppercase">
                  Special Requests (Optional)
                </label>
                <textarea
                  value={form.requests}
                  onChange={(e) => update("requests", e.target.value)}
                  placeholder="Any special requirements or preferences..."
                  rows={4}
                  className="w-full bg-card border border-border px-4 py-3 text-foreground placeholder:text-muted/50 focus:border-gold focus:outline-none transition-colors resize-none"
                />
              </div>
            </div>
          )}

          {step === 2 && selectedRoom && (
            <div className="space-y-6">
              <div className="bg-card border border-border p-8">
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl text-gold mb-6">
                  Booking Summary
                </h3>

                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Room</span>
                    <span>{selectedRoom.name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Check-in</span>
                    <span>
                      {new Date(form.checkIn).toLocaleDateString("en-IN", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Check-out</span>
                    <span>
                      {new Date(form.checkOut).toLocaleDateString("en-IN", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Duration</span>
                    <span>
                      {nights} night{nights > 1 ? "s" : ""}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Guests</span>
                    <span>{form.guests}</span>
                  </div>

                  <div className="border-t border-border pt-4 mt-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted">Guest Name</span>
                      <span>{form.name}</span>
                    </div>
                    <div className="flex justify-between text-sm mt-2">
                      <span className="text-muted">Email</span>
                      <span>{form.email}</span>
                    </div>
                    <div className="flex justify-between text-sm mt-2">
                      <span className="text-muted">Phone</span>
                      <span>{form.phone}</span>
                    </div>
                    {form.requests && (
                      <div className="mt-4">
                        <span className="text-muted text-sm">
                          Special Requests:
                        </span>
                        <p className="text-sm mt-1">{form.requests}</p>
                      </div>
                    )}
                  </div>

                  <div className="border-t border-border pt-4 mt-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted">
                        ₹{selectedRoom.price.toLocaleString("en-IN")} × {nights}{" "}
                        night{nights > 1 ? "s" : ""}
                      </span>
                      <span>₹{subtotal.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between text-sm mb-3">
                      <span className="text-muted">GST (18%)</span>
                      <span>₹{tax.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between text-lg font-semibold pt-3 border-t border-border">
                      <span className="text-gold">Total Amount</span>
                      <span className="text-gold font-[family-name:var(--font-playfair)] text-2xl">
                        ₹{total.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-10">
        <button
          onClick={() => setStep((s) => s - 1)}
          disabled={step === 0}
          className={`flex items-center gap-2 px-6 py-3 border text-sm tracking-widest uppercase transition-all duration-300 ${
            step === 0
              ? "border-border text-muted cursor-not-allowed"
              : "border-border text-foreground hover:border-gold hover:text-gold"
          }`}
        >
          <ChevronLeft size={16} />
          Back
        </button>

        {step < 2 ? (
          <button
            onClick={() => setStep((s) => s + 1)}
            disabled={!canProceed()}
            className={`flex items-center gap-2 px-6 py-3 text-sm tracking-widest uppercase transition-all duration-300 ${
              canProceed()
                ? "bg-gold text-background hover:bg-gold-light"
                : "bg-border text-muted cursor-not-allowed"
            }`}
          >
            Next
            <ChevronRight size={16} />
          </button>
        ) : (
          <button
            className="flex items-center gap-2 px-8 py-3 bg-gold text-background font-semibold text-sm tracking-widest uppercase hover:bg-gold-light transition-all duration-300"
            onClick={() =>
              alert(
                "Payment gateway (Razorpay) will be connected in Phase 2!"
              )
            }
          >
            Proceed to Payment
            <ChevronRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
