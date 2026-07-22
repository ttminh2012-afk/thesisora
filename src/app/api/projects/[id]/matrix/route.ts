import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

async function assertMembership(projectId: string, userId: string) {
  return prisma.projectMember.findUnique({ where: { projectId_userId: { projectId, userId } } });
}

const createSchema = z.object({ documentId: z.string().min(1) });

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id: projectId } = await params;
  const membership = await assertMembership(projectId, session.user.id);
  if (!membership) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const body = await request.json().catch(() => null);
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Dữ liệu không hợp lệ." }, { status: 400 });

  const row = await prisma.literatureMatrixRow.upsert({
    where: { projectId_documentId: { projectId, documentId: parsed.data.documentId } },
    create: { projectId, documentId: parsed.data.documentId },
    update: {},
    include: { document: true },
  });

  return NextResponse.json({ ok: true, row });
}
