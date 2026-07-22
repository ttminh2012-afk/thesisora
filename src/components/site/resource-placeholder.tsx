import { StaticPage } from "@/components/site/static-page";

export function ResourcePlaceholder({ title, description }: { title: string; description: string }) {
  return (
    <StaticPage title={title} subtitle={description}>
      <p>Nội dung đang được biên soạn và sẽ sớm được cập nhật tại đây theo lộ trình Phase 1–2.</p>
    </StaticPage>
  );
}
