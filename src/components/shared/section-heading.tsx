import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  /** Optional button or link shown beside the heading on wide screens. */
  action?: ReactNode;
  align?: "left" | "center";
  /** Use light text when the section sits on a dark navy band. */
  tone?: "default" | "inverse";
  className?: string;
};

/** The one heading style every section on the site uses. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  align = "left",
  tone = "default",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        !centered && action && "sm:flex-row sm:items-end sm:justify-between",
        centered && "items-center text-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", centered && "mx-auto")}>
        {eyebrow && (
          <p className={cn("section-label", tone === "inverse" && "text-brand-neon")}>
            {eyebrow}
          </p>
        )}
        <h2
          className={cn(
            "mt-3",
            tone === "inverse" ? "text-white" : "text-brand-primary",
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              "mt-4 text-body-lg",
              tone === "inverse" ? "text-white/70" : "text-muted-foreground",
            )}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
