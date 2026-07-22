import type { Metadata } from "next";

import { SearchClient } from "./search-client";

export const metadata: Metadata = { title: "Search" };

export default function SearchPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-2xl font-bold">Literature Search</h1>
      <p className="mt-1 text-sm text-muted-foreground">Tìm kiếm hợp nhất từ Crossref và OpenAlex.</p>
      <div className="mt-6">
        <SearchClient />
      </div>
    </div>
  );
}
