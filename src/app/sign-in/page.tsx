import Link from "next/link";
import { redirect } from "next/navigation";
import { Zap } from "lucide-react";
import { withAuth } from "@workos-inc/authkit-nextjs";
import { signInAction } from "@/app/auth/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getAuthConfigStatus, isAuthConfigured } from "@/lib/auth-config";
import { getDashboardPathForRole, getUserRole } from "@/lib/user-role";

export const metadata = { title: "Sign In" };

export default async function SignInPage() {
  const authStatus = getAuthConfigStatus();

  if (isAuthConfigured()) {
    const { user } = await withAuth();
    if (user) {
      const role = await getUserRole(user);
      redirect(getDashboardPathForRole(role));
    }
  }

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16">
      <Card className="w-full max-w-md corner-brackets">
        <CardContent className="p-8">
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="flex size-12 items-center justify-center rounded-lg bg-brand-navy text-brand-amber">
              <Zap className="size-6" />
            </div>
            <h1 className="mt-4 text-2xl font-bold">Sign in</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Access your courses, orders, and account
            </p>
          </div>

          {authStatus.configured ? (
            <form action={signInAction}>
              <Button
                type="submit"
                className="w-full bg-brand-navy hover:bg-brand-navy/90"
              >
                Continue to sign in
              </Button>
            </form>
          ) : (
            <Button
              type="button"
              disabled
              className="w-full bg-brand-navy opacity-60"
            >
              Sign in unavailable
            </Button>
          )}

          <p className="mt-4 text-center text-xs text-muted-foreground">
            {authStatus.configured
              ? "You'll be redirected to our secure sign-in page, then to your dashboard."
              : authStatus.message}
          </p>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-medium text-brand-primary hover:underline"
            >
              Register
            </Link>
          </p>

          <p className="mt-4 text-center text-sm text-muted-foreground">
            Tutor workspace preview{" "}
            <Link
              href="/tutor/dashboard"
              className="font-medium text-brand-secondary hover:underline"
            >
              Open tutor portal
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
