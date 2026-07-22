import { getServerSession } from "next-auth";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { BookMarked, FolderKanban, Plus, Search } from "lucide-react";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/sign-in");

  const profile = await prisma.profile.findUnique({ where: { userId: session.user.id } });
  if (!profile) redirect("/onboarding/profile");

  const [projects, savedItemsCount, recentItems] = await Promise.all([
    prisma.project.findMany({
      where: { members: { some: { userId: session.user.id } } },
      orderBy: { updatedAt: "desc" },
      take: 4,
    }),
    prisma.collectionItem.count({ where: { collection: { userId: session.user.id } } }),
    prisma.collectionItem.findMany({
      where: { collection: { userId: session.user.id } },
      orderBy: { addedAt: "desc" },
      take: 5,
      include: { document: true },
    }),
  ]);

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Chào mừng trở lại, {session.user.name ?? "bạn"}</h1>
        <p className="mt-1 text-sm text-muted-foreground">Tổng quan hoạt động nghiên cứu của bạn.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-4 pt-6">
            <FolderKanban className="h-8 w-8 text-primary" />
            <div>
              <p className="text-2xl font-bold">{projects.length}</p>
              <p className="text-sm text-muted-foreground">Dự án đang hoạt động</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 pt-6">
            <BookMarked className="h-8 w-8 text-primary" />
            <div>
              <p className="text-2xl font-bold">{savedItemsCount}</p>
              <p className="text-sm text-muted-foreground">Tài liệu đã lưu</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex flex-col justify-center gap-2 pt-6">
            <Link href="/app/search" className={buttonVariants({ size: "sm" })}>
              <Search className="h-4 w-4" /> Tìm tài liệu mới
            </Link>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Dự án gần đây</CardTitle>
            <Link href="/app/projects" className={buttonVariants({ variant: "ghost", size: "sm" })}>
              <Plus className="h-4 w-4" /> Xem tất cả
            </Link>
          </CardHeader>
          <CardContent className="space-y-2">
            {projects.length === 0 ? (
              <p className="text-sm text-muted-foreground">Chưa có dự án nào.</p>
            ) : (
              projects.map((p) => (
                <Link
                  key={p.id}
                  href={`/app/projects/${p.id}`}
                  className="flex items-center justify-between rounded-lg border border-border p-3 hover:bg-secondary/50"
                >
                  <span className="text-sm font-medium">{p.title}</span>
                  <Badge variant="outline">{p.stage}</Badge>
                </Link>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Tài liệu mới lưu</CardTitle>
            <Link href="/app/library" className={buttonVariants({ variant: "ghost", size: "sm" })}>
              Xem thư viện
            </Link>
          </CardHeader>
          <CardContent className="space-y-2">
            {recentItems.length === 0 ? (
              <p className="text-sm text-muted-foreground">Chưa có tài liệu nào được lưu.</p>
            ) : (
              recentItems.map((item) => (
                <Link
                  key={item.id}
                  href={`/app/reader/${item.document.id}`}
                  className="block rounded-lg border border-border p-3 hover:bg-secondary/50"
                >
                  <p className="line-clamp-1 text-sm font-medium">{item.document.title}</p>
                  <p className="text-xs text-muted-foreground">{formatDate(item.addedAt)}</p>
                </Link>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
