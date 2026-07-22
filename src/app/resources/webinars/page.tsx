import type { Metadata } from "next";

import { ResourcePlaceholder } from "@/components/site/resource-placeholder";

export const metadata: Metadata = { title: "Webinars" };

export default function WebinarsPage() {
  return <ResourcePlaceholder title="Webinars" description="Hội thảo trực tuyến về phương pháp nghiên cứu và sử dụng nền tảng." />;
}
