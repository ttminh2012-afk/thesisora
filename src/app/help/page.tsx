import type { Metadata } from "next";
import Link from "next/link";

import { StaticPage } from "@/components/site/static-page";

export const metadata: Metadata = { title: "Help Center" };

const TOPICS = [
  "Getting Started",
  "Literature Search",
  "Open Access",
  "Research Design",
  "Data Analysis",
  "Academic Writing",
  "Journal Selection",
  "Billing",
  "Privacy",
  "Troubleshooting",
];

export default function HelpPage() {
  return (
    <StaticPage title="Help Center" subtitle="Chọn chủ đề để xem hướng dẫn, hoặc liên hệ đội ngũ hỗ trợ.">
      <div className="grid gap-3 sm:grid-cols-2">
        {TOPICS.map((topic) => (
          <div key={topic} className="rounded-lg border border-border p-4 text-foreground">
            {topic}
          </div>
        ))}
      </div>
      <p className="mt-6">
        Chưa tìm thấy câu trả lời?{" "}
        <Link href="/contact" className="text-primary hover:underline">
          Liên hệ đội ngũ hỗ trợ
        </Link>
        .
      </p>
    </StaticPage>
  );
}
