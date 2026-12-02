import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type MetricCardProps = {
  title: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
  tone?: "primary" | "warm" | "success" | "violet";
};

const toneStyles = {
  primary: "bg-brand-primary/10 text-brand-primary",
  warm: "bg-brand-warm/10 text-brand-warm",
  success: "bg-success/10 text-success",
  violet: "bg-brand-violet/10 text-brand-violet",
};

export function TutorMetricCard({
  title,
  value,
  description,
  icon: Icon,
  tone = "primary",
}: MetricCardProps) {
  return (
    <Card>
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
