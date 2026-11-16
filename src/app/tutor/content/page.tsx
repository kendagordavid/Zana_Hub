import Link from "next/link";
import { Upload } from "lucide-react";
import { ContentLibrary } from "@/components/tutor/content-library";
import { Button } from "@/components/ui/button";
import { getTutorWorkspace } from "@/lib/tutor-workspace";

export const metadata = { title: "Content Library" };

export default async function TutorContentPage() {
  const { content } = await getTutorWorkspace();
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Content library</h1>
          <p className="mt-2 text-muted-foreground">
            Search and manage all your LMS lessons, training resources, and
            announcements.
          </p>
        </div>
        <Button
          className="btn-glow border-0 bg-linear-to-r from-brand-gold to-brand-amber font-semibold text-brand-navy"
          render={<Link href="/tutor/upload" />}
        >
          <Upload className="size-4" />
          Upload content
        </Button>
      </div>
      <ContentLibrary items={content} />
    </div>
  );
}
