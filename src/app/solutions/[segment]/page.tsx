import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";
import { buttonVariants } from "@/components/ui/button";

const SEGMENTS = {
  students: {
    title: "Student Researcher",
    mode: "Basic Research Mode",
    description: "Phù hợp với đề tài nghiên cứu khoa học sinh viên, khóa luận tốt nghiệp, bài tập nghiên cứu, cuộc thi học thuật và nhóm sinh viên nghiên cứu.",
    fits: ["Đề tài nghiên cứu khoa học sinh viên", "Khóa luận tốt nghiệp", "Bài tập nghiên cứu", "Cuộc thi học thuật", "Nhóm sinh viên nghiên cứu"],
  },
  masters: {
    title: "Masters Researcher",
    mode: "Advanced Academic Mode",
    description: "Phù hợp với luận văn thạc sĩ, bài báo phát triển từ luận văn, nghiên cứu ứng dụng, MBA, MSc, MA, MFin.",
    fits: ["Luận văn thạc sĩ", "Bài báo phát triển từ luận văn", "Nghiên cứu ứng dụng", "MBA, MSc, MA, MFin"],
  },
  doctoral: {
    title: "Doctoral Researcher",
    mode: "Doctoral Governance Mode",
    description: "Phù hợp với luận án tiến sĩ, chuyên đề tiến sĩ, bài báo quốc tế, preregistration, statistical analysis plan và bảo vệ luận án.",
    fits: ["Luận án tiến sĩ", "Chuyên đề tiến sĩ", "Bài báo quốc tế", "Preregistration", "Statistical Analysis Plan", "Bảo vệ luận án"],
  },
  researchers: {
    title: "Faculty Researcher",
    mode: "Independent & Funded Research",
    description: "Phù hợp với đề tài nghiên cứu độc lập, dự án cấp trường/bộ/quốc gia, bài báo khoa học, nhóm nghiên cứu và đề xuất tài trợ.",
    fits: ["Đề tài nghiên cứu độc lập", "Dự án cấp trường, cấp bộ, cấp quốc gia", "Bài báo khoa học", "Nhóm nghiên cứu", "Đề xuất tài trợ"],
  },
  supervisors: {
    title: "Research Supervisor",
    mode: "Supervision & Integrity Oversight",
    description: "Phù hợp với theo dõi tiến độ, nhận xét bản thảo, phê duyệt Quality Gate, quản lý họp hướng dẫn và kiểm tra liêm chính nghiên cứu.",
    fits: ["Theo dõi tiến độ", "Nhận xét bản thảo", "Phê duyệt Quality Gate", "Quản lý họp hướng dẫn", "Kiểm tra liêm chính nghiên cứu"],
  },
  institutions: {
    title: "Institution",
    mode: "Institution-wide Governance",
    description: "Phù hợp với trường đại học, viện nghiên cứu, khoa chuyên môn, phòng sau đại học, trung tâm nghiên cứu và doanh nghiệp nghiên cứu.",
    fits: ["Trường đại học", "Viện nghiên cứu", "Khoa chuyên môn", "Phòng sau đại học", "Trung tâm nghiên cứu", "Doanh nghiệp nghiên cứu"],
  },
} as const;

type Segment = keyof typeof SEGMENTS;

export function generateStaticParams() {
  return Object.keys(SEGMENTS).map((segment) => ({ segment }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ segment: string }>;
}): Promise<Metadata> {
  const { segment } = await params;
  const data = SEGMENTS[segment as Segment];
  return { title: data?.title ?? "Solutions" };
}

export default async function SolutionPage({ params }: { params: Promise<{ segment: string }> }) {
  const { segment } = await params;
  const data = SEGMENTS[segment as Segment];

  if (!data) notFound();

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <span className="inline-flex rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
            {data.mode}
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight">{data.title}</h1>
          <p className="mt-4 text-muted-foreground">{data.description}</p>

          <h2 className="mt-10 text-lg font-semibold">Phù hợp với</h2>
          <ul className="mt-4 space-y-2">
            {data.fits.map((fit) => (
              <li key={fit} className="flex gap-2 text-sm text-muted-foreground">
                <span className="text-primary">•</span>
                {fit}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <Link href="/sign-up" className={buttonVariants({ size: "lg" })}>
              Create Free Account
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
