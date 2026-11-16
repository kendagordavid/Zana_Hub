import type { User } from "@workos-inc/node";
import { DEMO_TUTOR_ID } from "@/data/tutor-content";
import type { UserRole } from "@/types/user-role";

/** Stand-in users when WorkOS is not configured — keeps dashboards and tutor portal usable locally. */
export function getMockUser(role: UserRole): User {
  if (role === "tutor") {
    return {
      object: "user",
      id: DEMO_TUTOR_ID,
      email: "tutor@zanahub.local",
      firstName: "James",
      lastName: "Mwangi",
      emailVerified: true,
      profilePictureUrl: null,
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
    } as User;
  }

  return {
    object: "user",
    id: "mock-student-user",
    email: "student@zanahub.local",
    firstName: "Alex",
    lastName: "Kimani",
    emailVerified: true,
    profilePictureUrl: null,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  } as User;
}
