import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Calendar,
  Clock,
  Eye,
  FileVideo,
  Megaphone,
  Play,
} from "lucide-react";
import {
  ContentStatusBadge,
  ContentTypeBadge,
} from "@/components/tutor/content-badges";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getTutorWorkspace } from "@/lib/tutor-workspace";
import {
  formatFileSize,
  getStatusLabel,
  getTutorContent,
} from "@/lib/tutor-content";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const content = getTutorContent(id);
  return { title: content?.title ?? "Content" };
}

export default async function TutorContentDetailPage({ params }: Props) {
  const { id } = await params;
  const { profile } = await getTutorWorkspace();
  const content = getTutorContent(id);
  // Another tutor's content looks the same as missing content
  if (!content || content.ownerId !== profile.id) notFound();

  const isAnnouncement = content.type === "announcement";
  const hasVideo = !isAnnouncement && content.fileName;

  const timeline = [
    { label: "Created", date: content.createdAt, status: "draft" as const },
    ...(content.status !== "draft"
      ? [{ label: "Submitted for review", date: content.updatedAt, status: "in-review" as const }]
      : []),
    ...(content.status === "published" || content.status === "needs-changes"
      ? [{ label: getStatusLabel(content.status), date: content.updatedAt, status: content.status }]
      : []),
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap gap-2">
            <ContentTypeBadge type={content.type} />
            <ContentStatusBadge status={content.status} />
          </div>
          <h1 className="mt-3 text-3xl font-bold">{content.title}</h1>
          <p className="mt-2 text-muted-foreground">{content.destinationTitle}</p>
          {content.moduleTitle && (
            <p className="text-sm text-muted-foreground">{content.moduleTitle}</p>
          )}
          {content.cohortLabel && (
            <p className="text-sm text-muted-foreground">{content.cohortLabel}</p>
          )}
        </div>
        <Button variant="outline" render={<Link href="/tutor/content" />}>
          Back to library
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {isAnnouncement ? (
            <Card className="border-brand-violet/30 bg-brand-violet/5">
              <CardContent className="flex gap-4 p-6">
                <Megaphone className="size-8 shrink-0 text-brand-violet" />
                <div>
                  <p className="font-medium">Written announcement</p>
                  <p className="mt-2 text-muted-foreground">
                    {content.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <>
              <div className="relative aspect-video overflow-hidden rounded-lg bg-brand-navy">
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                  <Play className="size-16 text-brand-amber/80" />
                  <p className="mt-3 text-sm text-slate-300">Video preview</p>
                </div>
              </div>
              <p className="leading-relaxed text-muted-foreground">
                {content.description}
              </p>
            </>
          )}

          {content.adminFeedback && (
            <Card className="border-amber-200 bg-amber-50/50">
              <CardHeader>
                <CardTitle className="text-base text-amber-900">
                  Admin feedback
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-amber-900">{content.adminFeedback}</p>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <DetailRow
                icon={Eye}
                label="Visibility"
                value={
                  content.visibility === "free-preview"
                    ? "Free preview"
                    : "Enrolled only"
                }
              />
              {content.duration && (
                <DetailRow icon={Clock} label="Duration" value={content.duration} />
              )}
              {content.fileName && (
                <DetailRow icon={FileVideo} label="File" value={content.fileName} />
              )}
              {content.fileSize && (
                <DetailRow
                  icon={FileVideo}
                  label="Size"
                  value={formatFileSize(content.fileSize)}
                />
              )}
              <DetailRow icon={Eye} label="Views" value={String(content.views)} />
              <DetailRow icon={Calendar} label="Created" value={content.createdAt} />
              <DetailRow icon={Calendar} label="Updated" value={content.updatedAt} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Publishing history</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-4">
                {timeline.map((entry, index) => (
                  <li key={`${entry.label}-${index}`} className="flex gap-3">
                    <div className="mt-1.5 size-2 shrink-0 rounded-full bg-brand-cyan" />
                    <div>
                      <p className="text-sm font-medium">{entry.label}</p>
                      <p className="text-xs text-muted-foreground">{entry.date}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full" disabled>
                Edit content (mock)
              </Button>
              <Button className="w-full" variant="outline" disabled>
                {hasVideo ? "Replace video (mock)" : "Publish (mock)"}
              </Button>
              <Separator className="my-2" />
              <p className="text-xs text-muted-foreground">
                Actions are disabled in this mock workspace.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function DetailRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Eye;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-2">
      <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
      <div>
        <p className="text-muted-foreground">{label}</p>
        <p className="font-medium">{value}</p>
      </div>
    </div>
  );
}
