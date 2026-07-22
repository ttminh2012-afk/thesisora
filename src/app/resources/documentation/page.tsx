import type { Metadata } from "next";

import { ResourcePlaceholder } from "@/components/site/resource-placeholder";

export const metadata: Metadata = { title: "Documentation" };

export default function DocumentationPage() {
  return <ResourcePlaceholder title="Documentation" description="Tài liệu kỹ thuật và hướng dẫn tích hợp API." />;
}
