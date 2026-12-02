import { Badge } from "@/components/ui/badge";
import {
  getContentTypeLabel,
  getStatusLabel,
} from "@/lib/tutor-content";
import type { ContentStatus, ContentType } from "@/types/tutor-content";
import { cn } from "@/lib/utils";

const statusStyles: Record<ContentStatus, string> = {
  draft: "border-border bg-muted text-muted-foreground",
  "in-review": "border-brand-primary/30 bg-accent text-accent-foreground",
  published: "border-success/30 bg-success/10 text-success",
  "needs-changes": "border-warning/30 bg-warning/10 text-warning",
};

const typeStyles: Record<ContentType, string> = {
  "lms-lesson": "border-brand-primary/30 bg-brand-primary/10 text-brand-primary",
  "training-resource": "border-brand-warm/30 bg-brand-warm/10 text-brand-secondary",
  announcement: "border-brand-violet/30 bg-brand-violet/10 text-brand-violet",
};

export function ContentStatusBadge({
  status,
  className,
}: {
  status: ContentStatus;
  className?: string;
}) {
  return (
    <Badge variant="outline" className={cn(statusStyles[status], className)}>
      {getStatusLabel(status)}
    </Badge>
  );
}

export function ContentTypeBadge({
  type,
  className,
}: {
  type: ContentType;
  className?: string;
}) {
  return (
    <Badge variant="outline" className={cn(typeStyles[type], className)}>
      {getContentTypeLabel(type)}
    </Badge>
  );
}
