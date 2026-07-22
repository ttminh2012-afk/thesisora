import type { Metadata } from "next";

import { StaticPage } from "@/components/site/static-page";

export const metadata: Metadata = { title: "Research Integrity" };

export default function ResearchIntegrityPage() {
  return (
    <StaticPage
      title="Research Integrity"
      subtitle="Nguyên tắc liêm chính nghiên cứu áp dụng xuyên suốt mọi dự án trên Thesisora."
    >
      <h2>Nguyên tắc</h2>
      <ul>
        <li>Không lựa chọn mô hình chỉ vì p-value có ý nghĩa thống kê</li>
        <li>Không loại quan sát mà không có lý do được ghi nhận</li>
        <li>Không sửa giả thuyết sau khi có kết quả mà không khai báo</li>
        <li>Không tạo dữ liệu, không tạo nguồn trích dẫn</li>
        <li>Không che giấu kết quả bất lợi</li>
      </ul>
      <h2>Các cảnh báo hệ thống giám sát</h2>
      <ul>
        <li>Trích dẫn không có thật (fabricated citation)</li>
        <li>DOI không hợp lệ</li>
        <li>Khẳng định không có bằng chứng hỗ trợ</li>
        <li>Loại trừ quan sát không được khai báo</li>
        <li>Rủi ro p-hacking, HARKing</li>
        <li>Sử dụng AI không khai báo</li>
      </ul>
    </StaticPage>
  );
}
