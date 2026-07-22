import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  institution: z.string().trim().max(200).optional(),
  discipline: z.string().trim().max(120).optional(),
  academicLevel: z.enum(["STUDENT", "MASTERS", "DOCTORAL", "FACULTY"]).optional(),
  preferredLanguage: z.string().trim().max(10).optional(),
  preferredCitationStyle: z.string().trim().max(20).optional(),
  preferredAnalysisSoftware: z.string().trim().max(120).optional(),
  publicationTarget: z.string().trim().max(300).optional(),
});

export async function PATCH(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Dữ liệu không hợp lệ." }, { status: 400 });

  const profile = await prisma.profile.update({
    where: { userId: session.user.id },
    data: parsed.data,
  });

  return NextResponse.json({ ok: true, profile });
}
