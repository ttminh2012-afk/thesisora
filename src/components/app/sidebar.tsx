"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookMarked,
  LayoutDashboard,
  Search,
  Settings,
  FolderKanban,
} from "lucide-react";

import { cn } from "@/lib/utils";

const NAV = [
  { href: "/app/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/app/search", label: "Search", icon: Search },
  { href: "/app/library", label: "Library", icon: BookMarked },
  { href: "/app/projects", label: "Projects", icon: FolderKanban },
  { href: "/app/settings", label: "Settings", icon: Settings },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-60 shrink-0 border-r border-border md:block">
      <div className="flex h-16 items-center gap-2 px-6 font-bold">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          T
        </span>
        Thesisora
      </div>
      <nav className="space-y-1 px-3 py-2">
        {NAV.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
