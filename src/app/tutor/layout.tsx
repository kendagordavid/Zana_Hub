import { TutorShell } from "@/components/tutor/tutor-shell";
import { requireRole } from "@/lib/auth-guards";

export const metadata = {
  title: {
    template: "%s | Tutor Portal",
    default: "Tutor Portal",
  },
};

export default async function TutorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireRole("tutor");
  return <TutorShell>{children}</TutorShell>;
}
