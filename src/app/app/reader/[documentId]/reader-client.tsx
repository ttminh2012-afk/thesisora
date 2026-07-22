"use client";

import { useEffect, useState } from "react";
import { ExternalLink, Highlighter, StickyNote } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { formatDate } from "@/lib/utils";

interface DocumentInfo {
  id: string;
  title: string;
  abstract: string | null;
  authors: string[];
  year: number | null;
  venue: string | null;
  doi: string | null;
}

interface HighlightRecord {
  id: string;
  text: string;
  page: number | null;
  note: string | null;
  createdAt: string;
}

interface NoteRecord {
  id: string;
  content: string;
  createdAt: string;
}

export function ReaderClient({ document, pdfUrl }: { document: DocumentInfo; pdfUrl: string | null }) {
  const [highlights, setHighlights] = useState<HighlightRecord[]>([]);
  const [notes, setNotes] = useState<NoteRecord[]>([]);
  const [tab, setTab] = useState<"highlights" | "notes">("notes");

  const [highlightText, setHighlightText] = useState("");
  const [highlightPage, setHighlightPage] = useState("");
  const [noteContent, setNoteContent] = useState("");

  async function loadHighlights() {
    const res = await fetch(`/api/documents/${document.id}/highlights`);
    if (res.ok) setHighlights((await res.json()).highlights);
  }

  async function loadNotes() {
    const res = await fetch(`/api/documents/${document.id}/notes`);
    if (res.ok) setNotes((await res.json()).notes);
  }

  useEffect(() => {
    loadHighlights();
    loadNotes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [document.id]);

  async function addHighlight(e: React.FormEvent) {
    e.preventDefault();
    if (!highlightText.trim()) return;
    await fetch(`/api/documents/${document.id}/highlights`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: highlightText.trim(),
        page: highlightPage ? Number(highlightPage) : null,
      }),
    });
    setHighlightText("");
    setHighlightPage("");
    loadHighlights();
  }

  async function addNote(e: React.FormEvent) {
    e.preventDefault();
    if (!noteContent.trim()) return;
    await fetch(`/api/documents/${document.id}/notes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: noteContent.trim() }),
    });
    setNoteContent("");
    loadNotes();
  }

  return (
    <div className="grid h-[calc(100vh-4rem)] grid-cols-1 gap-4 lg:grid-cols-[280px_1fr_320px] lg:-m-6">
      <aside className="hidden overflow-y-auto border-r border-border bg-card p-4 lg:block">
        <h2 className="font-semibold leading-snug">{document.title}</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {document.authors.join(", ")}
          {document.year ? ` · ${document.year}` : ""}
        </p>
        {document.venue && <p className="mt-1 text-sm text-muted-foreground">{document.venue}</p>}
        {document.doi && (
          <a
            href={`https://doi.org/${document.doi}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-xs text-primary hover:underline"
          >
            DOI: {document.doi} <ExternalLink className="h-3 w-3" />
          </a>
        )}
        {document.abstract && (
          <>
            <h3 className="mt-6 text-xs font-semibold uppercase text-muted-foreground">Tóm tắt</h3>
            <p className="mt-2 text-sm text-muted-foreground">{document.abstract}</p>
          </>
        )}
      </aside>

      <section className="flex flex-col overflow-hidden">
        {pdfUrl ? (
          <iframe src={pdfUrl} title={document.title} className="h-full w-full border-0" />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center text-muted-foreground">
            <p>Không tìm thấy bản Open Access hợp pháp cho tài liệu này.</p>
            {document.doi && (
              <a
                href={`https://doi.org/${document.doi}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary hover:underline"
              >
                Xem trang nhà xuất bản
              </a>
            )}
          </div>
        )}
      </section>

      <aside className="flex flex-col overflow-hidden border-l border-border bg-card">
        <div className="flex border-b border-border">
          <button
            onClick={() => setTab("notes")}
            className={`flex flex-1 items-center justify-center gap-2 py-3 text-sm font-medium ${
              tab === "notes" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"
            }`}
          >
            <StickyNote className="h-4 w-4" /> Ghi chú
          </button>
          <button
            onClick={() => setTab("highlights")}
            className={`flex flex-1 items-center justify-center gap-2 py-3 text-sm font-medium ${
              tab === "highlights" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"
            }`}
          >
            <Highlighter className="h-4 w-4" /> Highlight
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {tab === "notes" ? (
            <div className="space-y-4">
              <form onSubmit={addNote} className="space-y-2">
                <Textarea
                  rows={3}
                  placeholder="Viết ghi chú của bạn…"
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                />
                <Button type="submit" size="sm" className="w-full">
                  Thêm ghi chú
                </Button>
              </form>
              <div className="space-y-3">
                {notes.map((n) => (
                  <div key={n.id} className="rounded-lg border border-border p-3 text-sm">
                    <p>{n.content}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{formatDate(n.createdAt)}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <form onSubmit={addHighlight} className="space-y-2">
                <Textarea
                  rows={2}
                  placeholder="Dán đoạn trích dẫn cần highlight…"
                  value={highlightText}
                  onChange={(e) => setHighlightText(e.target.value)}
                />
                <input
                  type="number"
                  min={1}
                  placeholder="Số trang (tuỳ chọn)"
                  value={highlightPage}
                  onChange={(e) => setHighlightPage(e.target.value)}
                  className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm"
                />
                <Button type="submit" size="sm" className="w-full">
                  Thêm highlight
                </Button>
              </form>
              <div className="space-y-3">
                {highlights.map((h) => (
                  <div key={h.id} className="rounded-lg border-l-4 border-amber-400 bg-amber-50 p-3 text-sm dark:bg-amber-950/30">
                    <p className="italic">&ldquo;{h.text}&rdquo;</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {h.page ? `Trang ${h.page} · ` : ""}
                      {formatDate(h.createdAt)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
