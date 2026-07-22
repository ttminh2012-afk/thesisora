import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
const REFRESH_FREQUENCY_SECONDS = 60;

export async function GET() {
  const [articlesIndexed, openAccessPapers, projects, users, institutions] = await Promise.all([
    prisma.document.count(),
    prisma.document.count({ where: { oaStatus: { in: ["GOLD", "GREEN", "HYBRID", "BRONZE"] } } }),
    prisma.project.count(),
    prisma.user.count(),
    prisma.profile.findMany({
      where: { institution: { not: null } },
      distinct: ["institution"],
      select: { institution: true },
    }),
  ]);

  return NextResponse.json({
    articlesIndexed,
    openAccessPapers,
    journals: await prisma.document
      .findMany({ distinct: ["venue"], where: { venue: { not: null } }, select: { venue: true } })
      .then((r) => r.length),
    universities: institutions.length,
    countries: 1,
    researchProjects: projects,
    totalResearchers: users,
    source: "Thesisora internal database",
    lastUpdated: new Date().toISOString(),
    refreshFrequencySeconds: REFRESH_FREQUENCY_SECONDS,
  });
}
