import type { Metadata } from "next";

import { StaticPage } from "@/components/site/static-page";

export const metadata: Metadata = { title: "Cookie Policy" };

export default function CookiesPage() {
  return (
    <StaticPage title="Cookie Policy" subtitle="Bản nháp — cần được luật sư rà soát trước khi công bố chính thức.">
      <h2>Cookie chúng tôi sử dụng</h2>
      <ul>
        <li>Cookie phiên đăng nhập (bắt buộc, HttpOnly, Secure)</li>
        <li>Cookie ghi nhớ tuỳ chọn ngôn ngữ (VI/EN) và giao diện sáng/tối</li>
      </ul>
      <p>Thesisora không sử dụng cookie quảng cáo hay theo dõi bên thứ ba.</p>
    </StaticPage>
  );
}
