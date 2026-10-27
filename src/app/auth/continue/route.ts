import { withAuth } from "@workos-inc/authkit-nextjs";
import { redirect } from "next/navigation";
import { isAuthConfigured } from "@/lib/auth-config";
import {
  getDashboardPathForRole,
  getUserRole,
} from "@/lib/user-role";

export const GET = async () => {
  if (!isAuthConfigured()) {
    redirect("/sign-in");
  }

  const { user } = await withAuth({ ensureSignedIn: true });
  if (!user) {
    redirect("/sign-in");
  }

  const role = await getUserRole(user);
  redirect(getDashboardPathForRole(role));
};
