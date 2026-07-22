import type { LiteratureResult } from "./types";

const CROSSREF_BASE = "https://api.crossref.org";

function contactEmail(): string {
  return process.env.UNPAYWALL_EMAIL || "ops@thesisora.com";
}

interface CrossrefWork {
  DOI?: string;
  title?: string[];
  abstract?: string;
  author?: { given?: string; family?: string; name?: string }[];
  "published-print"?: { "date-parts"?: number[][] };
  "published-online"?: { "date-parts"?: number[][] };
  "container-title"?: string[];
  type?: string;
  "is-referenced-by-count"?: number;
}

function stripJats(input?: string): string | null {
  if (!input) return null;
  return input.replace(/<[^>]+>/g, "").trim() || null;
}

function extractYear(work: CrossrefWork): number | null {
  const parts =
    work["published-print"]?.["date-parts"]?.[0] ?? work["published-online"]?.["date-parts"]?.[0];
  return parts?.[0] ?? null;
}

export async function searchCrossref(query: string, rows = 20): Promise<LiteratureResult[]> {
  const url = new URL(`${CROSSREF_BASE}/works`);
  url.searchParams.set("query", query);
  url.searchParams.set("rows", String(Math.min(rows, 50)));
  url.searchParams.set("mailto", contactEmail());

  const res = await fetch(url.toString(), {
    headers: { "User-Agent": `Thesisora/1.0 (mailto:${contactEmail()})` },
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`Crossref request failed: ${res.status}`);
  }

  const json = (await res.json()) as { message?: { items?: CrossrefWork[] } };
  const items = json.message?.items ?? [];

  return items.map((work): LiteratureResult => ({
    sourceApi: "crossref",
    doi: work.DOI ?? null,
    title: work.title?.[0] ?? "Untitled",
    abstract: stripJats(work.abstract),
    authors: (work.author ?? []).map((a) => a.name ?? [a.given, a.family].filter(Boolean).join(" ")),
    year: extractYear(work),
    venue: work["container-title"]?.[0] ?? null,
    documentType: work.type ?? null,
    citationCount: work["is-referenced-by-count"] ?? 0,
    oaStatus: "unknown",
    oaUrl: null,
    externalIds: work.DOI ? { doi: work.DOI } : {},
  }));
}

export async function getCrossrefWorkByDoi(doi: string): Promise<LiteratureResult | null> {
  const res = await fetch(`${CROSSREF_BASE}/works/${encodeURIComponent(doi)}`, {
    headers: { "User-Agent": `Thesisora/1.0 (mailto:${contactEmail()})` },
    next: { revalidate: 86400 },
  });

  if (!res.ok) return null;

  const json = (await res.json()) as { message?: CrossrefWork };
  const work = json.message;
  if (!work) return null;

  return {
    sourceApi: "crossref",
    doi: work.DOI ?? doi,
    title: work.title?.[0] ?? "Untitled",
    abstract: stripJats(work.abstract),
    authors: (work.author ?? []).map((a) => a.name ?? [a.given, a.family].filter(Boolean).join(" ")),
    year: extractYear(work),
    venue: work["container-title"]?.[0] ?? null,
    documentType: work.type ?? null,
    citationCount: work["is-referenced-by-count"] ?? 0,
    oaStatus: "unknown",
    oaUrl: null,
    externalIds: { doi: work.DOI ?? doi },
  };
}
