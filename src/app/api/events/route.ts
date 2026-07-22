import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const POLL_INTERVAL_MS = 4000;
const KEEPALIVE_INTERVAL_MS = 15000;

export async function GET() {
  const encoder = new TextEncoder();
  let lastCreatedAt: Date | null = null;
  let closed = false;
  let pollHandle: ReturnType<typeof setInterval> | null = null;
  let keepAliveHandle: ReturnType<typeof setInterval> | null = null;

  const stream = new ReadableStream({
    async start(controller) {
      const send = (event: string, data: unknown) => {
        if (closed) return;
        controller.enqueue(encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`));
      };

      const initial = await prisma.activityEvent.findMany({
        orderBy: { createdAt: "desc" },
        take: 10,
      });
      if (initial.length > 0) {
        lastCreatedAt = initial[0].createdAt;
      }
      for (const item of initial.reverse()) {
        send("activity", item);
      }

      pollHandle = setInterval(async () => {
        try {
          const newEvents = await prisma.activityEvent.findMany({
            orderBy: { createdAt: "asc" },
            where: lastCreatedAt ? { createdAt: { gt: lastCreatedAt } } : undefined,
            take: 20,
          });
          for (const item of newEvents) {
            send("activity", item);
            lastCreatedAt = item.createdAt;
          }
        } catch {
          // transient DB error — the client will simply see no new events this tick
        }
      }, POLL_INTERVAL_MS);

      keepAliveHandle = setInterval(() => {
        if (!closed) controller.enqueue(encoder.encode(": keep-alive\n\n"));
      }, KEEPALIVE_INTERVAL_MS);

      controller.enqueue(encoder.encode("retry: 5000\n\n"));
    },
    cancel() {
      closed = true;
      if (pollHandle) clearInterval(pollHandle);
      if (keepAliveHandle) clearInterval(keepAliveHandle);
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
