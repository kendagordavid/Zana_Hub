"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, ShoppingCart, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/learn", label: "Learn" },
  { href: "/training", label: "Training" },
  { href: "/products", label: "Products" },
  { href: "/consultancy", label: "Consultancy" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="glass-header sticky top-0 z-50 supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex shrink-0 items-center gap-2">
          <div className="flex size-9 items-center justify-center rounded-xl bg-linear-to-br from-brand-indigo to-brand-navy text-brand-gold shadow-[0_4px_14px_rgba(30,27,75,0.35)] transition-transform group-hover:scale-105">
            <Zap className="size-5" />
          </div>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-brand-indigo">
              Zana Hub
            </span>
            <span className="hidden text-[10px] font-medium uppercase tracking-widest text-brand-cyan sm:block">
              Engineering Solutions
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-all",
                  isActive
                    ? "bg-linear-to-r from-brand-indigo/10 to-brand-cyan/10 text-brand-indigo shadow-sm"
                    : "text-muted-foreground hover:bg-secondary hover:text-brand-indigo",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <Button
            variant="ghost"
            size="icon-sm"
            className="hidden text-muted-foreground hover:text-brand-cyan sm:flex"
            aria-label="Search"
          >
            <Search className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            className="text-muted-foreground hover:text-brand-emerald"
            aria-label="Cart"
            render={<Link href="/products/cart" />}
          >
            <ShoppingCart className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="hidden text-muted-foreground hover:text-brand-indigo sm:inline-flex"
            render={<Link href="/sign-in" />}
          >
            Sign In
          </Button>
          <Button
            size="sm"
            className="btn-glow hidden border-0 bg-linear-to-r from-brand-gold to-brand-amber font-semibold text-brand-navy hover:from-brand-amber hover:to-brand-gold sm:inline-flex"
            render={<Link href="/register" />}
          >
            Register
          </Button>

          <Sheet>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon-sm" className="md:hidden" aria-label="Open menu">
                  <Menu className="size-5" />
                </Button>
              }
            />
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                      pathname === link.href ||
                        (link.href !== "/" && pathname.startsWith(link.href))
                        ? "bg-brand-indigo/10 text-brand-indigo"
                        : "text-muted-foreground hover:bg-secondary",
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="mt-4 flex flex-col gap-2 border-t pt-4">
                  <Button variant="outline" render={<Link href="/sign-in" />}>
                    Sign In
                  </Button>
                  <Button
                    className="btn-glow border-0 bg-linear-to-r from-brand-gold to-brand-amber font-semibold text-brand-navy"
                    render={<Link href="/register" />}
                  >
                    Register
                  </Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
