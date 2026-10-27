import { Award, Briefcase, Users } from "lucide-react";
import { CountUp } from "@/components/shared/count-up";

const stats = [
  { icon: Briefcase, value: 12, label: "Years in service" },
  { icon: Users, value: 2500, label: "Students trained" },
  { icon: Award, value: 800, label: "Projects completed" },
];

export function TrustBar() {
  return (
    <section
      aria-label="Platform statistics"
      className="border-b border-border bg-brand-primary py-6 text-brand-primary-foreground"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="max-w-xs text-sm leading-relaxed text-brand-primary-foreground/80">
          Trusted by installers, estate managers, and training partners across
          East Africa since 2012.
        </p>
        <dl className="flex flex-wrap gap-x-10 gap-y-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-3">
              <stat.icon
                className="size-4 shrink-0 text-brand-warm"
                aria-hidden
              />
              <div>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-xl font-bold tabular-nums">
                  <CountUp to={stat.value} suffix="+" />
                </dd>
                <dd className="text-caption text-brand-primary-foreground/70">
                  {stat.label}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
