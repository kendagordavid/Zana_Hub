import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type MetricCardProps = {
  title: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
  tone?: "cyan" | "amber" | "emerald" | "violet";
};

const toneStyles = {
  cyan: "bg-brand-cyan/10 text-brand-cyan",
  amber: "bg-brand-amber/10 text-brand-amber",
  emerald: "bg-emerald-500/10 text-emerald-600",
  violet: "bg-brand-violet/10 text-brand-violet",
};

export function TutorMetricCard({
  title,
  value,
  description,
  icon: Icon,
  tone = "cyan",
}: MetricCardProps) {
  return (
    <Card className="card-glow">
      <CardContent className="flex items-start gap-4 p-5">
        <div
          className={cn(
            "flex size-11 shrink-0 items-center justify-center rounded-xl",
            toneStyles[tone],
          )}
        >
          <Icon className="size-5" />
        </div>
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
          {description && (
            <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
