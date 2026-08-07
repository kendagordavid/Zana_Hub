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

const pillars = [
  {
    href: "/learn",
    icon: BookOpen,
    title: "Learn",
    subtitle: "Online LMS",
    description:
      "Self-paced courses in gate automation, PLC, and electrical safety with certificates.",
    color: "text-brand-cyan",
    bg: "bg-brand-cyan/10",
  },
  {
    href: "/training",
    icon: GraduationCap,
    title: "Training",
    subtitle: "Hands-on programs",
    description:
      "Instructor-led workshops and field certification for automation installers.",
    color: "text-brand-amber",
    bg: "bg-brand-amber/10",
  },
  {
    href: "/products",
    icon: ShoppingBag,
    title: "Products",
    subtitle: "Engineering shop",
    description:
      "Gate motors, sensors, control boards, and professional installer tools.",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    href: "/consultancy",
    icon: Wrench,
    title: "Consultancy",
    subtitle: "Technical services",
    description:
      "Installation of electric gates, automated doors, and access control systems.",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
  },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-navy text-white">
      <div className="blueprint-grid absolute inset-0 opacity-50" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-brand-cyan">
            <DoorOpen className="size-3.5" />
            Engineering-oriented platform
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Engineering knowledge, skills, products, and services —{" "}
            <span className="text-brand-amber">in one hub.</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-400">
            From online learning to hands-on training, professional equipment,
            and expert installation services — Zana Hub is your complete
            engineering partner.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              className="bg-brand-amber text-brand-navy hover:bg-brand-amber/90"
              render={<Link href="/learn/register" />}
            >
              Register for a course
              <ArrowRight className="size-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-slate-600 bg-transparent text-white hover:bg-slate-800"
              render={<Link href="/consultancy/quote" />}
            >
              Request a quote
            </Button>
          </div>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => (
            <Link key={pillar.href} href={pillar.href} className="group">
              <Card className="h-full border-slate-700/50 bg-slate-800/50 transition-all hover:border-brand-amber/50 hover:bg-slate-800">
                <CardContent className="p-5">
                  <div
                    className={`mb-4 inline-flex size-11 items-center justify-center rounded-lg ${pillar.bg}`}
                  >
                    <pillar.icon className={`size-5 ${pillar.color}`} />
                  </div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    {pillar.subtitle}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-white group-hover:text-brand-amber">
                    {pillar.title}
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
