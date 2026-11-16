"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Home,
  LayoutDashboard,
  Menu,
  Upload,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { TutorProfile } from "@/lib/tutor-workspace";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/tutor/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/tutor/content", label: "Content library", icon: BookOpen },
  { href: "/tutor/upload", label: "Upload content", icon: Upload },
];

export function TutorShell({
  profile,
  children,
}: {
  profile: TutorProfile;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const nav = (
    <>
      {navLinks.map((link) => {
        const isActive =
          pathname === link.href ||
          (link.href !== "/tutor/dashboard" && pathname.startsWith(link.href));
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              isActive
                ? "bg-brand-indigo/10 text-brand-indigo"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground",
            )}
          >
            <link.icon className="size-4 shrink-0" />
            {link.label}
          </Link>
        );
      })}
      <Link
        href="/"
        className="mt-2 flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
      >
        <Home className="size-4 shrink-0" />
        Back to site
      </Link>
    </>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex size-12 items-center justify-center rounded-xl bg-linear-to-br from-brand-indigo to-brand-navy text-lg font-bold text-brand-gold">
            {profile.initials}
          </div>
          <div>
            <p className="font-semibold">{profile.name}</p>
            <p className="text-sm text-muted-foreground">{profile.email}</p>
          </div>
        </div>
        <Badge variant="outline" className="w-fit border-brand-indigo/30 bg-brand-indigo/5 text-brand-indigo">
          Tutor workspace
        </Badge>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        <aside className="hidden w-56 shrink-0 lg:block">
          <nav className="sticky top-24 space-y-1 rounded-lg border bg-card p-2">
            {nav}
          </nav>
        </aside>

        <div className="mb-4 lg:hidden">
          <Sheet>
            <SheetTrigger
              render={
                <Button variant="outline" className="w-full justify-start">
                  <Menu className="size-4" />
                  Tutor menu
                </Button>
              }
            />
            <SheetContent side="left" className="w-72">
              <SheetHeader>
                <SheetTitle>Tutor portal</SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-1">{nav}</nav>
            </SheetContent>
          </Sheet>
        </div>

        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
