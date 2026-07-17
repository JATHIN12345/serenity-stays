import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Heart,
} from "lucide-react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/rooms", label: "Our Rooms" },
  { href: "/booking", label: "Book Now" },
  { href: "/contact", label: "Contact Us" },
];

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="font-[family-name:var(--font-playfair)] text-2xl mb-4">
              <span className="text-gold">Serenity</span>{" "}
              <span className="font-light">Stays</span>
            </h3>
            <p className="text-muted text-sm leading-relaxed">
              A boutique guest house where timeless elegance meets warm
              hospitality. Nestled in a serene locale, we offer an escape from
              the ordinary.
            </p>
          </div>

          <div>
            <h4 className="font-[family-name:var(--font-playfair)] text-lg text-gold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted text-sm hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-[family-name:var(--font-playfair)] text-lg text-gold mb-4">
              Reach Us
            </h4>
            <ul className="space-y-3 text-sm text-muted">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
                <span>42, Heritage Lane, Koramangala, Bangalore 560034</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-gold shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-gold shrink-0" />
                <span>hello@serenitystays.in</span>
              </li>
            </ul>
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="text-muted hover:text-gold transition-colors duration-300"
                aria-label="Website"
              >
                <Globe size={20} />
              </a>
              <a
                href="#"
                className="text-muted hover:text-gold transition-colors duration-300"
                aria-label="Reviews"
              >
                <Heart size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center">
          <p className="text-muted text-xs tracking-widest uppercase">
            &copy; {new Date().getFullYear()} Serenity Stays. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
