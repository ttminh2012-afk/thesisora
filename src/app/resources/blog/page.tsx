import type { Metadata } from "next";

import { ResourcePlaceholder } from "@/components/site/resource-placeholder";

export const metadata: Metadata = { title: "Blog" };

export default function BlogPage() {
  return <ResourcePlaceholder title="Blog" description="Bài viết về phương pháp nghiên cứu, Open Access và cập nhật sản phẩm." />;
}
