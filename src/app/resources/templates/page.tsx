import type { Metadata } from "next";

import { ResourcePlaceholder } from "@/components/site/resource-placeholder";

export const metadata: Metadata = { title: "Templates" };

export default function TemplatesPage() {
  return <ResourcePlaceholder title="Templates" description="Mẫu đề cương, ma trận tài liệu và bản thảo học thuật." />;
}
