import "server-only";

import { requireRole } from "@/lib/auth-guards";
import { getContentForOwner, getInitials } from "@/lib/tutor-content";

export type TutorProfile = {
  id: string;
  name: string;
  initials: string;
  email: string;
};

/**
 * The signed-in tutor and the content they own. Every tutor page uses this,
 * so a tutor only ever sees their own name, lessons, and resources.
 */
export async function getTutorWorkspace() {
  const { user } = await requireRole("tutor");
  const fullName = [user.firstName, user.lastName].filter(Boolean).join(" ").trim();
  const name = fullName || user.email.split("@")[0];

  const profile: TutorProfile = {
    id: user.id,
    name,
    initials: getInitials(fullName, user.email),
    email: user.email,
  };

  return { profile, content: getContentForOwner(user.id) };
}
