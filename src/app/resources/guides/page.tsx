import type { Metadata } from "next";

import { ResourcePlaceholder } from "@/components/site/resource-placeholder";

export const metadata: Metadata = { title: "Guides" };

export default function GuidesPage() {
  return <ResourcePlaceholder title="Guides" description="Hướng dẫn từng bước sử dụng các tính năng của Thesisora." />;
}
