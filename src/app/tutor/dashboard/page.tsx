import Link from "next/link";
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  Upload,
} from "lucide-react";
import {
  ContentStatusBadge,
  ContentTypeBadge,
} from "@/components/tutor/content-badges";
import { TutorMetricCard } from "@/components/tutor/metric-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getTutorWorkspace } from "@/lib/tutor-workspace";

export const metadata = { title: "Dashboard" };

export default async function TutorDashboardPage() {
  const { profile, content: tutorContent } = await getTutorWorkspace();
  const firstName = profile.name.split(" ")[0];
  const published = tutorContent.filter((item) => item.status === "published");
  const inReview = tutorContent.filter((item) => item.status === "in-review");
  const needsChanges = tutorContent.filter(
    (item) => item.status === "needs-changes",
  );
  const views = published.reduce((total, item) => total + item.views, 0);

  const recent = [...tutorContent]
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    )
    .slice(0, 4);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Welcome, {firstName}</h1>
          <p className="mt-2 text-muted-foreground">
            Manage your lessons, training resources, and announcements.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            render={<Link href="/tutor/content" />}
          >
            <BookOpen className="size-4" />
            Content library
          </Button>
          <Button
            className="btn-glow border-0 bg-linear-to-r from-brand-gold to-brand-amber font-semibold text-brand-navy"
            render={<Link href="/tutor/upload" />}
          >
            <Upload className="size-4" />
            Upload content
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <TutorMetricCard
          title="Total content"
          value={tutorContent.length}
          icon={BookOpen}
          tone="cyan"
        />
        <TutorMetricCard
          title="Published"
          value={published.length}
          icon={CheckCircle2}
          tone="emerald"
        />
        <TutorMetricCard
          title="In review"
          value={inReview.length}
          icon={Clock}
          tone="amber"
        />
        <TutorMetricCard
          title="Total views"
          value={views.toLocaleString()}
          description="Published content only"
          icon={Eye}
          tone="violet"
        />
      </div>

      {needsChanges.length > 0 && (
        <Card className="border-amber-200 bg-amber-50/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base text-amber-900">
              <AlertCircle className="size-5" />
              Admin feedback — action required
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {needsChanges.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-amber-200 bg-white p-4"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium">{item.title}</p>
                  <ContentStatusBadge status={item.status} />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  {item.adminFeedback}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-3"
                  render={<Link href={`/tutor/content/${item.id}`} />}
                >
                  Review and update
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent content</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {recent.length === 0 && (
            <div className="flex flex-col items-start gap-3 py-4">
              <p className="font-medium">Your workspace is empty</p>
              <p className="text-sm text-muted-foreground">
                Upload your first lesson or training resource. It goes to an admin for review before learners see it.
              </p>
              <Button className="btn-primary" render={<Link href="/tutor/upload" />}>
                <Upload className="size-4" />
                Upload your first lesson
              </Button>
            </div>
          )}
          {recent.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-2 border-b pb-3 last:border-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-medium">{item.title}</p>
                <p className="text-sm text-muted-foreground">
                  {item.destinationTitle} · Updated {item.updatedAt}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <ContentTypeBadge type={item.type} />
                <ContentStatusBadge status={item.status} />
                <Button
                  variant="ghost"
                  size="sm"
                  render={<Link href={`/tutor/content/${item.id}`} />}
                >
                  Manage
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
