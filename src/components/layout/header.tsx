"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import { LayoutDashboard, Menu, Search, ShoppingCart, Zap } from "lucide-react";
import { useAuth } from "@workos-inc/authkit-nextjs/components";
import { motion, AnimatePresence } from "framer-motion";
import { signOutAction } from "@/app/auth/actions";
import { NotificationBell } from "@/components/layout/notification-bell";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const learnLinks = [
  { href: "/learn", label: "All courses", description: "Browse the full catalog" },
  {
    href: "/learn/introduction-to-gate-automation",
    label: "Gate Automation",
    description: "Beginner-friendly fundamentals",
  },
  {
    href: "/learn/plc-basics-access-control",
    label: "PLC Programming",
    description: "Control logic for installers",
  },
  {
    href: "/learn/electrical-safety-installers",
    label: "Electrical Safety",
    description: "Field safety certification prep",
  },
];

const trainingLinks = [
  { href: "/training", label: "All programs", description: "Workshops and certifications" },
  {
    href: "/training/gate-installation-workshop",
    label: "Gate Installation Workshop",
    description: "5-day hands-on, Nairobi",
  },
  {
    href: "/training/door-automation-certification",
    label: "Door Automation Certification",
    description: "Commercial door systems",
  },
];

const topLinks = [
  { href: "/products", label: "Products" },
  { href: "/consultancy", label: "Consultancy" },
];

function NavLink({
  href,
  label,
  isActive,
}: {
  href: string;
  label: string;
  isActive: boolean;
}) {
  return (
    <NavigationMenu.Link asChild active={isActive}>
      <Link
        href={href}
        data-active={isActive}
        className={cn(
          "link-underline relative px-3 py-2 text-sm font-medium transition-colors",
          isActive
            ? "text-brand-primary"
            : "text-muted-foreground hover:text-brand-primary",
        )}
      >
        {label}
      </Link>
    </NavigationMenu.Link>
  );
}

function MegaPanel({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string; description: string }[];
}) {
  return (
    <NavigationMenu.Content className="absolute top-full left-0 w-auto animate-in fade-in-0 zoom-in-95">
      <div className="mt-2 w-[320px] rounded-md border border-border bg-popover p-2 shadow-lg">
        <p className="px-3 py-2 text-caption font-semibold text-brand-secondary">
          {title}
        </p>
        <ul className="grid gap-0.5">
          {links.map((link) => (
            <li key={link.href}>
              <NavigationMenu.Link asChild>
                <Link
                  href={link.href}
                  className="block rounded-sm px-3 py-2.5 transition-colors hover:bg-accent focus:bg-accent focus:outline-none"
                >
                  <span className="block text-sm font-medium text-brand-primary">
                    {link.label}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    {link.description}
                  </span>
                </Link>
              </NavigationMenu.Link>
            </li>
          ))}
        </ul>
      </div>
    </NavigationMenu.Content>
  );
}

function AuthButtons({
  className,
  dashboardPath,
}: {
  className?: string;
  dashboardPath?: string;
}) {
  const { user, loading } = useAuth();

  if (loading) {
    return null;
  }

  if (user) {
    const displayName =
      user.firstName ?? user.email?.split("@")[0] ?? "Account";

    return (
      <div className={cn("flex items-center gap-2", className)}>
        {dashboardPath && (
          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-brand-primary"
            render={<Link href={dashboardPath} />}
          >
            <LayoutDashboard className="size-4" />
            My Dashboard
          </Button>
        )}
        <span className="hidden text-sm text-muted-foreground sm:inline">
          {displayName}
        </span>
        <form action={signOutAction}>
          <Button type="submit" variant="outline" size="sm">
            Sign out
          </Button>
        </form>
      </div>
    );
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Button
        variant="ghost"
        size="sm"
        className="text-muted-foreground hover:text-brand-primary"
        render={<Link href="/sign-in" />}
      >
        Sign In
      </Button>
      <Button
        size="sm"
        className="btn-primary font-semibold"
        render={<Link href="/register" />}
      >
        Enroll
      </Button>
    </div>
  );
}

export function Header({ dashboardPath }: { dashboardPath?: string }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isLearnActive =
    pathname === "/learn" || pathname.startsWith("/learn/");
  const isTrainingActive =
    pathname === "/training" || pathname.startsWith("/training/");

  return (
    <header
      data-scrolled={scrolled}
      className="glass-header sticky top-0 z-50"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-sm bg-brand-primary text-brand-warm transition-transform group-hover:scale-[1.03]">
            <Zap className="size-5" />
          </div>
          <div className="leading-tight">
            <span className="block font-heading text-sm font-bold tracking-tight text-brand-primary">
              Zana Hub
            </span>
            <span className="hidden text-[10px] font-medium uppercase tracking-widest text-muted-foreground sm:block">
              Engineering Solutions
            </span>
          </div>
        </Link>

        <NavigationMenu.Root className="relative hidden md:flex md:flex-1 md:justify-center">
          <NavigationMenu.List className="flex items-center gap-1">
            <NavigationMenu.Item>
              <NavLink href="/" label="Home" isActive={pathname === "/"} />
            </NavigationMenu.Item>

            <NavigationMenu.Item className="relative">
              <NavigationMenu.Trigger
                className={cn(
                  "link-underline flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors data-[state=open]:text-brand-primary",
                  isLearnActive
                    ? "text-brand-primary"
                    : "text-muted-foreground hover:text-brand-primary",
                )}
              >
                Learn
                <span className="text-[10px] opacity-60" aria-hidden>
                  ▾
                </span>
              </NavigationMenu.Trigger>
              <MegaPanel title="Online courses" links={learnLinks} />
            </NavigationMenu.Item>

            <NavigationMenu.Item className="relative">
              <NavigationMenu.Trigger
                className={cn(
                  "link-underline flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors data-[state=open]:text-brand-primary",
                  isTrainingActive
                    ? "text-brand-primary"
                    : "text-muted-foreground hover:text-brand-primary",
                )}
              >
                Training
                <span className="text-[10px] opacity-60" aria-hidden>
                  ▾
                </span>
              </NavigationMenu.Trigger>
              <MegaPanel title="Hands-on programs" links={trainingLinks} />
            </NavigationMenu.Item>

            {topLinks.map((link) => {
              const isActive =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <NavigationMenu.Item key={link.href}>
                  <NavLink
                    href={link.href}
                    label={link.label}
                    isActive={isActive}
                  />
                </NavigationMenu.Item>
              );
            })}
          </NavigationMenu.List>
          <NavigationMenu.Viewport className="absolute top-full left-1/2 -translate-x-1/2" />
        </NavigationMenu.Root>

        <div className="flex items-center gap-1 sm:gap-2">
          <Button
            variant="ghost"
            size="icon-sm"
            className="hidden text-muted-foreground hover:text-brand-primary sm:flex"
            aria-label="Search"
          >
            <Search className="size-4" />
          </Button>
          <NotificationBell />
          <Button
            variant="ghost"
            size="icon-sm"
            className="text-muted-foreground hover:text-brand-primary"
            aria-label="Cart"
            render={<Link href="/products/cart" />}
          >
            <ShoppingCart className="size-4" />
          </Button>
          <AuthButtons className="hidden sm:flex" dashboardPath={dashboardPath} />

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="md:hidden"
                  aria-label="Open menu"
                >
                  <Menu className="size-5" />
                </Button>
              }
            />
            <SheetContent side="right" className="w-80">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <AnimatePresence>
                {mobileOpen && (
                  <motion.nav
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-6 flex flex-col gap-1"
                  >
                    <MobileSection
                      pathname={pathname}
                      dashboardPath={dashboardPath}
                      onNavigate={() => setMobileOpen(false)}
                    />
                  </motion.nav>
                )}
              </AnimatePresence>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function MobileSection({
  pathname,
  dashboardPath,
  onNavigate,
}: {
  pathname: string;
  dashboardPath?: string;
  onNavigate: () => void;
}) {
  const allLinks = [
    { href: "/", label: "Home" },
    ...learnLinks.map((l) => ({ href: l.href, label: l.label })),
    ...trainingLinks.map((l) => ({ href: l.href, label: l.label })),
    ...topLinks,
  ];

  return (
    <>
      {allLinks.map((link) => {
        const isActive =
          pathname === link.href ||
          (link.href !== "/" && pathname.startsWith(link.href));
        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            className={cn(
              "rounded-sm px-3 py-2.5 text-sm font-medium transition-colors",
              isActive
                ? "bg-accent text-brand-primary"
                : "text-muted-foreground hover:bg-secondary",
            )}
          >
            {link.label}
          </Link>
        );
      })}
      <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
        <AuthButtons
          className="flex-col [&_button]:w-full"
          dashboardPath={dashboardPath}
        />
      </div>
    </>
  );
}
