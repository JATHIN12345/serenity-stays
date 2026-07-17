"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";

const contactInfo = [
  {
    icon: MapPin,
    label: "Address",
    value: "42, Heritage Lane, Koramangala, Bangalore 560034",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 98765 43210",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@serenitystays.in",
  },
  {
    icon: Clock,
    label: "Front Desk",
    value: "24 hours, 7 days a week",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="pt-32 pb-20 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">
              Get in Touch
            </p>
            <h1 className="font-[family-name:var(--font-playfair)] text-5xl md:text-6xl mb-4">
              Contact <span className="text-gold italic">Us</span>
            </h1>
            <p className="text-muted max-w-xl mx-auto">
              Have a question or want to make a special arrangement? We&apos;d love
              to hear from you.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <form
                className="space-y-6"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert(
                    "Contact form submission will be connected in Phase 2!"
                  );
                }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-muted mb-2 tracking-wider uppercase">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full bg-card border border-border px-4 py-3 text-foreground placeholder:text-muted/50 focus:border-gold focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-muted mb-2 tracking-wider uppercase">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="your@email.com"
                      className="w-full bg-card border border-border px-4 py-3 text-foreground placeholder:text-muted/50 focus:border-gold focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-muted mb-2 tracking-wider uppercase">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="How can we help?"
                    className="w-full bg-card border border-border px-4 py-3 text-foreground placeholder:text-muted/50 focus:border-gold focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm text-muted mb-2 tracking-wider uppercase">
                    Message
                  </label>
                  <textarea
                    required
                    rows={6}
                    placeholder="Tell us more..."
                    className="w-full bg-card border border-border px-4 py-3 text-foreground placeholder:text-muted/50 focus:border-gold focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="flex items-center gap-2 px-8 py-3 bg-gold text-background font-semibold text-sm tracking-widest uppercase hover:bg-gold-light transition-all duration-300"
                >
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            </motion.div>

            {/* Contact Info & Map */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-8"
            >
              {contactInfo.map((info) => (
                <div key={info.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-gold/30 flex items-center justify-center shrink-0">
                    <info.icon size={18} className="text-gold" />
                  </div>
                  <div>
                    <p className="text-sm text-gold tracking-wider uppercase mb-1">
                      {info.label}
                    </p>
                    <p className="text-muted text-sm">{info.value}</p>
                  </div>
                </div>
              ))}

              {/* Map Placeholder */}
              <div className="mt-8 border border-border h-64 flex items-center justify-center bg-card">
                <div className="text-center">
                  <MapPin size={32} className="text-gold/30 mx-auto mb-3" />
                  <p className="text-muted text-sm">
                    Interactive map will be embedded here
                  </p>
                  <p className="text-muted/50 text-xs mt-1">
                    Google Maps integration — Phase 2
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
