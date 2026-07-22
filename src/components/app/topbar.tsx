"use client";

import { useState } from "react";
import { signOut, useSession } from "next-auth/react";
import { LogOut, User } from "lucide-react";

export function AppTopbar() {
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);

  return (
    <header className="flex h-16 items-center justify-between border-b border-border px-4 sm:px-6">
      <div />
      <div className="relative">
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-sm"
        >
          <User className="h-4 w-4" />
          {session?.user?.name ?? session?.user?.email}
        </button>
        {open && (
          <div className="absolute right-0 mt-2 w-48 rounded-lg border border-border bg-card p-1 shadow-md">
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-destructive hover:bg-secondary"
            >
              <LogOut className="h-4 w-4" />
              Đăng xuất
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
