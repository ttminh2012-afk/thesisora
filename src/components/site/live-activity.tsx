"use client";

import { useEffect, useState } from "react";
import { Activity, BookOpen, FolderPlus, Unlock } from "lucide-react";

import { formatDate } from "@/lib/utils";

interface ActivityItem {
  id: string;
  type: string;
  message: string;
  createdAt: string;
}

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  ARTICLE_INDEXED: BookOpen,
  OPEN_ACCESS_FOUND: Unlock,
  PROJECT_CREATED: FolderPlus,
  USER_JOINED: Activity,
};

export function LiveActivity() {
  const [events, setEvents] = useState<ActivityItem[]>([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const source = new EventSource("/api/events");

    source.onopen = () => setConnected(true);
    source.onerror = () => setConnected(false);

    source.addEventListener("activity", (event) => {
      const item = JSON.parse((event as MessageEvent).data) as ActivityItem;
      setEvents((prev) => [item, ...prev].slice(0, 8));
    });

    return () => source.close();
  }, []);

  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Live Research Activity</h2>
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className={`h-2 w-2 rounded-full ${connected ? "bg-emerald-500" : "bg-muted-foreground/40"}`} />
            {connected ? "Live" : "Connecting…"}
          </span>
        </div>

        <div className="space-y-2">
          {events.length === 0 && (
            <p className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
              Chưa có hoạt động nào gần đây. Hoạt động mới sẽ xuất hiện tại đây theo thời gian thực.
            </p>
          )}
          {events.map((item) => {
            const Icon = ICONS[item.type] ?? Activity;
            return (
              <div
                key={item.id}
                className="animate-fade-in flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3"
              >
                <Icon className="h-4 w-4 shrink-0 text-primary" />
                <p className="flex-1 text-sm">{item.message}</p>
                <span className="text-xs text-muted-foreground">{formatDate(item.createdAt)}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
