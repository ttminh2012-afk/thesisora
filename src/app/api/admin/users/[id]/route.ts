import { NextResponse } from "next/server";
import { z } from "zod";

import { requireAdminSession } from "@/lib/admin";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  role: z.enum(["USER", "SUPERVISOR", "INSTITUTION_ADMIN", "ADMIN", "SUPER_ADMIN"]),
});

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  // Only a SUPER_ADMIN may grant ADMIN/SUPER_ADMIN roles.
  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Dữ liệu không hợp lệ." }, { status: 400 });

  if ((parsed.data.role === "ADMIN" || parsed.data.role === "SUPER_ADMIN") && session.user.role !== "SUPER_ADMIN") {
    return NextResponse.json({ error: "Chỉ SUPER_ADMIN mới có thể cấp quyền quản trị." }, { status: 403 });
  }

  const { id } = await params;
  const user = await prisma.user.update({ where: { id }, data: { role: parsed.data.role } });

  await prisma.auditLog.create({
    data: {
      actorId: session.user.id,
      action: "user.role_changed",
      target: user.id,
      metadata: { newRole: parsed.data.role },
    },
  });

  return NextResponse.json({ ok: true, user });
}
