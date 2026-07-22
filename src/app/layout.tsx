import type { Metadata } from "next";

import { Providers } from "@/components/providers";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "https://thesisora.com"),
  title: {
    default: "Thesisora — Academic Research Intelligence Platform",
    template: "%s · Thesisora",
  },
  description:
    "Thesisora hỗ trợ toàn bộ vòng đời nghiên cứu học thuật: khám phá tài liệu, truy cập Open Access, thiết kế nghiên cứu, phân tích dữ liệu, viết học thuật và công bố.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
