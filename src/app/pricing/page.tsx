import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";

import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = { title: "Pricing" };

const PLANS = [
  {
    name: "Free",
    price: "0₫",
    description: "Bắt đầu khám phá tài liệu và tổ chức thư viện cá nhân.",
    features: ["1 dự án nghiên cứu", "500MB lưu trữ", "50 lượt tìm kiếm/tháng", "Thư viện cá nhân cơ bản"],
    cta: "Bắt đầu miễn phí",
  },
  {
    name: "Student",
    price: "Liên hệ",
    description: "Cho đề tài nghiên cứu khoa học sinh viên và khóa luận.",
    features: ["3 dự án nghiên cứu", "5GB lưu trữ", "Tìm kiếm không giới hạn", "Ma trận tài liệu"],
    cta: "Liên hệ tư vấn",
  },
  {
    name: "Doctoral",
    price: "Liên hệ",
    description: "Cho luận án tiến sĩ và công bố quốc tế, có Quality Gates đầy đủ.",
    features: ["Dự án không giới hạn", "50GB lưu trữ", "Quality Gates đầy đủ", "Hỗ trợ người hướng dẫn"],
    cta: "Liên hệ tư vấn",
    highlighted: true,
  },
  {
    name: "Institution",
    price: "Liên hệ",
    description: "Cho trường đại học, viện nghiên cứu và khoa chuyên môn.",
    features: ["Quản lý người dùng & khoa", "SSO", "Báo cáo liêm chính nghiên cứu", "Branding riêng"],
    cta: "Liên hệ hợp tác",
  },
];

export default function PricingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight">Bảng giá</h1>
            <p className="mt-4 text-muted-foreground">Chọn gói phù hợp với giai đoạn nghiên cứu của bạn.</p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((plan) => (
              <Card key={plan.name} className={plan.highlighted ? "border-primary shadow-lg" : undefined}>
                <CardHeader>
                  <CardTitle>{plan.name}</CardTitle>
                  <p className="text-2xl font-bold">{plan.price}</p>
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2 text-sm">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={plan.name === "Free" ? "/sign-up" : "/contact"}
                    className={buttonVariants({ className: "w-full", variant: plan.highlighted ? "default" : "outline" })}
                  >
                    {plan.cta}
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
