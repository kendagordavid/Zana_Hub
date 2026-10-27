export type NotificationType =
  | "course"
  | "training"
  | "system"
  | "deadline"
  | "ecosystem";

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  href?: string;
  createdAt: string;
  read: boolean;
}

export const notifications: AppNotification[] = [
  {
    id: "notif-ecosystem-1",
    type: "ecosystem",
    title: "You're invited — Zana Hub ecosystem",
    message:
      "New September intake for gate automation training is live. Create a free account to join courses, workshops, and field projects with Kenyan installers.",
    href: "/register",
    createdAt: "2026-09-26T08:00:00Z",
    read: false,
  },
  {
    id: "notif-1",
    type: "course",
    title: "New course module",
    message:
      "Introduction to Gate Automation now includes a free preview lesson on limit switches and photocells.",
    href: "/learn/introduction-to-gate-automation",
    createdAt: "2026-09-12T09:00:00Z",
    read: false,
  },
  {
    id: "notif-2",
    type: "deadline",
    title: "Workshop seats filling fast",
    message:
      "5-Day Gate Installation Workshop (Nairobi) — only 8 seats left for the September cohort.",
    href: "/training/gate-installation-workshop",
    createdAt: "2026-09-11T14:30:00Z",
    read: false,
  },
  {
    id: "notif-3",
    type: "training",
    title: "Tutor portal preview",
    message:
      "Tutors can now upload lessons and training resources for admin review in the tutor workspace.",
    href: "/tutor/dashboard",
    createdAt: "2026-09-10T08:15:00Z",
    read: true,
  },
  {
    id: "notif-4",
    type: "system",
    title: "Technical services coverage",
    message:
      "We now serve Kiambu and Mombasa for gate surveys and commissioning — request a quote online.",
    href: "/consultancy/quote",
    createdAt: "2026-09-09T16:00:00Z",
    read: true,
  },
];

export function getUnreadCount(items: AppNotification[]) {
  return items.filter((n) => !n.read).length;
}
