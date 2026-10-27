"use server";

import {
  getSignInUrl,
  getSignUpUrl,
  signOut,
} from "@workos-inc/authkit-nextjs";
import { redirect } from "next/navigation";
import { getAuthConfigStatus } from "@/lib/auth-config";
import { clearUserRoleCookie, parseUserRole } from "@/lib/user-role";

export async function signInAction() {
  const status = getAuthConfigStatus();
  if (!status.configured) {
    redirect("/sign-in");
  }
  redirect(
    await getSignInUrl({
      returnTo: "/auth/continue",
    }),
  );
}

export async function signUpAction(formData: FormData) {
  const status = getAuthConfigStatus();
  if (!status.configured) {
    redirect("/register");
  }

  const role = parseUserRole(formData.get("role"));

  redirect(
    await getSignUpUrl({
      returnTo: "/auth/continue",
      state: JSON.stringify({ role }),
    }),
  );
}

export async function signOutAction() {
  if (!getAuthConfigStatus().configured) {
    redirect("/");
  }
  await clearUserRoleCookie();
  await signOut();
}
