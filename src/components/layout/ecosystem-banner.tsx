"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { Megaphone, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "zana-ecosystem-banner-dismissed";

const noopSubscribe = () => () => {};

function readDismissed() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function EcosystemBanner() {
  // Hidden on the server; shown after hydration unless dismissed earlier.
  const storedDismissed = useSyncExternalStore(noopSubscribe, readDismissed, () => true);
  const [visible, setVisible] = useState(true);

  if (storedDismissed || !visible) return null;

  return (
    <div
      role="region"
      aria-label="Ecosystem announcement"
      className="relative z-40 border-b border-white/10 bg-brand-navy text-white"
    >
      <div className="container-page flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-3 sm:items-center">
          <Megaphone className="mt-0.5 size-5 shrink-0 text-brand-neon" aria-hidden />
          <p className="text-sm leading-relaxed sm:text-[0.9375rem]">
            <span className="font-semibold text-brand-neon">Just launched:</span>{" "}
            Gate Automation — swing gates, sliding gates, and roller shutter
            doors in one course. Ksh 45,000.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2 pl-8 sm:pl-0">
          <Button
            size="sm"
            className="bg-brand-neon font-semibold text-brand-navy hover:bg-brand-neon/90"
            render={<Link href="/gate-automation" />}
          >
            See the course
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="text-brand-primary-foreground/80 hover:bg-white/10 hover:text-white"
            aria-label="Dismiss announcement"
            onClick={() => {
              try {
                localStorage.setItem(STORAGE_KEY, "1");
              } catch {
                /* ignore */
              }
              setVisible(false);
            }}
          >
            <X className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
