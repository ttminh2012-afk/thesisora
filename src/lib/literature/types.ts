export type OaStatus = "gold" | "green" | "hybrid" | "bronze" | "closed" | "unknown";

export interface LiteratureResult {
  sourceApi: "crossref" | "openalex";
  doi: string | null;
  title: string;
  abstract: string | null;
  authors: string[];
  year: number | null;
  venue: string | null;
  documentType: string | null;
  citationCount: number;
  oaStatus: OaStatus;
  oaUrl: string | null;
  externalIds: Record<string, string>;
}
