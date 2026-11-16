import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { PageHero } from "@/components/shared/page-hero";
import { siteContact } from "@/lib/site";

export const metadata = {
  title: "Contact Us",
  description:
    "Call, WhatsApp, email, or visit Zana Hub in Industrial Area, Nairobi for courses, training, products, and installations.",
};

/* Quick ways to reach the team, shown as cards beside the form */
const channels = [
  { icon: Phone, label: "Call us", value: siteContact.phone, href: siteContact.phoneHref },
  { icon: MessageCircle, label: "WhatsApp", value: "Chat with our team", href: siteContact.whatsappHref },
  { icon: Mail, label: "Email", value: siteContact.email, href: siteContact.emailHref },
];

// Google Maps embed: needs no API key and works on low-end phones without WebGL.
const mapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(siteContact.mapQuery)}&z=15&output=embed`;
const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteContact.mapQuery)}`;

export default function ContactPage() {
  return (
    <>
      {/* ---- Page header ---- */}
      <PageHero
        eyebrow="Contact"
        title="Let’s talk about your project"
        description="Questions about a course, a workshop seat, a product order, or an installation? Send a message and an engineer will get back to you within one working day."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="section-y pt-12 lg:pt-16">
        <div className="container-page grid gap-8 lg:grid-cols-[1.35fr_1fr]">
          {/* ---- Contact form ---- */}
          <div className="rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-md)] sm:p-10">
            <h2 className="text-2xl text-brand-primary">Send us a message</h2>
            <p className="mt-2 mb-8 text-muted-foreground">
              Fields marked optional can be left blank.
            </p>
            <ContactForm />
          </div>

          {/* ---- Direct contact, hours, and location ---- */}
          <aside className="space-y-6">
            <ul className="grid gap-3">
              {channels.map((channel) => (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    className="card-lift group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-sm)]"
                    {...(channel.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-brand-primary">
                      <channel.icon className="size-5" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm text-muted-foreground">{channel.label}</span>
                      <span className="block truncate font-semibold text-brand-primary">{channel.value}</span>
                    </span>
                    <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>

            <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-sm)]">
              <h2 className="flex items-center gap-2 font-sans text-base font-semibold text-brand-primary">
                <Clock className="size-5 text-brand-primary" aria-hidden />
                Office hours
              </h2>
              <dl className="mt-4 space-y-2.5 text-sm">
                {siteContact.hours.map((row) => (
                  <div key={row.days} className="flex justify-between gap-4 border-b border-border pb-2.5 last:border-0 last:pb-0">
                    <dt className="text-muted-foreground">{row.days}</dt>
                    <dd className="text-right font-medium">{row.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-sm)]">
              <iframe
                title="Map showing the Zana Hub office in Industrial Area, Nairobi"
                src={mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-56 w-full border-0"
              />
              <div className="flex items-start justify-between gap-4 p-5">
                <address className="flex items-start gap-2.5 text-sm not-italic">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-brand-primary" aria-hidden />
                  <span>
                    {siteContact.addressLines.map((line) => (
                      <span key={line} className="block">{line}</span>
                    ))}
                  </span>
                </address>
                <Link
                  href={mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 text-sm font-semibold text-brand-primary hover:underline"
                >
                  Directions
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
