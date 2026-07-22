import type { Metadata } from "next";

import { ProjectsClient } from "./projects-client";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-2xl font-bold">Dự án nghiên cứu</h1>
      <p className="mt-1 text-sm text-muted-foreground">Quản lý các dự án nghiên cứu của bạn.</p>
      <div className="mt-6">
        <ProjectsClient />
      </div>
    </div>
  );
}
