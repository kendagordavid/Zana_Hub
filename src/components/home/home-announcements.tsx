"use client";

import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { notifications } from "@/data/notifications";

export function HomeAnnouncements() {
  const shown = useRef(false);

  useEffect(() => {
    if (shown.current) return;
    shown.current = true;

    const unread = notifications.filter((n) => !n.read);
    if (unread.length === 0) return;

    const timer = setTimeout(() => {
      const latest = unread[0];
      toast(latest.title, {
        description: latest.message,
        action: latest.href
          ? {
              label: "View",
              onClick: () => {
                window.location.href = latest.href!;
              },
            }
          : undefined,
        duration: 6000,
      });
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return null;
}
