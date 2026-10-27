"use client";

import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { notifications } from "@/data/notifications";

export function HomeAnnouncements() {
  const shown = useRef(false);

  useEffect(() => {
    if (shown.current) return;
    shown.current = true;

    const ecosystem = notifications.find((n) => n.type === "ecosystem" && !n.read);
    const unread = notifications.filter((n) => !n.read);

    const timer = setTimeout(() => {
      if (ecosystem) {
        toast(ecosystem.title, {
          description: ecosystem.message,
          duration: 8000,
          action: {
            label: "Join now",
            onClick: () => {
              window.location.href = ecosystem.href ?? "/register";
            },
          },
        });
        return;
      }

      const latest = unread[0];
      if (!latest) return;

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
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  return null;
}
