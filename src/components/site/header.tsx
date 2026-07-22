"use client";

import Link from "next/link";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { Menu, X } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/features", label: "Features" },
  { href: "/research", label: "Research" },
  { href: "/solutions/students", label: "Solutions" },
  { href: "/pricing", label: "Pricing" },
  { href: "/resources/blog", label: "Resources" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const { data: session, status } = useSession();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            T
          </span>
          Thesisora
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <span className="text-xs text-muted-foreground">VI | EN</span>
          {status === "authenticated" && session ? (
            <Link href="/app/dashboard" className="text-sm font-medium hover:text-primary">
              Dashboard
            </Link>
          ) : (
            <>
              <Link href="/sign-in" className="text-sm font-medium hover:text-primary">
                Sign In
              </Link>
              <Link href="/sign-up" className={buttonVariants({ size: "sm" })}>
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          className="md:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div className={cn("border-t border-border md:hidden", open ? "block" : "hidden")}>
        <nav className="flex flex-col gap-1 px-4 py-3">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-md px-2 py-2 text-sm hover:bg-secondary">
              {item.label}
            </Link>
          ))}
          <div className="mt-2 flex gap-2 border-t border-border pt-3">
            <Link href="/sign-in" className="flex-1 rounded-md border border-border px-2 py-2 text-center text-sm">
              Sign In
            </Link>
            <Link
              href="/sign-up"
              className="flex-1 rounded-md bg-primary px-2 py-2 text-center text-sm text-primary-foreground"
            >
              Get Started
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
