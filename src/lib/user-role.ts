import "server-only";

import type { User } from "@workos-inc/node";
import { getWorkOS } from "@workos-inc/authkit-nextjs";
import { cookies } from "next/headers";
import type { AuthStatePayload, UserRole } from "@/types/user-role";

export const ROLE_COOKIE_NAME = "zana-user-role";
export const ROLE_METADATA_KEY = "zanaRole";

export function parseUserRole(value: FormDataEntryValue | null | undefined): UserRole {
  return value === "tutor" ? "tutor" : "student";
}

export function parseAuthState(state: string | undefined): AuthStatePayload | null {
  if (!state) return null;
  try {
    const parsed = JSON.parse(state) as Partial<AuthStatePayload>;
    if (parsed.role === "student" || parsed.role === "tutor") {
      return { role: parsed.role };
    }
  } catch {
    return null;
  }
  return null;
}

export function getDashboardPathForRole(role: UserRole) {
  return role === "tutor" ? "/tutor/dashboard" : "/learn/dashboard";
}

function readRoleFromUser(user: User | null | undefined): UserRole | null {
  if (!user) return null;
  const metadata = user.metadata as Record<string, string> | undefined;
  const role = metadata?.[ROLE_METADATA_KEY];
  return role === "tutor" || role === "student" ? role : null;
}

export async function getUserRole(user: User): Promise<UserRole> {
  const fromMetadata = readRoleFromUser(user);
  if (fromMetadata) return fromMetadata;

  const cookieStore = await cookies();
  const cookieValue = cookieStore.get(ROLE_COOKIE_NAME)?.value;
  if (cookieValue?.startsWith(`${user.id}:`)) {
    const role = cookieValue.split(":")[1];
    if (role === "tutor" || role === "student") return role;
  }

  return "student";
}

export async function persistUserRole(userId: string, role: UserRole) {
  const cookieStore = await cookies();
  cookieStore.set(ROLE_COOKIE_NAME, `${userId}:${role}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 400,
  });

  try {
    await getWorkOS().userManagement.updateUser({
      userId,
      metadata: { [ROLE_METADATA_KEY]: role },
    });
  } catch {
    // Metadata may be unavailable depending on WorkOS plan/settings.
  }
}

export async function clearUserRoleCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(ROLE_COOKIE_NAME);
}
