"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  Megaphone,
  Video,
} from "lucide-react";
import {
  ContentStatusBadge,
  ContentTypeBadge,
} from "@/components/tutor/content-badges";
import { VideoDropzone } from "@/components/tutor/video-dropzone";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { allCourses as courses, trainingPrograms } from "@/lib/data";
import {
  canContinueDetails,
  formatFileSize,
} from "@/lib/tutor-content";
import type { ContentType, UploadDraft } from "@/types/tutor-content";
import { cn } from "@/lib/utils";

const initialDraft: UploadDraft = {
  type: "lms-lesson",
  title: "",
  description: "",
  destinationId: "",
  moduleTitle: "",
  cohortLabel: "",
  visibility: "enrolled-only",
  file: null,
};

const typeOptions: {
  type: ContentType;
  label: string;
  description: string;
  icon: typeof Video;
}[] = [
  {
    type: "lms-lesson",
    label: "LMS lesson",
    description: "Video lesson for an online course",
    icon: BookOpen,
  },
  {
    type: "training-resource",
    label: "Training resource",
    description: "Workshop video or practical guide",
    icon: Video,
  },
  {
    type: "announcement",
    label: "Announcement",
    description: "Cohort update or reminder",
    icon: Megaphone,
  },
];

export function TutorUploadFlow() {
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState<UploadDraft>(initialDraft);
  const [submitted, setSubmitted] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const destinations = useMemo(() => {
    if (draft.type === "lms-lesson") {
      return courses.map((course) => ({
        id: course.slug,
        title: course.title,
      }));
    }
    if (draft.type === "training-resource") {
      return trainingPrograms.map((program) => ({
        id: program.slug,
        title: program.title,
      }));
    }
    return [
      ...courses.map((course) => ({
        id: course.slug,
        title: course.title,
        group: "Courses",
      })),
      ...trainingPrograms.map((program) => ({
        id: program.slug,
        title: program.title,
        group: "Training",
      })),
    ];
  }, [draft.type]);

  const destinationTitle =
    destinations.find((d) => d.id === draft.destinationId)?.title ?? "";

  const needsVideo =
    draft.type === "lms-lesson" || draft.type === "training-resource";

  const canContinueStep2 =
    !needsVideo || (draft.file !== null && videoReady);

  const updateDraft = (patch: Partial<UploadDraft>) => {
    setDraft((current) => ({ ...current, ...patch }));
    if ("file" in patch) setVideoReady(false);
  };

  if (submitted) {
    return (
      <Card className="max-w-xl">
        <CardContent className="space-y-4 p-8 text-center">
          <CheckCircle2 className="mx-auto size-12 text-brand-neon-deep" />
          <h2 className="text-xl font-bold">Submitted for admin review</h2>
          <ContentStatusBadge status="in-review" className="mx-auto" />
          <p className="text-muted-foreground">{draft.title}</p>
          <div className="flex flex-col gap-2 pt-2 sm:flex-row sm:justify-center">
            <Button render={<Link href="/tutor/dashboard" />}>
              Back to dashboard
            </Button>
            <Button
              variant="outline"
              render={<Link href="/tutor/content" />}
            >
              View content library
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <StepIndicator current={step} />

      {step === 1 && (
        <div className="space-y-6">
          <div>
            <Label className="text-base">Content type</Label>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {typeOptions.map((option) => (
                <button
                  key={option.type}
                  type="button"
                  onClick={() =>
                    updateDraft({
                      type: option.type,
                      destinationId: "",
                      moduleTitle: "",
                      cohortLabel: "",
                      file: null,
                    })
                  }
                  className={cn(
                    "rounded-lg border p-4 text-left transition-colors",
                    draft.type === option.type
                      ? "border-brand-primary bg-brand-primary/5 ring-2 ring-brand-primary/20"
                      : "hover:border-muted-foreground/40",
                  )}
                >
                  <option.icon className="size-5 text-brand-primary" />
                  <p className="mt-2 font-medium">{option.label}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {option.description}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="upload-title">Title</Label>
              <Input
                id="upload-title"
                value={draft.title}
                onChange={(e) => updateDraft({ title: e.target.value })}
                placeholder="e.g. Control board wiring"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="upload-destination">Destination</Label>
              <Select
                value={draft.destinationId || undefined}
                onValueChange={(value) =>
                  updateDraft({ destinationId: value ?? "" })
                }
              >
                <SelectTrigger id="upload-destination" className="w-full">
                  <SelectValue placeholder="Select destination" />
                </SelectTrigger>
                <SelectContent>
                  {destinations.map((destination) => (
                    <SelectItem key={destination.id} value={destination.id}>
                      {destination.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="upload-description">Description</Label>
            <Textarea
              id="upload-description"
              value={draft.description}
              onChange={(e) => updateDraft({ description: e.target.value })}
              placeholder="Brief summary for reviewers and students"
              rows={3}
            />
          </div>

          {draft.type === "lms-lesson" && (
            <div className="space-y-2">
              <Label htmlFor="upload-module">Module</Label>
              <Input
                id="upload-module"
                value={draft.moduleTitle}
                onChange={(e) => updateDraft({ moduleTitle: e.target.value })}
                placeholder="e.g. Module 3: Control & Wiring"
              />
            </div>
          )}

          {draft.type === "training-resource" && (
            <div className="space-y-2">
              <Label htmlFor="upload-cohort">Cohort label</Label>
              <Input
                id="upload-cohort"
                value={draft.cohortLabel}
                onChange={(e) => updateDraft({ cohortLabel: e.target.value })}
                placeholder="e.g. September 2026 intake"
              />
            </div>
          )}

          <div className="flex justify-end">
            <Button
              disabled={!canContinueDetails(draft)}
              onClick={() => setStep(2)}
            >
              Continue
            </Button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          {needsVideo ? (
            <VideoDropzone
              file={draft.file}
              onFileChange={(file) => updateDraft({ file })}
              onReadyChange={setVideoReady}
            />
          ) : (
            <Card>
              <CardContent className="p-6">
                <Megaphone className="size-8 text-brand-violet" />
                <p className="mt-3 font-medium">Written announcement</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Announcements do not require a video file. Your title and
                  description will be reviewed as written content.
                </p>
              </CardContent>
            </Card>
          )}

          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setStep(1)}>
              Back
            </Button>
            <Button
              disabled={!canContinueStep2}
              onClick={() => setStep(3)}
            >
              Continue
            </Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6">
          <Card>
            <CardContent className="space-y-4 p-6">
              <div className="flex flex-wrap gap-2">
                <ContentTypeBadge type={draft.type} />
              </div>
              <dl className="grid gap-3 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-muted-foreground">Title</dt>
                  <dd className="font-medium">{draft.title}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Destination</dt>
                  <dd className="font-medium">{destinationTitle}</dd>
                </div>
                {draft.moduleTitle && (
                  <div>
                    <dt className="text-muted-foreground">Module</dt>
                    <dd className="font-medium">{draft.moduleTitle}</dd>
                  </div>
                )}
                {draft.cohortLabel && (
                  <div>
                    <dt className="text-muted-foreground">Cohort</dt>
                    <dd className="font-medium">{draft.cohortLabel}</dd>
                  </div>
                )}
                <div className="sm:col-span-2">
                  <dt className="text-muted-foreground">Description</dt>
                  <dd>{draft.description}</dd>
                </div>
                {draft.file && (
                  <div>
                    <dt className="text-muted-foreground">Video file</dt>
                    <dd className="font-medium">
                      {draft.file.name} ({formatFileSize(draft.file.size)})
                    </dd>
                  </div>
                )}
              </dl>
            </CardContent>
          </Card>

          <div className="space-y-3">
            <Label>Visibility</Label>
            <RadioGroup
              value={draft.visibility}
              onValueChange={(value) =>
                updateDraft({
                  visibility: value as UploadDraft["visibility"],
                })
              }
            >
              <label className="flex items-center gap-3 rounded-lg border p-3">
                <RadioGroupItem value="enrolled-only" />
                <div>
                  <p className="font-medium">Enrolled only</p>
                  <p className="text-sm text-muted-foreground">
                    Visible to enrolled students and trainees
                  </p>
                </div>
              </label>
              <label className="flex items-center gap-3 rounded-lg border p-3">
                <RadioGroupItem value="free-preview" />
                <div>
                  <p className="font-medium">Free preview</p>
                  <p className="text-sm text-muted-foreground">
                    Available as a marketing preview
                  </p>
                </div>
              </label>
            </RadioGroup>
          </div>

          <p className="rounded-lg border border-warning/30 bg-warning/10 px-4 py-3 text-sm text-warning">
            Mock upload only — no file will be sent or stored.
          </p>

          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setStep(2)}>
              Back
            </Button>
            <Button onClick={() => setSubmitted(true)}>
              Submit for review
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function StepIndicator({ current }: { current: number }) {
  const steps = ["Details", "Media", "Review"];
  return (
    <ol className="flex gap-2">
      {steps.map((label, index) => {
        const stepNumber = index + 1;
        const active = stepNumber === current;
        const complete = stepNumber < current;
        return (
          <li
            key={label}
            className={cn(
              "flex flex-1 items-center gap-2 rounded-lg border px-3 py-2 text-sm",
              active && "border-brand-primary bg-brand-primary/5",
              complete && "border-success/30 bg-success/5",
            )}
          >
            <span
              className={cn(
                "flex size-6 items-center justify-center rounded-full text-xs font-semibold",
                active && "bg-brand-primary text-white",
                complete && "bg-success text-white",
                !active && !complete && "bg-muted text-muted-foreground",
              )}
            >
              {stepNumber}
            </span>
            {label}
          </li>
        );
      })}
    </ol>
  );
}
