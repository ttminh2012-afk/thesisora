"use client";

import { useState } from "react";
import Link from "next/link";
import { MailCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    setLoading(false);
    setSubmitted(true);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-secondary/40 p-4">
      <Card className="w-full max-w-md">
        {submitted ? (
          <CardHeader className="items-center gap-3 text-center">
            <MailCheck className="h-10 w-10 text-primary" />
            <CardTitle>Kiểm tra email của bạn</CardTitle>
            <CardDescription>
              Nếu <strong>{email}</strong> tồn tại trong hệ thống, chúng tôi đã gửi liên kết đặt lại mật khẩu.
            </CardDescription>
          </CardHeader>
        ) : (
          <>
            <CardHeader>
              <CardTitle className="text-2xl">Quên mật khẩu</CardTitle>
              <CardDescription>Nhập email đã đăng ký để nhận liên kết đặt lại mật khẩu.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "Đang gửi…" : "Gửi liên kết đặt lại"}
                </Button>
              </form>
              <p className="text-center text-sm text-muted-foreground">
                <Link href="/sign-in" className="text-primary hover:underline">
                  Quay lại đăng nhập
                </Link>
              </p>
            </CardContent>
          </>
        )}
      </Card>
    </div>
  );
}
