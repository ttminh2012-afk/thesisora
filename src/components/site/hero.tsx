import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_hsl(var(--primary)/0.12),_transparent_60%)]" />
      <div className="mx-auto max-w-4xl text-center">
        <div className="animate-fade-in inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-sm text-muted-foreground">
          Academic Research Intelligence Platform
        </div>

        <h1 className="animate-fade-in mt-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          Discover Knowledge.
          <br />
          Build Research.
          <br />
          <span className="text-primary">Publish With Confidence.</span>
        </h1>

        <p className="animate-fade-in mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Thesisora hỗ trợ toàn bộ vòng đời nghiên cứu học thuật — từ khám phá tài liệu, truy cập Open Access, đến
          thiết kế nghiên cứu, phân tích dữ liệu, viết học thuật và công bố.
        </p>

        <div className="animate-fade-in mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/sign-up" className={buttonVariants({ size: "lg", className: "gap-2" })}>
            Create Free Account
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/app/search" className={buttonVariants({ size: "lg", variant: "outline", className: "gap-2" })}>
            <Compass className="h-4 w-4" />
            Explore Research
          </Link>
        </div>
      </div>
    </section>
  );
}
