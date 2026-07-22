import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const patchSchema = z.object({
  readingStatus: z.enum(["UNREAD", "READING", "READ", "EXTRACTED", "CITED", "EXCLUDED", "ARCHIVED"]).optional(),
  note: z.string().max(4000).nullable().optional(),
  tags: z.array(z.string()).optional(),
});

async function assertOwnership(itemId: string, userId: string) {
  const item = await prisma.collectionItem.findUnique({
    where: { id: itemId },
    include: { collection: true },
  });
  if (!item || item.collection.userId !== userId) return null;
  return item;
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const item = await assertOwnership(id, session.user.id);
  if (!item) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const body = await request.json().catch(() => null);
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Dữ liệu không hợp lệ." }, { status: 400 });
  }

  const updated = await prisma.collectionItem.update({
    where: { id },
    data: parsed.data,
  });

  return NextResponse.json({ ok: true, item: updated });
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const item = await assertOwnership(id, session.user.id);
  if (!item) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  await prisma.collectionItem.delete({ where: { id } });

  return NextResponse.json({ ok: true });
}
