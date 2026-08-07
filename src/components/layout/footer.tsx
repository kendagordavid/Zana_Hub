import Link from "next/link";
import { Mail, MapPin, Phone, Zap } from "lucide-react";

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
  services: [
    { href: "/consultancy", label: "Our Services" },
    { href: "/consultancy/quote", label: "Request Quote" },
    { href: "/consultancy/projects", label: "Project Gallery" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t bg-brand-navy text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex size-9 items-center justify-center rounded-lg bg-brand-amber text-brand-navy">
                <Zap className="size-5" />
              </div>
              <span className="text-lg font-bold text-white">Zana Hub</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Engineering solutions for learning, skills, and automation.
            </p>
          </div>

          {Object.entries(footerLinks).map(([key, links]) => (
            <div key={key}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white capitalize">
                {key === "shop" ? "Products" : key}
              </h3>
              <ul className="mt-4 space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 transition-colors hover:text-brand-amber"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-slate-700 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-4 text-sm text-slate-400">
            <span className="flex items-center gap-1.5">
              <Phone className="size-3.5" />
              +254 700 123 456
            </span>
            <span className="flex items-center gap-1.5">
              <Mail className="size-3.5" />
              info@zanahub.co.ke
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="size-3.5" />
              Nairobi, Kenya
            </span>
          </div>
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Zana Hub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
