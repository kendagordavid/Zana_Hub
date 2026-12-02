import "server-only";

import { withAuth } from "@workos-inc/authkit-nextjs";
import { redirect } from "next/navigation";
import { isAuthConfigured } from "@/lib/auth-config";
import { getMockUser } from "@/lib/mock-auth";
import { getDashboardPathForRole, getUserRole } from "@/lib/user-role";
import type { UserRole } from "@/types/user-role";

export async function requireAuth() {
  if (!isAuthConfigured()) {
    return { user: getMockUser("student"), role: "student" as UserRole };
  }

  const auth = await withAuth({ ensureSignedIn: true });
  if (!auth.user) {
    redirect("/sign-in");
  }

  const role = await getUserRole(auth.user);
  return { user: auth.user, role };
}

/** The signed-in user, or null for visitors. For pages anyone can open. */
export async function getOptionalUser() {
  if (!isAuthConfigured()) {
    return getMockUser("student");
  }
  return (await withAuth()).user;
}

export async function requireRole(requiredRole: UserRole) {
  if (!isAuthConfigured()) {
    return { user: getMockUser(requiredRole), role: requiredRole };
  }

  const { user, role } = await requireAuth();

  if (role !== requiredRole) {
    redirect(getDashboardPathForRole(role));
  }

  return { user, role };
}
