import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

import { authOptions } from "@/lib/auth";
import { toBibTeX, toRIS } from "@/lib/literature/export";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const format = searchParams.get("format") === "ris" ? "ris" : "bibtex";

  const items = await prisma.collectionItem.findMany({
    where: { collection: { userId: session.user.id } },
    include: { document: true },
    distinct: ["documentId"],
  });

  const documents = items.map((i) => i.document);
  const body = format === "ris" ? toRIS(documents) : toBibTeX(documents);
  const ext = format === "ris" ? "ris" : "bib";

  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `attachment; filename="thesisora-library.${ext}"`,
    },
  });
}
