"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Megaphone, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "zana-ecosystem-banner-dismissed";

export function EcosystemBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      setVisible(localStorage.getItem(STORAGE_KEY) !== "1");
    } catch {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Ecosystem announcement"
      className="relative z-40 border-b border-brand-secondary/30 bg-linear-to-r from-brand-primary via-brand-primary to-brand-accent/90 text-brand-primary-foreground"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-start gap-3 sm:items-center">
          <Megaphone className="mt-0.5 size-5 shrink-0 text-brand-warm" aria-hidden />
          <p className="text-sm leading-relaxed sm:text-[0.9375rem]">
            <span className="font-semibold text-brand-warm">New in the ecosystem:</span>{" "}
            September gate installation intake is open — join courses, workshops, and
            our installer community across Kenya.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2 pl-8 sm:pl-0">
          <Button
            size="sm"
            className="bg-brand-warm font-semibold text-brand-navy hover:bg-brand-warm/90"
            render={<Link href="/register" />}
          >
            Join the ecosystem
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
