import type { Metadata } from "next";

import { Card, CardContent } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Admin Dashboard" };
export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [users, projects, documents, openAccessDocs] = await Promise.all([
    prisma.user.count(),
    prisma.project.count(),
    prisma.document.count(),
    prisma.document.count({ where: { oaStatus: { in: ["GOLD", "GREEN", "HYBRID", "BRONZE"] } } }),
  ]);

  const stats = [
    { label: "Người dùng", value: users },
    { label: "Dự án nghiên cứu", value: projects },
    { label: "Tài liệu đã lập chỉ mục", value: documents },
    { label: "Tài liệu Open Access", value: openAccessDocs },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="pt-6">
              <p className="text-3xl font-bold">{s.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
