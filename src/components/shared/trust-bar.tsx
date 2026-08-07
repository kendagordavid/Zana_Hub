import { Award, Briefcase, Users } from "lucide-react";

const stats = [
  { icon: Briefcase, value: "12+", label: "Years in service" },
  { icon: Users, value: "2,500+", label: "Students trained" },
  { icon: Award, value: "800+", label: "Projects completed" },
];

export function TrustBar() {
  return (
    <section className="border-y bg-brand-navy py-8 text-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
        {stats.map((stat) => (
          <div key={stat.label} className="flex items-center gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-brand-amber/15 text-brand-amber">
              <stat.icon className="size-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-slate-400">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
