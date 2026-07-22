import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { lookupOpenAccess } from "@/lib/literature/unpaywall";
import { prisma } from "@/lib/prisma";

import { ReaderClient } from "./reader-client";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ documentId: string }>;
}): Promise<Metadata> {
  const { documentId } = await params;
  const document = await prisma.document.findUnique({ where: { id: documentId } });
  return { title: document?.title ?? "Reader" };
}

export default async function ReaderPage({ params }: { params: Promise<{ documentId: string }> }) {
  const { documentId } = await params;

  const document = await prisma.document.findUnique({ where: { id: documentId } });
  if (!document) notFound();

  let pdfUrl: string | null = null;
  if (document.doi) {
    try {
      const oa = await lookupOpenAccess(document.doi);
      pdfUrl = oa?.bestLocation?.url ?? null;
    } catch {
      pdfUrl = null;
    }
  }

  return (
    <ReaderClient
      document={{
        id: document.id,
        title: document.title,
        abstract: document.abstract,
        authors: document.authors as string[],
        year: document.year,
        venue: document.venue,
        doi: document.doi,
      }}
      pdfUrl={pdfUrl}
    />
  );
}
