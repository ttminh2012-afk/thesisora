import type { LiteratureResult, OaStatus } from "./types";

const OPENALEX_BASE = "https://api.openalex.org";

function contactEmail(): string {
  return process.env.UNPAYWALL_EMAIL || "ops@thesisora.com";
}

interface OpenAlexWork {
  id: string;
  doi?: string | null;
  title?: string;
  display_name?: string;
  publication_year?: number | null;
  primary_location?: {
    source?: { display_name?: string | null } | null;
    is_oa?: boolean;
    landing_page_url?: string | null;
    pdf_url?: string | null;
  } | null;
  open_access?: {
    is_oa?: boolean;
    oa_status?: string;
    oa_url?: string | null;
  };
  type?: string;
  cited_by_count?: number;
  authorships?: { author?: { display_name?: string } }[];
  abstract_inverted_index?: Record<string, number[]>;
}

function rebuildAbstract(index?: Record<string, number[]>): string | null {
  if (!index) return null;
  const positions: [string, number][] = [];
  for (const [word, idxs] of Object.entries(index)) {
    for (const i of idxs) positions.push([word, i]);
  }
  positions.sort((a, b) => a[1] - b[1]);
  const text = positions.map(([w]) => w).join(" ").trim();
  return text || null;
}

function normalizeOaStatus(status?: string): OaStatus {
  switch (status) {
    case "gold":
    case "green":
    case "hybrid":
    case "bronze":
      return status;
    default:
      return "unknown";
  }
}

export async function searchOpenAlex(query: string, perPage = 20): Promise<LiteratureResult[]> {
  const url = new URL(`${OPENALEX_BASE}/works`);
  url.searchParams.set("search", query);
  url.searchParams.set("per-page", String(Math.min(perPage, 50)));
  url.searchParams.set("mailto", contactEmail());

  const res = await fetch(url.toString(), { next: { revalidate: 3600 } });

  if (!res.ok) {
    throw new Error(`OpenAlex request failed: ${res.status}`);
  }

  const json = (await res.json()) as { results?: OpenAlexWork[] };
  const items = json.results ?? [];

  return items.map((work): LiteratureResult => {
    const doi = work.doi?.replace("https://doi.org/", "") ?? null;
    return {
      sourceApi: "openalex",
      doi,
      title: work.title ?? work.display_name ?? "Untitled",
      abstract: rebuildAbstract(work.abstract_inverted_index),
      authors: (work.authorships ?? [])
        .map((a) => a.author?.display_name)
        .filter((n): n is string => Boolean(n)),
      year: work.publication_year ?? null,
      venue: work.primary_location?.source?.display_name ?? null,
      documentType: work.type ?? null,
      citationCount: work.cited_by_count ?? 0,
      oaStatus: normalizeOaStatus(work.open_access?.oa_status),
      oaUrl: work.open_access?.oa_url ?? work.primary_location?.pdf_url ?? null,
      externalIds: { openalex: work.id, ...(doi ? { doi } : {}) },
    };
  });
}
