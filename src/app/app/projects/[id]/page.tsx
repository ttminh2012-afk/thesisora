import { getServerSession } from "next-auth";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

import { ProjectDetailClient } from "./project-detail-client";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const project = await prisma.project.findUnique({ where: { id } });
  return { title: project?.title ?? "Project" };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) notFound();

  const membership = await prisma.projectMember.findUnique({
    where: { projectId_userId: { projectId: id, userId: session.user.id } },
  });
  if (!membership) notFound();

  const project = await prisma.project.findUnique({
    where: { id },
    include: {
      matrixRows: { include: { document: true }, orderBy: { createdAt: "desc" } },
    },
  });
  if (!project) notFound();

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-2xl font-bold">{project.title}</h1>
      <div className="mt-6">
        <ProjectDetailClient
          project={{
            id: project.id,
            title: project.title,
            description: project.description,
            stage: project.stage,
            matrixRows: project.matrixRows.map((row) => ({
              id: row.id,
              researchProblem: row.researchProblem ?? "",
              theory: row.theory ?? "",
              sample: row.sample ?? "",
              methods: row.methods ?? "",
              mainResults: row.mainResults ?? "",
              limitations: row.limitations ?? "",
              researchGap: row.researchGap ?? "",
              document: {
                id: row.document.id,
                title: row.document.title,
                year: row.document.year,
                authors: row.document.authors as string[],
              },
            })),
          }}
        />
      </div>
    </div>
  );
}
