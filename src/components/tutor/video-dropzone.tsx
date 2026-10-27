"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { formatFileSize, validateVideoFile } from "@/lib/tutor-content";
import { cn } from "@/lib/utils";

type VideoDropzoneProps = {
  file: File | null;
  onFileChange: (file: File | null) => void;
  onReadyChange?: (ready: boolean) => void;
};

export function VideoDropzone({
  file,
  onFileChange,
  onReadyChange,
}: VideoDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const intervalRef = useRef<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
      }
    };
  }, []);

  const clearProgress = () => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setProgress(0);
    setReady(false);
    onReadyChange?.(false);
  };

  const startProgress = () => {
    clearProgress();
    intervalRef.current = window.setInterval(() => {
      setProgress((current) => {
        if (current >= 100) {
          if (intervalRef.current !== null) {
            window.clearInterval(intervalRef.current);
            intervalRef.current = null;
          }
          setReady(true);
          onReadyChange?.(true);
          return 100;
        }
        return current + 10;
      });
    }, 120);
  };

  const handleFile = (selected: File | null) => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (!selected) {
      onFileChange(null);
      setError(null);
      setProgress(0);
      setReady(false);
      onReadyChange?.(false);
      return;
    }

    const validationError = validateVideoFile(selected);
    if (validationError) {
      setError(validationError);
      onFileChange(null);
      setProgress(0);
      setReady(false);
      onReadyChange?.(false);
      return;
    }

    setError(null);
    onFileChange(selected);
    startProgress();
  };

  return (
    <div className="space-y-3">
      <div
        className={cn(
          "rounded-lg border-2 border-dashed p-8 text-center transition-colors",
          error
            ? "border-destructive/50 bg-destructive/5"
            : "border-muted-foreground/25 hover:border-brand-cyan/50",
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept="video/mp4,video/quicktime,video/webm"
          className="sr-only"
          aria-label="Choose a video file"
          onChange={(event) => {
            const selected = event.target.files?.[0] ?? null;
            handleFile(selected);
          }}
        />
        <Upload className="mx-auto size-10 text-muted-foreground/60" />
        <p className="mt-3 font-medium">Drop a video here or browse</p>
        <p className="mt-1 text-sm text-muted-foreground">
          MP4, MOV, or WebM · Max 2 GB
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-4"
          onClick={() => inputRef.current?.click()}
        >
          Choose file
        </Button>
      </div>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      {file && !error && (
        <div className="rounded-lg border bg-card p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate font-medium">{file.name}</p>
              <p className="text-sm text-muted-foreground">
                {formatFileSize(file.size)}
              </p>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Remove selected video"
              onClick={() => {
                handleFile(null);
                if (inputRef.current) inputRef.current.value = "";
              }}
            >
              <X className="size-4" />
            </Button>
          </div>

          {!ready ? (
            <div className="mt-4">
              <Progress value={progress} className="w-full" />
              <p className="mt-2 text-sm text-muted-foreground">
                Preparing file… {progress}%
              </p>
            </div>
          ) : (
            <p className="mt-3 flex items-center gap-2 text-sm text-emerald-600">
              <CheckCircle2 className="size-4" />
              Ready for review
            </p>
          )}
        </div>
      )}
    </div>
  );
}
