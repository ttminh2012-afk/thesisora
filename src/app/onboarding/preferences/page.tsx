"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { useOnboarding } from "@/lib/onboarding-context";

export default function OnboardingPreferencesPage() {
  const router = useRouter();
  const { data, update } = useOnboarding();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const res = await fetch("/api/onboarding/complete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    setLoading(false);

    if (!res.ok) {
      setError("Không thể hoàn tất thiết lập. Vui lòng thử lại.");
      return;
    }

    sessionStorage.removeItem("thesisora:onboarding");
    router.push("/app/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Tuỳ chọn của bạn</h1>
        <p className="mt-1 text-sm text-muted-foreground">Bước cuối cùng — bạn có thể thay đổi sau trong Settings.</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="lang">Ngôn ngữ ưu tiên</Label>
        <Select id="lang" value={data.preferredLanguage} onChange={(e) => update({ preferredLanguage: e.target.value })}>
          <option value="vi">Tiếng Việt</option>
          <option value="en">English</option>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="citation">Kiểu trích dẫn ưu tiên</Label>
        <Select
          id="citation"
          value={data.preferredCitationStyle}
          onChange={(e) => update({ preferredCitationStyle: e.target.value })}
        >
          <option value="APA7">APA 7</option>
          <option value="MLA">MLA</option>
          <option value="Chicago">Chicago</option>
          <option value="Harvard">Harvard</option>
          <option value="IEEE">IEEE</option>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="software">Phần mềm phân tích ưu tiên</Label>
        <Select
          id="software"
          value={data.preferredAnalysisSoftware}
          onChange={(e) => update({ preferredAnalysisSoftware: e.target.value })}
        >
          <option value="">Chưa xác định</option>
          <option value="Stata">Stata</option>
          <option value="R">R</option>
          <option value="Python">Python</option>
          <option value="SPSS">SPSS</option>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="publicationTarget">Mục tiêu công bố</Label>
        <Input
          id="publicationTarget"
          placeholder="Ví dụ: Tạp chí Kinh tế & Phát triển, hoặc bài báo Scopus Q2"
          value={data.publicationTarget}
          onChange={(e) => update({ publicationTarget: e.target.value })}
        />
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Đang thiết lập…" : "Hoàn tất & vào Dashboard"}
      </Button>
    </form>
  );
}
