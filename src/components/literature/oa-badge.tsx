"use client";

import { useState } from "react";
import { ExternalLink, Loader2, Lock, Unlock } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { OaStatus } from "@/lib/literature/types";

const OA_LABELS: Record<OaStatus, { label: string; variant: "success" | "warning" | "secondary" | "outline" }> = {
  gold: { label: "Gold OA", variant: "success" },
  green: { label: "Green OA", variant: "success" },
  hybrid: { label: "Hybrid OA", variant: "warning" },
  bronze: { label: "Bronze OA", variant: "warning" },
  closed: { label: "Closed", variant: "secondary" },
  unknown: { label: "Chưa xác định", variant: "outline" },
};

export function OaBadge({ doi, status, url }: { doi: string | null; status: OaStatus; url: string | null }) {
  const [checked, setChecked] = useState<{ status: OaStatus; url: string | null } | null>(
    status !== "unknown" ? { status, url } : null
  );
  const [loading, setLoading] = useState(false);

  async function checkOpenAccess() {
    if (!doi) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/open-access/${encodeURIComponent(doi)}`);
      const data = await res.json();
      setChecked({
        status: (data.oaStatus ?? "unknown") as OaStatus,
        url: data.bestLocation?.url ?? null,
      });
    } finally {
      setLoading(false);
    }
  }

  if (!checked) {
    return (
      <button
        onClick={checkOpenAccess}
        disabled={!doi || loading}
        className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground hover:bg-secondary disabled:opacity-50"
      >
        {loading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Lock className="h-3 w-3" />}
        {loading ? "Đang kiểm tra…" : "Kiểm tra Open Access"}
      </button>
    );
  }

  const meta = OA_LABELS[checked.status];

  return (
    <div className="flex items-center gap-2">
      <Badge variant={meta.variant} className="gap-1">
        {checked.status === "closed" || checked.status === "unknown" ? (
          <Lock className="h-3 w-3" />
        ) : (
          <Unlock className="h-3 w-3" />
        )}
        {meta.label}
      </Badge>
      {checked.url && (
        <a
          href={checked.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
        >
          Xem PDF <ExternalLink className="h-3 w-3" />
        </a>
      )}
    </div>
  );
}
