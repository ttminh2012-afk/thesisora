import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl rounded-2xl border border-border bg-gradient-to-br from-primary/10 via-secondary to-accent/10 p-12 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Sẵn sàng bắt đầu nghiên cứu của bạn?</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Tạo tài khoản miễn phí và bắt đầu với dự án nghiên cứu đầu tiên của bạn ngay hôm nay.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/sign-up" className={buttonVariants({ size: "lg" })}>
            Create Free Account
          </Link>
          <Link href="/pricing" className={buttonVariants({ size: "lg", variant: "outline" })}>
            Xem bảng giá
          </Link>
        </div>
      </div>
    </section>
  );
}
