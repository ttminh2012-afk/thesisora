import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  institution: z.string().trim().max(200).optional(),
  researchExperience: z.string().trim().max(2000).optional(),
  academicLevel: z.enum(["STUDENT", "MASTERS", "DOCTORAL", "FACULTY"]),
  discipline: z.string().trim().max(120).optional(),
  projectTitle: z.string().trim().min(1).max(300),
  projectDescription: z.string().trim().max(2000).optional(),
  researchType: z.string().trim().max(120).optional(),
  preferredLanguage: z.string().trim().max(10),
  preferredCitationStyle: z.string().trim().max(20),
  preferredAnalysisSoftware: z.string().trim().max(120).optional(),
  publicationTarget: z.string().trim().max(300).optional(),
});

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Dữ liệu không hợp lệ.", issues: parsed.error.flatten() }, { status: 400 });
  }

  const data = parsed.data;

  const project = await prisma.$transaction(async (tx) => {
    await tx.profile.upsert({
      where: { userId: session.user.id },
      create: {
        userId: session.user.id,
        institution: data.institution || null,
        researchExperience: data.researchExperience || null,
        academicLevel: data.academicLevel,
        discipline: data.discipline || null,
        preferredLanguage: data.preferredLanguage,
        preferredCitationStyle: data.preferredCitationStyle,
        preferredAnalysisSoftware: data.preferredAnalysisSoftware || null,
        publicationTarget: data.publicationTarget || null,
      },
      update: {
        institution: data.institution || null,
        researchExperience: data.researchExperience || null,
        academicLevel: data.academicLevel,
        discipline: data.discipline || null,
        preferredLanguage: data.preferredLanguage,
        preferredCitationStyle: data.preferredCitationStyle,
        preferredAnalysisSoftware: data.preferredAnalysisSoftware || null,
        publicationTarget: data.publicationTarget || null,
      },
    });

    const created = await tx.project.create({
      data: {
        title: data.projectTitle,
        description: data.projectDescription || null,
        researchType: data.researchType || null,
        researchLevel: data.academicLevel,
        ownerId: session.user.id,
        members: { create: { userId: session.user.id, role: "OWNER" } },
      },
    });

    await tx.activityEvent.create({
      data: { type: "PROJECT_CREATED", message: `Dự án mới được tạo: "${created.title}"` },
    });

    return created;
  });

  return NextResponse.json({ ok: true, projectId: project.id });
}
