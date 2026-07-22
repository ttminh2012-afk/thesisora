import type { Document as PrismaDocument } from "@prisma/client";

function citeKey(doc: PrismaDocument): string {
  const authors = Array.isArray(doc.authors) ? (doc.authors as string[]) : [];
  const firstAuthorLastName = authors[0]?.split(" ").slice(-1)[0]?.replace(/[^a-zA-Z0-9]/g, "") || "thesisora";
  return `${firstAuthorLastName}${doc.year ?? ""}`;
}

export function toBibTeX(documents: PrismaDocument[]): string {
  return documents
    .map((doc) => {
      const authors = Array.isArray(doc.authors) ? (doc.authors as string[]) : [];
      const type = doc.documentType?.includes("journal") ? "article" : "misc";
      const fields = [
        `  title = {${doc.title}}`,
        authors.length ? `  author = {${authors.join(" and ")}}` : null,
        doc.year ? `  year = {${doc.year}}` : null,
        doc.venue ? `  journal = {${doc.venue}}` : null,
        doc.doi ? `  doi = {${doc.doi}}` : null,
      ].filter(Boolean);

      return `@${type}{${citeKey(doc)},\n${fields.join(",\n")}\n}`;
    })
    .join("\n\n");
}

export function toRIS(documents: PrismaDocument[]): string {
  return documents
    .map((doc) => {
      const authors = Array.isArray(doc.authors) ? (doc.authors as string[]) : [];
      const lines = [
        "TY  - JOUR",
        ...authors.map((a) => `AU  - ${a}`),
        `TI  - ${doc.title}`,
        doc.venue ? `JO  - ${doc.venue}` : null,
        doc.year ? `PY  - ${doc.year}` : null,
        doc.doi ? `DO  - ${doc.doi}` : null,
        "ER  - ",
      ].filter(Boolean);
      return lines.join("\n");
    })
    .join("\n\n");
}
