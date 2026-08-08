import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  DoorOpen,
  GraduationCap,
  ShoppingBag,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const pillars = [
  {
    href: "/learn",
    icon: BookOpen,
    title: "Learn",
    subtitle: "Online LMS",
    description:
      "Self-paced courses in gate automation, PLC, and electrical safety with certificates.",
    className: "pillar-learn",
  },
  {
    href: "/training",
    icon: GraduationCap,
    title: "Training",
    subtitle: "Hands-on programs",
    description:
      "Instructor-led workshops and field certification for automation installers.",
    className: "pillar-training",
  },
  {
    href: "/products",
    icon: ShoppingBag,
    title: "Products",
    subtitle: "Engineering shop",
    description:
      "Gate motors, sensors, control boards, and professional installer tools.",
    className: "pillar-products",
  },
  {
    href: "/consultancy",
    icon: Wrench,
    title: "Consultancy",
    subtitle: "Technical services",
    description:
      "Installation of electric gates, automated doors, and access control systems.",
    className: "pillar-consultancy",
  },
];

export function Hero() {
  return (
    <section className="hero-gradient relative overflow-hidden text-white">
      <div className="blueprint-grid absolute inset-0 opacity-60" />
      <div className="glow-orb-cyan pointer-events-none absolute -top-32 -right-32 size-[500px] rounded-full blur-3xl" />
      <div className="glow-orb-amber pointer-events-none absolute -bottom-48 -left-32 size-[400px] rounded-full blur-3xl" />
      <div className="glow-orb-violet pointer-events-none absolute top-1/2 right-1/4 size-[300px] rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-cyan/40 bg-brand-cyan/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-cyan shadow-[0_0_20px_rgba(34,211,238,0.15)]">
            <DoorOpen className="size-3.5" />
            Engineering-oriented platform
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Engineering knowledge, skills, products, and services —{" "}
            <span className="gradient-text">in one hub.</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-300">
            From online learning to hands-on training, professional equipment,
            and expert installation services — Zana Hub is your complete
            engineering partner.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              className="btn-glow border-0 bg-linear-to-r from-brand-gold to-brand-amber font-semibold text-brand-navy hover:from-brand-amber hover:to-brand-gold"
              render={<Link href="/learn/register" />}
            >
              Register for a course
              <ArrowRight className="size-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-brand-cyan/40 bg-brand-cyan/5 text-white backdrop-blur-sm hover:border-brand-cyan hover:bg-brand-cyan/15"
              render={<Link href="/consultancy/quote" />}
            >
              Request a quote
            </Button>
          </div>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => (
            <Link key={pillar.href} href={pillar.href} className="group">
              <Card
                className={cn(
                  "h-full border-white/10 bg-white/5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[var(--pillar-color)]/50 hover:bg-white/10 hover:shadow-[0_8px_32px_rgba(0,0,0,0.3)]",
                  pillar.className,
                )}
              >
                <CardContent className="p-5">
                  <div
                    className="mb-4 inline-flex size-12 items-center justify-center rounded-xl shadow-lg transition-transform group-hover:scale-110"
                    style={{
                      background: "var(--pillar-bg)",
                      color: "var(--pillar-color)",
                      boxShadow: "0 0 20px color-mix(in srgb, var(--pillar-color) 25%, transparent)",
                    }}
                  >
                    <pillar.icon className="size-5" />
                  </div>
                  <p
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "var(--pillar-color)" }}
                  >
                    {pillar.subtitle}
                  </p>
                  <h3
                    className="mt-1 text-lg font-semibold text-white transition-colors"
                    style={{ color: "inherit" }}
                  >
                    <span className="group-hover:text-[var(--pillar-color)]">
                      {pillar.title}
                    </span>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {pillar.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
