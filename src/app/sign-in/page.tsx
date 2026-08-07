import Link from "next/link";
import { Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const metadata = { title: "Sign In" };

export default function SignInPage() {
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
          <form className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" className="mt-1.5" />
            </div>
            <Button
              type="button"
              className="w-full bg-brand-navy hover:bg-brand-navy/90"
            >
              Sign in
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="font-medium text-brand-cyan hover:underline">
              Register
            </Link>
          </p>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            Auth is not connected — this is a layout mockup only.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
