import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

async function assertMembership(projectId: string, userId: string) {
  return prisma.projectMember.findUnique({ where: { projectId_userId: { projectId, userId } } });
}

const patchSchema = z.object({
  researchProblem: z.string().max(2000).nullable().optional(),
  theory: z.string().max(2000).nullable().optional(),
  sample: z.string().max(1000).nullable().optional(),
  dataPeriod: z.string().max(200).nullable().optional(),
  variables: z.string().max(2000).nullable().optional(),
  methods: z.string().max(2000).nullable().optional(),
  mainResults: z.string().max(2000).nullable().optional(),
  limitations: z.string().max(2000).nullable().optional(),
  researchGap: z.string().max(2000).nullable().optional(),
  evidenceStrength: z.string().max(50).nullable().optional(),
  relevance: z.string().max(50).nullable().optional(),
  citationStatus: z.string().max(50).nullable().optional(),
});

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string; rowId: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id: projectId, rowId } = await params;
  const membership = await assertMembership(projectId, session.user.id);
  if (!membership) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const body = await request.json().catch(() => null);
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Dữ liệu không hợp lệ." }, { status: 400 });

  const row = await prisma.literatureMatrixRow.update({
    where: { id: rowId, projectId },
    data: parsed.data,
  });

  return NextResponse.json({ ok: true, row });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string; rowId: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id: projectId, rowId } = await params;
  const membership = await assertMembership(projectId, session.user.id);
  if (!membership) return NextResponse.json({ error: "Not found" }, { status: 404 });

  await prisma.literatureMatrixRow.delete({ where: { id: rowId, projectId } });

  return NextResponse.json({ ok: true });
}
