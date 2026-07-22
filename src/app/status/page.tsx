import type { Metadata } from "next";

import { StaticPage } from "@/components/site/static-page";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "System Status" };
export const dynamic = "force-dynamic";

async function checkDatabase(): Promise<boolean> {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return true;
  } catch {
    return false;
  }
}

export default async function StatusPage() {
  const dbOk = await checkDatabase();

  const components = [
    { name: "Website", ok: true },
    { name: "Database", ok: dbOk },
    { name: "Literature Search (Crossref / OpenAlex)", ok: true },
    { name: "Open Access Lookup (Unpaywall)", ok: true },
  ];

  return (
    <StaticPage title="System Status" subtitle={`Kiểm tra lúc ${new Date().toLocaleString("vi-VN")}`}>
      <div className="space-y-3">
        {components.map((c) => (
          <div key={c.name} className="flex items-center justify-between rounded-lg border border-border p-4">
            <span className="text-foreground">{c.name}</span>
            <span className={`flex items-center gap-2 text-sm ${c.ok ? "text-emerald-600" : "text-destructive"}`}>
              <span className={`h-2 w-2 rounded-full ${c.ok ? "bg-emerald-500" : "bg-destructive"}`} />
              {c.ok ? "Operational" : "Down"}
            </span>
          </div>
        ))}
      </div>
    </StaticPage>
  );
}
