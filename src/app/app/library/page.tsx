import type { Metadata } from "next";

import { LibraryClient } from "./library-client";

export const metadata: Metadata = { title: "Library" };

export default function LibraryPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-2xl font-bold">Thư viện cá nhân</h1>
      <p className="mt-1 text-sm text-muted-foreground">Tài liệu đã lưu, trạng thái đọc và xuất trích dẫn.</p>
      <div className="mt-6">
        <LibraryClient />
      </div>
    </div>
  );
}
