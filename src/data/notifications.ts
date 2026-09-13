export type NotificationType = "course" | "training" | "system" | "deadline";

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
    id: "notif-1",
    type: "course",
    title: "New course available",
    message:
      "Advanced PLC Programming for Gate Systems is now open for enrollment.",
    href: "/learn",
    createdAt: "2026-09-12T09:00:00Z",
    read: false,
  },
  {
    id: "notif-2",
    type: "deadline",
    title: "Enrollment deadline",
    message:
      "Gate Automation Workshop (Nairobi) closes registration on 20 September.",
    href: "/training/gate-installation-workshop",
    createdAt: "2026-09-11T14:30:00Z",
    read: false,
  },
  {
    id: "notif-3",
    type: "training",
    title: "Schedule update",
    message:
      "September intake for Electrical Safety Certification starts 28 September.",
    href: "/training",
    createdAt: "2026-09-10T08:15:00Z",
    read: true,
  },
  {
    id: "notif-4",
    type: "system",
    title: "Platform maintenance",
    message:
      "Brief downtime planned Sunday 2–4 AM EAT for certificate system upgrades.",
    createdAt: "2026-09-09T16:00:00Z",
    read: true,
  },
];

export function getUnreadCount(items: AppNotification[]) {
  return items.filter((n) => !n.read).length;
}
