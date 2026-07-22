import type { Metadata } from "next";

import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-6">
          <h1 className="text-4xl font-bold tracking-tight">Về Thesisora</h1>
          <p className="text-muted-foreground">
            Thesisora là nền tảng trí tuệ, điều hành và quản trị nghiên cứu học thuật đa cấp độ, kết nối tài liệu,
            bằng chứng, dữ liệu, phương pháp, kết quả, bản thảo và công bố trong một hệ thống thống nhất, minh bạch
            và có thể tái lập.
          </p>
          <h2 className="text-2xl font-semibold">Sứ mệnh</h2>
          <p className="text-muted-foreground">
            Hỗ trợ toàn bộ vòng đời nghiên cứu học thuật — từ khám phá tri thức, xây dựng nghiên cứu, đến công bố với
            sự tự tin — cho sinh viên nghiên cứu khoa học, học viên cao học, nghiên cứu sinh, giảng viên, người
            hướng dẫn và các cơ sở đào tạo.
          </p>
          <h2 className="text-2xl font-semibold">Nguyên tắc liêm chính nghiên cứu</h2>
          <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
            <li>Không lựa chọn mô hình chỉ vì p-value có ý nghĩa thống kê</li>
            <li>Không loại quan sát mà không có lý do được ghi nhận</li>
            <li>Không sửa giả thuyết sau khi có kết quả mà không khai báo</li>
            <li>Không tạo dữ liệu, không tạo nguồn trích dẫn</li>
            <li>Không che giấu kết quả bất lợi</li>
          </ul>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
