import Link from "next/link";
import { Clock, Mail, MapPin, Phone, Zap } from "lucide-react";
import { companyLinks, siteContact } from "@/lib/site";

const footerColumns = [
  {
    title: "Learn",
    links: [
      { href: "/gate-automation", label: "Gate Automation" },
      { href: "/learn", label: "All courses" },
      { href: "/learn/register", label: "Register and pay" },
      { href: "/learn/dashboard", label: "Student dashboard" },
    ],
  },
  {
    title: "Training",
    links: [
      { href: "/training", label: "All programs" },
      { href: "/training/door-automation-certification", label: "Door automation" },
      { href: "/training/access-control-bootcamp", label: "Access control" },
    ],
  },
  {
    title: "Shop and services",
    links: [
      { href: "/products", label: "Products" },
      { href: "/consultancy", label: "Services" },
      { href: "/consultancy/quote", label: "Request a quote" },
      { href: "/consultancy/projects", label: "Project gallery" },
    ],
  },
  {
    title: "Company",
    links: companyLinks.map(({ href, label }) => ({ href, label })),
  },
];

export function Footer() {
  return (
    <footer className="footer-gradient text-white/75">
      <div className="container-page pt-16 pb-10">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          {/* Brand and contact details */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-lg bg-brand-neon text-brand-navy">
                <Zap className="size-5" aria-hidden />
              </span>
              <span className="font-heading text-lg font-extrabold text-white">
                Zana Hub
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
              Engineering courses, hands-on training, equipment, and technical
              installation for Kenyan installers and businesses.
            </p>
            <address className="mt-6 space-y-3 text-sm not-italic">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-neon" aria-hidden />
                <span>{siteContact.addressLines.join(", ")}</span>
              </p>
              <a href={siteContact.phoneHref} className="flex items-center gap-2.5 transition-colors hover:text-white">
                <Phone className="size-4 shrink-0 text-brand-neon" aria-hidden />
                {siteContact.phone}
              </a>
              <a href={siteContact.emailHref} className="flex items-center gap-2.5 transition-colors hover:text-white">
                <Mail className="size-4 shrink-0 text-brand-neon" aria-hidden />
                {siteContact.email}
              </a>
              <p className="flex items-center gap-2.5">
                <Clock className="size-4 shrink-0 text-brand-neon" aria-hidden />
                {siteContact.hours[0].days}, {siteContact.hours[0].time}
              </p>
            </address>
          </div>

          {/* Link columns */}
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-4">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-white">
                  {column.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm transition-colors hover:text-brand-neon"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Legal bar */}
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Zana Hub Engineering Ltd. All rights reserved.</p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>Registered engineering consultancy · Nairobi, Kenya</span>
            <Link href="/credits" className="transition-colors hover:text-brand-neon">
              Photo credits
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
