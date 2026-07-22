import type { Metadata } from "next";

import { StaticPage } from "@/components/site/static-page";

export const metadata: Metadata = { title: "Research" };

export default function ResearchPage() {
  return (
    <StaticPage
      title="Research"
      subtitle="Thesisora hỗ trợ toàn bộ chuỗi giá trị nghiên cứu học thuật."
    >
      <h2>Chuỗi giá trị trung tâm</h2>
      <ul>
        <li>Discover — khám phá tài liệu từ Crossref, OpenAlex</li>
        <li>Access — truy cập bản Open Access hợp pháp qua Unpaywall</li>
        <li>Read — đọc sâu, trích xuất bằng chứng và biến số</li>
        <li>Design — thiết kế nghiên cứu, giả thuyết, mô hình khái niệm</li>
        <li>Analyze — quản lý dữ liệu và phân tích định lượng/định tính</li>
        <li>Write — viết học thuật với trích dẫn và kiểm tra định dạng</li>
        <li>Verify — kiểm tra liêm chính nghiên cứu qua Quality Gates</li>
        <li>Publish — lựa chọn tạp chí và quản lý quy trình công bố</li>
      </ul>
    </StaticPage>
  );
}
