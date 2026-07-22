"use client";

import { useState } from "react";
import { BookmarkPlus, Check, Loader2, Search as SearchIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { OaBadge } from "@/components/literature/oa-badge";
import type { LiteratureResult } from "@/lib/literature/types";

export function SearchClient() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<LiteratureResult[]>([]);
  const [savedKeys, setSavedKeys] = useState<Set<string>>(new Set());
  const [savingKey, setSavingKey] = useState<string | null>(null);

  function resultKey(r: LiteratureResult) {
    return r.doi ?? r.title;
  }

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim().length < 2) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`/api/literature/search?q=${encodeURIComponent(query.trim())}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Không thể tìm kiếm.");
        setResults([]);
        return;
      }
      setResults(data.results);
    } catch {
      setError("Lỗi kết nối. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSave(result: LiteratureResult) {
    const key = resultKey(result);
    setSavingKey(key);
    try {
      const res = await fetch("/api/library/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result),
      });
      if (res.ok) {
        setSavedKeys((prev) => new Set(prev).add(key));
      }
    } finally {
      setSavingKey(null);
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSearch} className="flex gap-2">
        <div className="relative flex-1">
          <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Tìm theo tiêu đề, tác giả, DOI, từ khoá…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <Button type="submit" disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Tìm kiếm"}
        </Button>
      </form>

      {error && <p className="text-sm text-destructive">{error}</p>}

      {!loading && results.length === 0 && !error && (
        <p className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
          Nhập từ khoá để tìm kiếm tài liệu từ Crossref và OpenAlex.
        </p>
      )}

      <div className="space-y-3">
        {results.map((result) => {
          const key = resultKey(result);
          const saved = savedKeys.has(key);
          return (
            <div key={key} className="rounded-xl border border-border bg-card p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="font-medium leading-snug">{result.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {result.authors.slice(0, 4).join(", ")}
                    {result.authors.length > 4 ? " et al." : ""}
                    {result.year ? ` · ${result.year}` : ""}
                    {result.venue ? ` · ${result.venue}` : ""}
                  </p>
                  {result.abstract && (
                    <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{result.abstract}</p>
                  )}
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <span className="text-xs text-muted-foreground">{result.citationCount} trích dẫn</span>
                    <span className="text-xs text-muted-foreground">nguồn: {result.sourceApi}</span>
                    <OaBadge doi={result.doi} status={result.oaStatus} url={result.oaUrl} />
                  </div>
                </div>
                <Button
                  variant={saved ? "secondary" : "outline"}
                  size="sm"
                  onClick={() => handleSave(result)}
                  disabled={saved || savingKey === key}
                >
                  {saved ? (
                    <>
                      <Check className="h-4 w-4" /> Đã lưu
                    </>
                  ) : savingKey === key ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <BookmarkPlus className="h-4 w-4" /> Lưu
                    </>
                  )}
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
