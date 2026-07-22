import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  text: z.string().trim().min(1).max(4000),
  page: z.number().int().positive().nullable().optional(),
  color: z.string().max(20).optional(),
  note: z.string().max(2000).nullable().optional(),
});

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const highlights = await prisma.highlight.findMany({
    where: { documentId: id, userId: session.user.id },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ highlights });
}

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Dữ liệu không hợp lệ." }, { status: 400 });

  const highlight = await prisma.highlight.create({
    data: { documentId: id, userId: session.user.id, ...parsed.data },
  });

  return NextResponse.json({ ok: true, highlight });
}
