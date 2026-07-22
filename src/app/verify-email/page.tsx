import Link from "next/link";
import { CheckCircle2, MailWarning, XCircle } from "lucide-react";

import { verifyEmailToken } from "@/lib/auth-tokens";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = { title: "Xác minh email" };

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  if (!token) {
    return (
      <AuthShell>
        <MailWarning className="h-10 w-10 text-amber-500" />
        <CardTitle>Kiểm tra hộp thư của bạn</CardTitle>
        <p className="text-sm text-muted-foreground">
          Chúng tôi đã gửi một liên kết xác minh đến email bạn đăng ký. Vui lòng bấm vào liên kết đó để kích hoạt
          tài khoản.
        </p>
      </AuthShell>
    );
  }

  const result = await verifyEmailToken(token);

  if (result === "verified") {
    return (
      <AuthShell>
        <CheckCircle2 className="h-10 w-10 text-emerald-500" />
        <CardTitle>Email đã được xác minh</CardTitle>
        <p className="text-sm text-muted-foreground">Tài khoản của bạn đã sẵn sàng. Hãy đăng nhập để tiếp tục.</p>
        <Link href="/sign-in" className={buttonVariants({ className: "mt-2" })}>
          Đăng nhập
        </Link>
      </AuthShell>
    );
  }

  return (
    <AuthShell>
      <XCircle className="h-10 w-10 text-destructive" />
      <CardTitle>{result === "expired" ? "Liên kết đã hết hạn" : "Liên kết không hợp lệ"}</CardTitle>
      <p className="text-sm text-muted-foreground">
        Vui lòng đăng ký lại hoặc yêu cầu gửi lại email xác minh.
      </p>
      <Link href="/sign-up" className={buttonVariants({ variant: "outline", className: "mt-2" })}>
        Quay lại đăng ký
      </Link>
    </AuthShell>
  );
}

function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-secondary/40 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="items-center gap-3 text-center">{children}</CardHeader>
        <CardContent />
      </Card>
    </div>
  );
}
