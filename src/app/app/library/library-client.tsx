"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen, Download, ExternalLink, Trash2 } from "lucide-react";

import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface DocumentRecord {
  id: string;
  title: string;
  authors: string[];
  year: number | null;
  venue: string | null;
  doi: string | null;
  oaStatus: string;
}

interface CollectionItem {
  id: string;
  readingStatus: string;
  document: DocumentRecord;
}

interface CollectionRecord {
  id: string;
  name: string;
  items: CollectionItem[];
}

const STATUS_OPTIONS = ["UNREAD", "READING", "READ", "EXTRACTED", "CITED", "EXCLUDED", "ARCHIVED"];

export function LibraryClient() {
  const [collections, setCollections] = useState<CollectionRecord[] | null>(null);

  async function load() {
    const res = await fetch("/api/library");
    if (res.ok) {
      const data = await res.json();
      setCollections(data.collections);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function updateStatus(itemId: string, readingStatus: string) {
    await fetch(`/api/library/items/${itemId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ readingStatus }),
    });
    load();
  }

  async function removeItem(itemId: string) {
    await fetch(`/api/library/items/${itemId}`, { method: "DELETE" });
    load();
  }

  if (!collections) {
    return <div className="h-32 animate-pulse rounded-xl bg-muted" />;
  }

  const allItems = collections.flatMap((c) => c.items);

  return (
    <div className="space-y-4">
      <div className="flex justify-end gap-2">
        <a href="/api/library/export?format=bibtex" className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
          <Download className="h-4 w-4" /> BibTeX
        </a>
        <a href="/api/library/export?format=ris" className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
          <Download className="h-4 w-4" /> RIS
        </a>
      </div>

      {allItems.length === 0 ? (
        <p className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
          Thư viện của bạn đang trống. Hãy lưu tài liệu từ trang Search.
        </p>
      ) : (
        <div className="space-y-3">
          {allItems.map((item) => (
            <div key={item.id} className="rounded-xl border border-border bg-card p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <p className="font-medium leading-snug">{item.document.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.document.authors.slice(0, 3).join(", ")}
                    {item.document.year ? ` · ${item.document.year}` : ""}
                    {item.document.venue ? ` · ${item.document.venue}` : ""}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <Badge variant="outline">{item.document.oaStatus}</Badge>
                    {item.document.doi && (
                      <a
                        href={`https://doi.org/${item.document.doi}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                      >
                        DOI <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/app/reader/${item.document.id}`}
                    className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                  >
                    <BookOpen className="h-4 w-4" /> Đọc
                  </Link>
                  <Select
                    className="w-36"
                    value={item.readingStatus}
                    onChange={(e) => updateStatus(item.id, e.target.value)}
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </Select>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="rounded-md p-2 text-muted-foreground hover:bg-secondary hover:text-destructive"
                    aria-label="Xoá khỏi thư viện"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
