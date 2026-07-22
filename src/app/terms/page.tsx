import type { Metadata } from "next";

import { StaticPage } from "@/components/site/static-page";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <StaticPage
      title="Terms of Service"
      subtitle="Bản nháp — cần được luật sư rà soát trước khi công bố chính thức trên thesisora.com."
    >
      <h2>Sử dụng dịch vụ</h2>
      <p>
        Bằng việc tạo tài khoản Thesisora, bạn đồng ý sử dụng nền tảng cho mục đích nghiên cứu học thuật hợp pháp và
        tuân thủ Acceptable Use Policy, Research Integrity Policy và Open Access Policy của Thesisora.
      </p>
      <h2>Nội dung của bạn</h2>
      <p>Bạn giữ toàn bộ quyền sở hữu đối với dự án, dữ liệu và bản thảo bạn tạo ra trên nền tảng.</p>
      <h2>Giới hạn trách nhiệm</h2>
      <p>
        Thesisora là công cụ hỗ trợ nghiên cứu, không thay thế đánh giá học thuật hoặc trách nhiệm của tác giả đối
        với tính chính xác và liêm chính của công trình nghiên cứu.
      </p>
    </StaticPage>
  );
}
