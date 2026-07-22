"use client";

import { useEffect, useRef, useState } from "react";

import { formatNumber } from "@/lib/utils";

interface Statistics {
  articlesIndexed: number;
  openAccessPapers: number;
  journals: number;
  universities: number;
  countries: number;
  researchProjects: number;
  lastUpdated: string;
}

const LABELS: { key: keyof Statistics; label: string }[] = [
  { key: "articlesIndexed", label: "Articles Indexed" },
  { key: "openAccessPapers", label: "Open Access Papers" },
  { key: "journals", label: "Journals" },
  { key: "universities", label: "Universities" },
  { key: "researchProjects", label: "Research Projects" },
];

function CountUp({ value }: { value: number }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reduceMotion) {
      setDisplay(value);
      return;
    }
    const duration = 900;
    const start = performance.now();
    let raf: number;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return <span ref={ref}>{formatNumber(display)}</span>;
}

export function StatsSection() {
  const [stats, setStats] = useState<Statistics | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/public/statistics")
      .then((res) => res.json())
      .then((data) => !cancelled && setStats(data))
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="border-y border-border bg-secondary/30 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-8 text-center sm:grid-cols-3 md:grid-cols-5">
          {LABELS.map(({ key, label }) => (
            <div key={key}>
              <div className="h-9">
                {stats ? (
                  <p className="text-3xl font-bold tabular-nums">
                    <CountUp value={stats[key] as number} />
                  </p>
                ) : (
                  <div className="mx-auto h-8 w-16 animate-pulse rounded bg-muted" />
                )}
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>
        {stats && (
          <p className="mt-8 text-center text-xs text-muted-foreground">
            Nguồn: Thesisora internal database · Cập nhật: {new Date(stats.lastUpdated).toLocaleString("vi-VN")}
          </p>
        )}
      </div>
    </section>
  );
}
