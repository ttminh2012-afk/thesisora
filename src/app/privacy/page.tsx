import type { Metadata } from "next";

import { StaticPage } from "@/components/site/static-page";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <StaticPage
      title="Privacy Policy"
      subtitle="Bản nháp — cần được luật sư rà soát trước khi công bố chính thức trên thesisora.com."
    >
      <h2>Dữ liệu chúng tôi thu thập</h2>
      <ul>
        <li>Thông tin tài khoản: họ tên, email, tổ chức, trình độ học thuật</li>
        <li>Nội dung nghiên cứu bạn tạo ra: dự án, ghi chú, tài liệu đã lưu, bản thảo</li>
        <li>Dữ liệu sử dụng: nhật ký hoạt động phục vụ bảo mật và cải thiện sản phẩm</li>
      </ul>
      <h2>Cách chúng tôi sử dụng dữ liệu</h2>
      <ul>
        <li>Vận hành và cải thiện các tính năng của nền tảng</li>
        <li>Gửi email giao dịch (xác minh tài khoản, đặt lại mật khẩu, thông báo dự án)</li>
        <li>Không bán dữ liệu cá nhân cho bên thứ ba</li>
      </ul>
      <h2>Quyền của bạn</h2>
      <ul>
        <li>Yêu cầu xuất hoặc xoá dữ liệu tài khoản</li>
        <li>Chỉnh sửa thông tin hồ sơ bất kỳ lúc nào trong phần Settings</li>
      </ul>
      <p>Liên hệ: dữ liệu cá nhân của bạn được lưu trữ theo Data Retention Policy nội bộ. Mọi câu hỏi vui lòng liên hệ qua trang Contact.</p>
    </StaticPage>
  );
}
