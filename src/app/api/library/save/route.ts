import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  doi: z.string().trim().nullable().optional(),
  title: z.string().trim().min(1),
  abstract: z.string().trim().nullable().optional(),
  authors: z.array(z.string()).default([]),
  year: z.number().int().nullable().optional(),
  venue: z.string().trim().nullable().optional(),
  documentType: z.string().trim().nullable().optional(),
  citationCount: z.number().int().default(0),
  oaStatus: z.enum(["gold", "green", "hybrid", "bronze", "closed", "unknown"]).default("unknown"),
  sourceApi: z.string().trim().nullable().optional(),
  externalIds: z.record(z.string()).default({}),
});

async function getOrCreateDefaultCollection(userId: string) {
  const existing = await prisma.collection.findFirst({
    where: { userId, projectId: null, name: "My Library" },
  });
  if (existing) return existing;
  return prisma.collection.create({ data: { userId, name: "My Library", description: "Thư viện mặc định" } });
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Dữ liệu không hợp lệ." }, { status: 400 });
  }

  const data = parsed.data;
  const oaStatusUpper = data.oaStatus.toUpperCase() as
    | "GOLD"
    | "GREEN"
    | "HYBRID"
    | "BRONZE"
    | "CLOSED"
    | "UNKNOWN";

  const document = data.doi
    ? await prisma.document.upsert({
        where: { doi: data.doi },
        create: {
          doi: data.doi,
          title: data.title,
          abstract: data.abstract,
          authors: data.authors,
          year: data.year,
          venue: data.venue,
          documentType: data.documentType,
          citationCount: data.citationCount,
          oaStatus: oaStatusUpper,
          sourceApi: data.sourceApi,
          externalIds: data.externalIds,
        },
        update: {
          citationCount: data.citationCount,
          oaStatus: oaStatusUpper,
        },
      })
    : await prisma.document.create({
        data: {
          title: data.title,
          abstract: data.abstract,
          authors: data.authors,
          year: data.year,
          venue: data.venue,
          documentType: data.documentType,
          citationCount: data.citationCount,
          oaStatus: oaStatusUpper,
          sourceApi: data.sourceApi,
          externalIds: data.externalIds,
        },
      });

  const collection = await getOrCreateDefaultCollection(session.user.id);

  const item = await prisma.collectionItem.upsert({
    where: { collectionId_documentId: { collectionId: collection.id, documentId: document.id } },
    create: { collectionId: collection.id, documentId: document.id },
    update: {},
  });

  return NextResponse.json({ ok: true, documentId: document.id, itemId: item.id });
}
