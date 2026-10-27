import { Megaphone, Video } from "lucide-react";
import {
  ContentTypeBadge,
} from "@/components/tutor/content-badges";
import { Card, CardContent } from "@/components/ui/card";
import { getTrainingResourcesForProgram } from "@/lib/tutor-content";

type TrainingResourcesProps = {
  programSlug: string;
};

export function TrainingResources({ programSlug }: TrainingResourcesProps) {
  const resources = getTrainingResourcesForProgram(programSlug);

  if (resources.length === 0) {
    return null;
  }

  return (
    <section>
      <h2 className="text-xl font-bold">Program resources</h2>
      <p className="mt-2 text-muted-foreground">
        Published videos and announcements for enrolled trainees.
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {resources.map((resource) => (
          <Card key={resource.id} className="card-glow">
            <CardContent className="flex gap-4 p-5">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand-amber/10 text-brand-amber">
                {resource.type === "announcement" ? (
                  <Megaphone className="size-5" />
                ) : (
                  <Video className="size-5" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap gap-2">
                  <ContentTypeBadge type={resource.type} />
                </div>
                <p className="mt-2 font-medium">{resource.title}</p>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                  {resource.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
                  {resource.duration && <span>{resource.duration}</span>}
                  {resource.cohortLabel && <span>{resource.cohortLabel}</span>}
                  <span>
                    {resource.visibility === "free-preview"
                      ? "Free preview"
                      : "Enrolled only"}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
