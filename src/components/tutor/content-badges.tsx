import { Badge } from "@/components/ui/badge";
import {
  getContentTypeLabel,
  getStatusLabel,
} from "@/lib/tutor-content";
import type { ContentStatus, ContentType } from "@/types/tutor-content";
import { cn } from "@/lib/utils";

const statusStyles: Record<ContentStatus, string> = {
  draft: "border-slate-200 bg-slate-100 text-slate-700",
  "in-review": "border-blue-200 bg-blue-50 text-blue-700",
  published: "border-emerald-200 bg-emerald-50 text-emerald-700",
  "needs-changes": "border-amber-200 bg-amber-50 text-amber-800",
};

const typeStyles: Record<ContentType, string> = {
  "lms-lesson": "border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan",
  "training-resource": "border-brand-amber/30 bg-brand-amber/10 text-brand-amber",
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
