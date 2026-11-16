import { TutorShell } from "@/components/tutor/tutor-shell";
import { getTutorWorkspace } from "@/lib/tutor-workspace";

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
  const { profile } = await getTutorWorkspace();
  return <TutorShell profile={profile}>{children}</TutorShell>;
}
