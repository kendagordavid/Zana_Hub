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
      "Create a free account to join courses, workshops, and field projects with Kenyan installers.",
    href: "/register",
    createdAt: "2026-09-26T08:00:00Z",
    read: false,
  },
  {
    id: "notif-1",
    type: "course",
    title: "New: Gate Automation course",
    message:
      "Swing gates, sliding gates, and roller shutter doors in one course, with short video lessons. Ksh 45,000.",
    href: "/gate-automation",
    createdAt: "2026-09-12T09:00:00Z",
    read: false,
  },
  {
    id: "notif-2",
    type: "deadline",
    title: "Practical Saturday seats filling fast",
    message:
      "Gate Automation course — only 8 seats left for the January practical Saturdays in Nairobi.",
    href: "/gate-automation#pricing",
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
      "We now serve Kiambu and Mombasa for site surveys and commissioning — request a quote online.",
    href: "/consultancy/quote",
    createdAt: "2026-09-09T16:00:00Z",
    read: true,
  },
];

export function getUnreadCount(items: AppNotification[]) {
  return items.filter((n) => !n.read).length;
}
