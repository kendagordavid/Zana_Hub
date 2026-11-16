"use client";

import Image from "next/image";
import { useState } from "react";
import { Clock, Play } from "lucide-react";
import type { GateVideo } from "@/data/gate-automation";

/**
 * Short video lesson card. Shows the YouTube poster frame and only loads the
 * player when the learner taps play, so the page stays fast on mobile data.
 */
export function VideoLesson({ video, index }: { video: GateVideo; index: number }) {
  const [playing, setPlaying] = useState(false);

  return (
    <article className="card-lift group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-sm)]">
      <div className="relative aspect-video overflow-hidden bg-brand-navy">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="absolute inset-0 size-full cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-brand-neon"
            aria-label={`Play video: ${video.title} (${video.duration})`}
          >
            <Image
              src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
              alt=""
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/10 to-transparent" />
            <span
              aria-hidden
              className="neon-ring absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand-neon text-brand-navy transition-transform duration-300 group-hover:scale-110"
            >
              <Play className="ml-0.5 size-6 fill-current" />
            </span>
            <span className="absolute top-3 left-3 rounded-full bg-brand-navy/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-white">
              Lesson {String(index + 1).padStart(2, "0")}
            </span>
            <span className="absolute right-3 bottom-3 flex items-center gap-1 rounded-md bg-brand-navy/85 px-2 py-1 font-mono text-[11px] font-semibold text-white">
              <Clock className="size-3" aria-hidden />
              {video.duration}
            </span>
          </button>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h4 className="text-base leading-snug font-bold text-brand-primary">{video.title}</h4>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">{video.summary}</p>
        <p className="mt-3 border-t border-border pt-3 text-[11px] text-muted-foreground">
          Video: <span className="font-medium text-foreground">{video.channel}</span> on YouTube
        </p>
      </div>
    </article>
  );
}
