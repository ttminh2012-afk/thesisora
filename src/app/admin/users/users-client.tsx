"use client";

import { useEffect, useState } from "react";

import { Select } from "@/components/ui/select";
import { formatDate } from "@/lib/utils";

interface AdminUser {
  id: string;
  name: string | null;
  email: string;
  role: string;
  emailVerified: string | null;
  createdAt: string;
  _count: { ownedProjects: number };
}

const ROLES = ["USER", "SUPERVISOR", "INSTITUTION_ADMIN", "ADMIN", "SUPER_ADMIN"];

export function UsersClient() {
  const [users, setUsers] = useState<AdminUser[] | null>(null);

  async function load() {
    const res = await fetch("/api/admin/users");
    if (res.ok) setUsers((await res.json()).users);
  }

  useEffect(() => {
    load();
  }, []);

  async function updateRole(id: string, role: string) {
    const res = await fetch(`/api/admin/users/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role }),
    });
    if (res.ok) load();
  }

  if (!users) return <div className="h-40 animate-pulse rounded-xl bg-muted" />;

  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-sm">
        <thead className="bg-secondary/50 text-left text-xs uppercase text-muted-foreground">
          <tr>
            <th className="p-3">Tên</th>
            <th className="p-3">Email</th>
            <th className="p-3">Vai trò</th>
            <th className="p-3">Xác minh</th>
            <th className="p-3">Dự án</th>
            <th className="p-3">Tham gia</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id} className="border-t border-border">
              <td className="p-3">{u.name ?? "—"}</td>
              <td className="p-3">{u.email}</td>
              <td className="p-3">
                <Select className="h-8 w-40 text-xs" value={u.role} onChange={(e) => updateRole(u.id, e.target.value)}>
                  {ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </Select>
              </td>
              <td className="p-3">{u.emailVerified ? "✓" : "—"}</td>
              <td className="p-3">{u._count.ownedProjects}</td>
              <td className="p-3">{formatDate(u.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
