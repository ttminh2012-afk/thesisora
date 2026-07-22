import type { Metadata } from "next";

import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";

export const metadata: Metadata = { title: "Features" };

const GROUPS = [
  {
    title: "Literature Intelligence",
    items: [
      "Tìm kiếm hợp nhất Crossref, OpenAlex",
      "Bản đồ trích dẫn: backward, forward, co-citation",
      "Ma trận tài liệu (Literature Matrix) có cấu trúc",
    ],
  },
  {
    title: "Open Access",
    items: [
      "Tra cứu Unpaywall theo DOI",
      "Phân loại Gold / Green / Hybrid / Bronze / Closed",
      "Xác thực PDF trước khi lưu vào thư viện",
    ],
  },
  {
    title: "Research Design",
    items: ["Wizard câu hỏi nghiên cứu và giả thuyết", "Đăng ký biến số và đo lường", "Ghi log quyết định nghiên cứu"],
  },
  {
    title: "Data Analysis",
    items: ["Đăng ký dataset và data dictionary", "Data lineage từ dữ liệu thô đến kết quả", "Kết nối Stata / R / Python (lộ trình Phase 3)"],
  },
  {
    title: "Academic Writing",
    items: ["Không gian viết theo chương/mục", "Kiểm tra định dạng trích dẫn APA 7", "Theo dõi phiên bản bản thảo"],
  },
  {
    title: "Quality Gates & Research Integrity",
    items: ["10 cổng chất lượng theo vòng đời dự án", "Cảnh báo liêm chính nghiên cứu", "Decision log minh bạch, có thể tái lập"],
  },
];

export default function FeaturesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-4xl font-bold tracking-tight">Features</h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Thesisora hỗ trợ toàn bộ chuỗi giá trị nghiên cứu: Discover → Access → Read → Design → Analyze → Write →
            Verify → Publish.
          </p>

          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {GROUPS.map((group) => (
              <div key={group.title} className="rounded-xl border border-border bg-card p-6">
                <h2 className="font-semibold">{group.title}</h2>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-primary">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
