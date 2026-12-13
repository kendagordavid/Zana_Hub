"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import {
  ChevronDown,
  LayoutDashboard,
  Menu,
  ShoppingCart,
  Zap,
} from "lucide-react";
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
import { companyLinks } from "@/lib/site";
import { cn } from "@/lib/utils";

const courseSubject = (category: string) =>
  `/learn?category=${encodeURIComponent(category)}`;

const learnLinks = [
  { href: "/learn", label: "All courses", description: "Browse the full catalog" },
  {
    href: "/learn/smart-home-automation",
    label: "Smart Home Automation",
    description: "Lighting, sensors, locks, and cameras",
  },
  {
    href: courseSubject("HVAC & refrigeration"),
    label: "HVAC & Refrigeration",
    description: "Air conditioning, fridges, and cold rooms",
  },
  {
    href: courseSubject("Security systems"),
    label: "CCTV & Access Control",
    description: "Cameras, RFID, NFC, and biometrics",
  },
  {
    href: courseSubject("Renewable energy"),
    label: "Solar & Wind Energy",
    description: "Solar PV and small wind systems",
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
  {
    href: "/learn/iot-smart-access-systems",
    label: "IoT Smart Access",
    description: "Connected locks and remote access",
  },
];

const trainingLinks = [
  { href: "/training", label: "All programs", description: "Workshops and certifications" },
  {
    href: "/training/door-automation-certification",
    label: "Door Automation Certification",
    description: "Commercial door systems",
  },
  {
    href: "/training/access-control-bootcamp",
    label: "Access Control Bootcamp",
    description: "Readers, locks, and controllers",
  },
];

/* The flagship gate course has its own top-level section */
const gateLink = { href: "/gate-automation", label: "Gate Automation" };

const topLinks = [
  { href: "/products", label: "Products" },
  { href: "/consultancy", label: "Services" },
];

const triggerClassName = cn(
  "group inline-flex h-9 items-center justify-center gap-1 rounded-sm px-3 py-2 text-sm font-medium transition-colors",
  "text-muted-foreground hover:bg-accent hover:text-brand-primary",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/30",
  "data-[state=open]:bg-accent data-[state=open]:text-brand-primary",
);

function NavLink({
  href,
  label,
  isActive,
  isNew = false,
}: {
  href: string;
  label: string;
  isActive: boolean;
  isNew?: boolean;
}) {
  return (
    <NavigationMenu.Item>
      <NavigationMenu.Link asChild active={isActive}>
        <Link
          href={href}
          data-active={isActive}
          className={cn(
            "link-underline inline-flex h-9 items-center rounded-sm px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors",
            isActive
              ? "text-brand-primary"
              : "text-muted-foreground hover:bg-accent hover:text-brand-primary",
          )}
        >
          {label}
          {isNew && <span className="live-dot ml-2" aria-label="New" />}
        </Link>
      </NavigationMenu.Link>
    </NavigationMenu.Item>
  );
}

function DropdownPanel({
  title,
  links,
  columns = 1,
}: {
  title: string;
  links: readonly { href: string; label: string; description: string }[];
  columns?: 1 | 2;
}) {
  return (
    <NavigationMenu.Content
      className={cn("p-2", columns === 2 ? "w-[560px]" : "w-[320px]")}
    >
      <p className="px-3 py-2 text-caption font-semibold text-brand-primary">
        {title}
      </p>
      <ul className={cn("grid gap-0.5", columns === 2 && "grid-cols-2")}>
        {links.map((link) => (
          <li key={link.href}>
            <NavigationMenu.Link asChild>
              <Link
                href={link.href}
                className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-accent focus-visible:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/30"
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
  const isCompanyActive = companyLinks.some((link) => pathname === link.href);

  return (
    <header
      data-scrolled={scrolled}
      className="glass-header sticky top-0 z-50"
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-lg bg-brand-primary text-white shadow-sm transition-transform group-hover:scale-[1.04]">
            <Zap className="size-5" />
          </div>
          <div className="leading-tight">
            <span className="block font-heading text-base font-extrabold tracking-tight text-brand-primary">
              Zana Hub
            </span>
            <span className="hidden text-[10px] font-medium uppercase tracking-widest text-muted-foreground sm:block">
              Engineering Solutions
            </span>
          </div>
        </Link>

        <NavigationMenu.Root
          delayDuration={80}
          skipDelayDuration={400}
          className="relative z-[60] hidden max-w-max flex-1 justify-center xl:flex"
        >
          <NavigationMenu.List className="flex list-none items-center justify-center gap-1">
            <NavLink href="/" label="Home" isActive={pathname === "/"} />
            <NavLink
              href={gateLink.href}
              label={gateLink.label}
              isActive={pathname.startsWith(gateLink.href)}
              isNew
            />

            <NavigationMenu.Item value="learn">
              <NavigationMenu.Trigger
                className={cn(
                  triggerClassName,
                  isLearnActive && "text-brand-primary",
                )}
              >
                Learn
                <ChevronDown
                  className="size-3.5 opacity-70 transition-transform duration-200 group-data-[state=open]:rotate-180"
                  aria-hidden
                />
              </NavigationMenu.Trigger>
              <DropdownPanel title="Online courses" links={learnLinks} columns={2} />
            </NavigationMenu.Item>

            <NavigationMenu.Item value="training">
              <NavigationMenu.Trigger
                className={cn(
                  triggerClassName,
                  isTrainingActive && "text-brand-primary",
                )}
              >
                Training
                <ChevronDown
                  className="size-3.5 opacity-70 transition-transform duration-200 group-data-[state=open]:rotate-180"
                  aria-hidden
                />
              </NavigationMenu.Trigger>
              <DropdownPanel title="Hands-on programs" links={trainingLinks} />
            </NavigationMenu.Item>

            {topLinks.map((link) => {
              const isActive =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <NavLink
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  isActive={isActive}
                />
              );
            })}

            <NavigationMenu.Item value="company">
              <NavigationMenu.Trigger
                className={cn(
                  triggerClassName,
                  isCompanyActive && "text-brand-primary",
                )}
              >
                Company
                <ChevronDown
                  className="size-3.5 opacity-70 transition-transform duration-200 group-data-[state=open]:rotate-180"
                  aria-hidden
                />
              </NavigationMenu.Trigger>
              <DropdownPanel title="Zana Hub" links={companyLinks} />
            </NavigationMenu.Item>
          </NavigationMenu.List>

          <div className="absolute top-full left-1/2 flex w-full -translate-x-1/2 justify-center perspective-[2000px]">
            <NavigationMenu.Viewport
              className={cn(
                "relative mt-2 origin-top overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-lg",
                "h-[var(--radix-navigation-menu-viewport-height)] w-full transition-[width,height] duration-200 ease-out",
                "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
                "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
                "xl:w-[var(--radix-navigation-menu-viewport-width)]",
              )}
            />
          </div>
        </NavigationMenu.Root>

        <div className="flex items-center gap-1 sm:gap-2">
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
                  className="xl:hidden"
                  aria-label="Open menu"
                >
                  <Menu className="size-5" />
                </Button>
              }
            />
            <SheetContent side="right" className="w-80 overflow-y-auto">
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
  const linkClass = (href: string) =>
    cn(
      "block rounded-sm px-3 py-2.5 text-sm font-medium transition-colors",
      pathname === href ||
        (href !== "/" && pathname.startsWith(href))
        ? "bg-accent text-brand-primary"
        : "text-muted-foreground hover:bg-secondary",
    );

  return (
    <>
      <Link href="/" onClick={onNavigate} className={linkClass("/")}>
        Home
      </Link>
      <Link
        href={gateLink.href}
        onClick={onNavigate}
        className={cn(linkClass(gateLink.href), "flex items-center")}
      >
        {gateLink.label}
        <span className="ml-auto rounded-full bg-brand-navy px-2 py-0.5 text-[10px] font-semibold text-brand-neon">
          New
        </span>
      </Link>

      <p className="mt-4 px-3 text-caption font-semibold text-brand-primary">
        Learn
      </p>
      {learnLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={onNavigate}
          className={linkClass(link.href)}
        >
          {link.label}
        </Link>
      ))}

      <p className="mt-4 px-3 text-caption font-semibold text-brand-primary">
        Training
      </p>
      {trainingLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={onNavigate}
          className={linkClass(link.href)}
        >
          {link.label}
        </Link>
      ))}

      <p className="mt-4 px-3 text-caption font-semibold text-brand-primary">
        More
      </p>
      {topLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={onNavigate}
          className={linkClass(link.href)}
        >
          {link.label}
        </Link>
      ))}

      <p className="mt-4 px-3 text-caption font-semibold text-brand-primary">
        Company
      </p>
      {companyLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={onNavigate}
          className={linkClass(link.href)}
        >
          {link.label}
        </Link>
      ))}

      <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
        <AuthButtons
          className="flex-col [&_button]:w-full"
          dashboardPath={dashboardPath}
        />
      </div>
    </>
  );
}
