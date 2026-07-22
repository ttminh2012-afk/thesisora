import { BookMarked, FlaskConical, LineChart, PenTool, ShieldCheck, Unlock } from "lucide-react";

const FEATURES = [
  {
    icon: BookMarked,
    title: "Literature Intelligence",
    description:
      "Tìm kiếm hợp nhất từ Crossref, OpenAlex và các nguồn học thuật khác, cùng bản đồ trích dẫn và ma trận tài liệu.",
  },
  {
    icon: Unlock,
    title: "Open Access Intelligence",
    description: "Tự động tra cứu bản Open Access hợp pháp qua Unpaywall — không vượt paywall, không vượt đăng nhập.",
  },
  {
    icon: FlaskConical,
    title: "Research Design",
    description: "Wizard xây dựng câu hỏi nghiên cứu, giả thuyết, mô hình khái niệm và biến số theo chuẩn học thuật.",
  },
  {
    icon: LineChart,
    title: "Data & Analysis",
    description: "Quản lý dataset, lineage dữ liệu và kết nối tới quy trình phân tích định lượng/định tính.",
  },
  {
    icon: PenTool,
    title: "Academic Writing",
    description: "Không gian viết học thuật với trích dẫn, kiểm tra APA 7 và theo dõi phiên bản bản thảo.",
  },
  {
    icon: ShieldCheck,
    title: "Research Integrity",
    description: "Quality Gates và cảnh báo liêm chính nghiên cứu xuyên suốt vòng đời dự án.",
  },
];

export function FeaturesGrid() {
  return (
    <section className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Một nền tảng cho toàn bộ hành trình nghiên cứu</h2>
          <p className="mt-4 text-muted-foreground">
            Discover → Access → Read → Design → Analyze → Write → Verify → Publish.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
