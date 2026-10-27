import Link from "next/link";
import { Mail, MapPin, Phone, Zap } from "lucide-react";

const footerSectionTitles: Record<string, string> = {
  learn: "Learn",
  training: "Training",
  shop: "Shop",
  technicalServices: "Technical services",
};

const footerLinks = {
  learn: [
    { href: "/learn", label: "All Courses" },
    { href: "/learn/register", label: "Register & Pay" },
    { href: "/learn/dashboard", label: "Student Dashboard" },
  ],
  training: [
    { href: "/training", label: "All Programs" },
    { href: "/training/gate-installation-workshop/enroll", label: "Enroll Now" },
  ],
  shop: [
    { href: "/products", label: "All Products" },
    { href: "/products/cart", label: "Cart" },
  ],
  technicalServices: [
    { href: "/consultancy", label: "Technical services" },
    { href: "/consultancy/quote", label: "Request Quote" },
    { href: "/consultancy/projects", label: "Project Gallery" },
  ],
};

export function Footer() {
  return (
    <footer className="footer-gradient text-brand-primary-foreground/80">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex size-9 items-center justify-center rounded-sm bg-brand-warm text-brand-navy">
                <Zap className="size-5" />
              </div>
              <span className="font-heading text-lg font-bold text-brand-primary-foreground">
                Zana Hub
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-brand-primary-foreground/65">
              Engineering knowledge, skills, products, and technical services
              for Kenyan installers and businesses.
            </p>
            <div className="mt-4 space-y-2 text-sm">
              <p className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0 text-brand-warm" />
                Nairobi, Kenya
              </p>
              <p className="flex items-center gap-2">
                <Phone className="size-4 shrink-0 text-brand-warm" />
                +254 700 000 000
              </p>
              <p className="flex items-center gap-2">
                <Mail className="size-4 shrink-0 text-brand-warm" />
                hello@zanahub.co.ke
              </p>
            </div>
          </div>

          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-warm">
                {footerSectionTitles[section] ?? section}
              </h3>
              <ul className="mt-3 space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors hover:text-brand-primary-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-brand-primary-foreground/15 pt-6 text-center text-sm text-brand-primary-foreground/50">
          © {new Date().getFullYear()} Zana Hub. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
