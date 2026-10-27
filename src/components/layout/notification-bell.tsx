"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { Bell, BookOpen, Calendar, Info, Megaphone, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  notifications as initialNotifications,
  type AppNotification,
  type NotificationType,
} from "@/data/notifications";
import { cn } from "@/lib/utils";

const typeIcons: Record<NotificationType, typeof Bell> = {
  course: BookOpen,
  training: Calendar,
  deadline: Megaphone,
  system: Info,
  ecosystem: Sparkles,
};

function formatRelativeTime(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  return `${days} days ago`;
}

export function NotificationBell() {
  const [items, setItems] = useState<AppNotification[]>(initialNotifications);
  const unreadCount = items.filter((n) => !n.read).length;

  const markAllRead = useCallback(() => {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const markRead = useCallback((id: string) => {
    setItems((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  }, []);

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          className="relative text-muted-foreground hover:text-brand-primary"
          aria-label={
            unreadCount > 0
              ? `Notifications, ${unreadCount} unread`
              : "Notifications"
          }
        >
          <Bell className="size-4" />
          <AnimatePresence>
            {unreadCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-brand-secondary text-[10px] font-bold text-white"
              >
                {unreadCount}
              </motion.span>
            )}
          </AnimatePresence>
        </Button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className="z-50 w-80 origin-top-right rounded-md border border-border bg-popover p-0 shadow-lg animate-in fade-in-0 zoom-in-95"
        >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <p className="text-sm font-semibold text-brand-primary">
                Ecosystem updates
              </p>
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={markAllRead}
                  className="text-caption text-brand-secondary hover:underline"
                >
                  Mark all read
                </button>
              )}
            </div>
            <div className="max-h-80 overflow-y-auto">
              {items.length === 0 ? (
                <p className="px-4 py-6 text-center text-sm text-muted-foreground">
                  No notifications yet.
                </p>
              ) : (
                items.map((item) => {
                  const Icon = typeIcons[item.type];
                  const content = (
                    <div
                      className={cn(
                        "flex gap-3 px-4 py-3 transition-colors hover:bg-accent",
                        !item.read && "bg-accent/50",
                      )}
                    >
                      <Icon
                        className="mt-0.5 size-4 shrink-0 text-brand-secondary"
                        aria-hidden
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-foreground">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                          {item.message}
                        </p>
                        <p className="mt-1 text-[11px] text-muted-foreground/70">
                          {formatRelativeTime(item.createdAt)}
                        </p>
                      </div>
                      {!item.read && (
                        <span
                          className="mt-2 size-2 shrink-0 rounded-full bg-brand-secondary"
                          aria-hidden
                        />
                      )}
                    </div>
                  );

                  if (item.href) {
                    return (
                      <DropdownMenu.Item key={item.id} asChild>
                        <Link
                          href={item.href}
                          onClick={() => markRead(item.id)}
                          className="block cursor-pointer outline-none focus:bg-accent"
                        >
                          {content}
                        </Link>
                      </DropdownMenu.Item>
                    );
                  }

                  return (
                    <DropdownMenu.Item
                      key={item.id}
                      onSelect={() => markRead(item.id)}
                      className="cursor-pointer outline-none"
                    >
                      {content}
                    </DropdownMenu.Item>
                  );
                })
              )}
            </div>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
