"use client";

import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp, Plus, Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const STAGES = ["PROBLEM", "LITERATURE", "DESIGN", "DATA", "ANALYSIS", "WRITING", "PUBLICATION"];

const MATRIX_FIELDS: { key: keyof MatrixRowEditable; label: string }[] = [
  { key: "researchProblem", label: "Vấn đề nghiên cứu" },
  { key: "theory", label: "Lý thuyết nền" },
  { key: "sample", label: "Mẫu nghiên cứu" },
  { key: "methods", label: "Phương pháp" },
  { key: "mainResults", label: "Kết quả chính" },
  { key: "limitations", label: "Hạn chế" },
  { key: "researchGap", label: "Khoảng trống nghiên cứu" },
];

interface MatrixRowEditable {
  researchProblem: string;
  theory: string;
  sample: string;
  methods: string;
  mainResults: string;
  limitations: string;
  researchGap: string;
}

interface MatrixRow extends Partial<MatrixRowEditable> {
  id: string;
  document: { id: string; title: string; year: number | null; authors: string[] };
}

interface ProjectDetail {
  id: string;
  title: string;
  description: string | null;
  stage: string;
  matrixRows: MatrixRow[];
}

interface LibraryDoc {
  id: string;
  title: string;
  year: number | null;
}

export function ProjectDetailClient({ project }: { project: ProjectDetail }) {
  const [tab, setTab] = useState<"overview" | "matrix">("overview");
  const [stage, setStage] = useState(project.stage);
  const [matrixRows, setMatrixRows] = useState(project.matrixRows);
  const [libraryDocs, setLibraryDocs] = useState<LibraryDoc[]>([]);
  const [showPicker, setShowPicker] = useState(false);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  async function updateStage(newStage: string) {
    setStage(newStage);
    await fetch(`/api/projects/${project.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stage: newStage }),
    });
  }

  async function loadLibrary() {
    const res = await fetch("/api/library");
    if (res.ok) {
      const data = await res.json();
      const docs = data.collections.flatMap((c: { items: { document: LibraryDoc }[] }) =>
        c.items.map((i) => i.document)
      );
      setLibraryDocs(docs);
    }
  }

  async function addToMatrix(documentId: string) {
    const res = await fetch(`/api/projects/${project.id}/matrix`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ documentId }),
    });
    if (res.ok) {
      const data = await res.json();
      setMatrixRows((prev) => (prev.some((r) => r.id === data.row.id) ? prev : [data.row, ...prev]));
    }
    setShowPicker(false);
  }

  async function updateRowField(rowId: string, field: keyof MatrixRowEditable, value: string) {
    setMatrixRows((prev) => prev.map((r) => (r.id === rowId ? { ...r, [field]: value } : r)));
  }

  async function saveRow(rowId: string) {
    const row = matrixRows.find((r) => r.id === rowId);
    if (!row) return;
    await fetch(`/api/projects/${project.id}/matrix/${rowId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(
        Object.fromEntries(MATRIX_FIELDS.map((f) => [f.key, row[f.key] ?? ""]))
      ),
    });
  }

  async function removeRow(rowId: string) {
    await fetch(`/api/projects/${project.id}/matrix/${rowId}`, { method: "DELETE" });
    setMatrixRows((prev) => prev.filter((r) => r.id !== rowId));
  }

  return (
    <div>
      <div className="mb-6 flex items-center gap-6 border-b border-border">
        <button
          onClick={() => setTab("overview")}
          className={`pb-3 text-sm font-medium ${tab === "overview" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"}`}
        >
          Overview
        </button>
        <button
          onClick={() => {
            setTab("matrix");
            if (libraryDocs.length === 0) loadLibrary();
          }}
          className={`pb-3 text-sm font-medium ${tab === "matrix" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"}`}
        >
          Literature Matrix
        </button>
        {["Design", "Data", "Analysis", "Writing", "Publication"].map((label) => (
          <span key={label} className="pb-3 text-sm text-muted-foreground/50" title="Có trong Phase 2/3">
            {label}
          </span>
        ))}
      </div>

      {tab === "overview" ? (
        <div className="max-w-xl space-y-4">
          <div>
            <p className="text-sm font-medium">Trạng thái dự án</p>
            <Select className="mt-2" value={stage} onChange={(e) => updateStage(e.target.value)}>
              {STAGES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <p className="text-sm font-medium">Mô tả</p>
            <p className="mt-2 text-sm text-muted-foreground">{project.description || "Chưa có mô tả."}</p>
          </div>
          <Badge variant="secondary">{matrixRows.length} tài liệu trong Literature Matrix</Badge>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex justify-end">
            <Button size="sm" onClick={() => setShowPicker((v) => !v)}>
              <Plus className="h-4 w-4" /> Thêm tài liệu
            </Button>
          </div>

          {showPicker && (
            <div className="rounded-lg border border-border p-4">
              <p className="mb-2 text-sm font-medium">Chọn từ thư viện của bạn</p>
              {libraryDocs.length === 0 ? (
                <p className="text-sm text-muted-foreground">Thư viện trống. Hãy lưu tài liệu từ trang Search trước.</p>
              ) : (
                <div className="max-h-60 space-y-1 overflow-y-auto">
                  {libraryDocs.map((doc) => (
                    <button
                      key={doc.id}
                      onClick={() => addToMatrix(doc.id)}
                      className="block w-full rounded-md px-2 py-1.5 text-left text-sm hover:bg-secondary"
                    >
                      {doc.title} {doc.year ? `(${doc.year})` : ""}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {matrixRows.length === 0 ? (
            <p className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
              Chưa có tài liệu nào trong ma trận. Thêm từ thư viện của bạn.
            </p>
          ) : (
            <div className="space-y-2">
              {matrixRows.map((row) => (
                <div key={row.id} className="rounded-lg border border-border">
                  <div className="flex items-center justify-between p-3">
                    <button
                      className="flex flex-1 items-center gap-2 text-left"
                      onClick={() => setExpandedRow(expandedRow === row.id ? null : row.id)}
                    >
                      {expandedRow === row.id ? (
                        <ChevronUp className="h-4 w-4 shrink-0" />
                      ) : (
                        <ChevronDown className="h-4 w-4 shrink-0" />
                      )}
                      <span className="text-sm font-medium">
                        {row.document.title} {row.document.year ? `(${row.document.year})` : ""}
                      </span>
                    </button>
                    <button onClick={() => removeRow(row.id)} className="p-1 text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {expandedRow === row.id && (
                    <div className="grid gap-3 border-t border-border p-3 sm:grid-cols-2">
                      {MATRIX_FIELDS.map((field) => (
                        <div key={field.key}>
                          <label className="text-xs font-medium text-muted-foreground">{field.label}</label>
                          <Textarea
                            rows={2}
                            value={row[field.key] ?? ""}
                            onChange={(e) => updateRowField(row.id, field.key, e.target.value)}
                            onBlur={() => saveRow(row.id)}
                            className="mt-1"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
