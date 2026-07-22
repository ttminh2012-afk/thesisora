import type { Metadata } from "next";

import { ResourcePlaceholder } from "@/components/site/resource-placeholder";

export const metadata: Metadata = { title: "API" };

export default function ApiPage() {
  return <ResourcePlaceholder title="API" description="Tài liệu API công khai của Thesisora (đang phát triển)." />;
}
