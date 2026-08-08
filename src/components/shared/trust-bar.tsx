import { Award, Briefcase, Users } from "lucide-react";

const stats = [
  {
    icon: Briefcase,
    value: "12+",
    label: "Years in service",
    color: "text-brand-gold",
    bg: "bg-brand-gold/15",
    glow: "shadow-[0_0_20px_rgba(251,191,36,0.2)]",
  },
  {
    icon: Users,
    value: "2,500+",
    label: "Students trained",
    color: "text-brand-cyan",
    bg: "bg-brand-cyan/15",
    glow: "shadow-[0_0_20px_rgba(34,211,238,0.2)]",
  },
  {
    icon: Award,
    value: "800+",
    label: "Projects completed",
    color: "text-brand-emerald",
    bg: "bg-brand-emerald/15",
    glow: "shadow-[0_0_20px_rgba(52,211,153,0.2)]",
  },
];

export function TrustBar() {
  return (
    <section className="relative overflow-hidden border-y border-brand-indigo/20 bg-linear-to-r from-brand-navy via-brand-indigo to-brand-navy py-10 text-white">
      <div className="blueprint-grid absolute inset-0 opacity-40" />
      <div className="relative mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-transform hover:-translate-y-0.5"
          >
            <div
              className={`flex size-13 shrink-0 items-center justify-center rounded-xl ${stat.bg} ${stat.color} ${stat.glow}`}
            >
              <stat.icon className="size-6" />
            </div>
            <div>
              <p className="text-2xl font-bold gradient-text">{stat.value}</p>
              <p className="text-sm text-slate-400">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
