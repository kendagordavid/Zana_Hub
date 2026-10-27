import Link from "next/link";
import { redirect } from "next/navigation";
import { Zap } from "lucide-react";
import { withAuth } from "@workos-inc/authkit-nextjs";
import { RegisterForm } from "@/components/auth/register-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getAuthConfigStatus, isAuthConfigured } from "@/lib/auth-config";
import { getDashboardPathForRole, getUserRole } from "@/lib/user-role";

export const metadata = { title: "Register" };

export default async function RegisterAccountPage() {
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
      <Card className="w-full max-w-lg corner-brackets">
        <CardContent className="p-8">
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="flex size-12 items-center justify-center rounded-lg bg-brand-navy text-brand-amber">
              <Zap className="size-6" />
            </div>
            <h1 className="mt-4 text-2xl font-bold">Create account</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Choose how you&apos;ll use Zana Hub, then complete secure
              registration.
            </p>
          </div>

          {authStatus.configured ? (
            <RegisterForm />
          ) : (
            <Button
              type="button"
              disabled
              className="w-full bg-brand-amber text-brand-navy opacity-60"
            >
              Registration unavailable
            </Button>
          )}

          <p className="mt-4 text-center text-xs text-muted-foreground">
            {authStatus.configured
              ? "You'll finish account setup on our secure WorkOS page, then land on the dashboard for your role."
              : authStatus.message}
          </p>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              href="/sign-in"
              className="font-medium text-brand-cyan hover:underline"
            >
              Sign in
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
