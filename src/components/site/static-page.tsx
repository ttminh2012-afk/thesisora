import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";

export function StaticPage({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight">{title}</h1>
          {subtitle && <p className="mt-4 text-muted-foreground">{subtitle}</p>}
          <div className="mt-8 space-y-4 text-sm leading-relaxed text-muted-foreground [&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-foreground [&_li]:ml-4 [&_li]:list-disc">
            {children}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
