import { NextResponse } from "next/server";

import { searchCrossref } from "@/lib/literature/crossref";
import { searchOpenAlex } from "@/lib/literature/openalex";
import type { LiteratureResult } from "@/lib/literature/types";
import { prisma } from "@/lib/prisma";

function dedupe(results: LiteratureResult[]): LiteratureResult[] {
  const seen = new Map<string, LiteratureResult>();
  for (const r of results) {
    const key = r.doi ? r.doi.toLowerCase() : `${r.sourceApi}:${r.title.toLowerCase()}`;
    const existing = seen.get(key);
    if (!existing) {
      seen.set(key, r);
    } else if (r.abstract && !existing.abstract) {
      seen.set(key, { ...existing, abstract: r.abstract, oaStatus: existing.oaStatus === "unknown" ? r.oaStatus : existing.oaStatus });
    }
  }
  return Array.from(seen.values());
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim();

  if (!query || query.length < 2) {
    return NextResponse.json({ error: "Vui lòng nhập từ khoá tìm kiếm (tối thiểu 2 ký tự)." }, { status: 400 });
  }

  const [crossrefResult, openAlexResult] = await Promise.allSettled([
    searchCrossref(query, 20),
    searchOpenAlex(query, 20),
  ]);

  const results: LiteratureResult[] = [
    ...(crossrefResult.status === "fulfilled" ? crossrefResult.value : []),
    ...(openAlexResult.status === "fulfilled" ? openAlexResult.value : []),
  ];

  const merged = dedupe(results).sort((a, b) => b.citationCount - a.citationCount);

  prisma.activityEvent
    .create({ data: { type: "ARTICLE_INDEXED", message: `Tìm kiếm mới: "${query}" (${merged.length} kết quả)` } })
    .catch(() => undefined);

  return NextResponse.json({
    query,
    count: merged.length,
    results: merged.slice(0, 40),
    errors: {
      crossref: crossrefResult.status === "rejected" ? String(crossrefResult.reason) : null,
      openalex: openAlexResult.status === "rejected" ? String(openAlexResult.reason) : null,
    },
  });
}
