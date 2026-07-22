import type { OaStatus } from "./types";

const UNPAYWALL_BASE = "https://api.unpaywall.org/v2";

interface UnpaywallLocation {
  url_for_pdf?: string | null;
  url?: string | null;
  host_type?: string | null;
  version?: string | null;
  license?: string | null;
  is_best?: boolean;
}

interface UnpaywallResponse {
  doi: string;
  is_oa: boolean;
  oa_status?: string;
  best_oa_location?: UnpaywallLocation | null;
  oa_locations?: UnpaywallLocation[];
}

export interface OpenAccessResult {
  doi: string;
  isOa: boolean;
  oaStatus: OaStatus;
  bestLocation: {
    url: string;
    version: string | null;
    license: string | null;
    hostType: string | null;
  } | null;
  locations: {
    url: string;
    version: string | null;
    license: string | null;
    hostType: string | null;
    isBest: boolean;
  }[];
}

function normalizeOaStatus(status?: string): OaStatus {
  switch (status) {
    case "gold":
    case "green":
    case "hybrid":
    case "bronze":
    case "closed":
      return status;
    default:
      return "unknown";
  }
}

function contactEmail(): string {
  return process.env.UNPAYWALL_EMAIL || "ops@thesisora.com";
}

/**
 * DOI resolution -> Unpaywall lookup -> OA status/location extraction.
 * Only surfaces locations Unpaywall reports as legally open (no paywall/login bypass).
 */
export async function lookupOpenAccess(doi: string): Promise<OpenAccessResult | null> {
  const cleanDoi = doi.trim().replace(/^https?:\/\/doi\.org\//i, "");
  const url = `${UNPAYWALL_BASE}/${encodeURIComponent(cleanDoi)}?email=${encodeURIComponent(contactEmail())}`;

  const res = await fetch(url, { next: { revalidate: 86400 } });

  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Unpaywall request failed: ${res.status}`);

  const json = (await res.json()) as UnpaywallResponse;

  const toLoc = (loc: UnpaywallLocation) => ({
    url: loc.url_for_pdf || loc.url || "",
    version: loc.version ?? null,
    license: loc.license ?? null,
    hostType: loc.host_type ?? null,
  });

  const best = json.best_oa_location ? toLoc(json.best_oa_location) : null;

  return {
    doi: json.doi,
    isOa: json.is_oa,
    oaStatus: normalizeOaStatus(json.oa_status),
    bestLocation: best && best.url ? best : null,
    locations: (json.oa_locations ?? [])
      .map((loc) => ({ ...toLoc(loc), isBest: Boolean(loc.is_best) }))
      .filter((loc) => loc.url),
  };
}

/**
 * Lightweight validation that a candidate OA URL actually serves a PDF,
 * without ever attempting to bypass a paywall/login/CAPTCHA.
 */
export async function validatePdfUrl(url: string): Promise<{
  ok: boolean;
  contentType: string | null;
  contentLength: number | null;
}> {
  try {
    const res = await fetch(url, { method: "HEAD", redirect: "follow" });
    const contentType = res.headers.get("content-type");
    const contentLength = res.headers.get("content-length");
    return {
      ok: res.ok && Boolean(contentType?.includes("pdf")),
      contentType,
      contentLength: contentLength ? Number(contentLength) : null,
    };
  } catch {
    return { ok: false, contentType: null, contentLength: null };
  }
}
