"use client";

import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useOnboarding } from "@/lib/onboarding-context";

const RESEARCH_TYPES = [
  "Cross Sectional",
  "Longitudinal",
  "Panel",
  "Experimental",
  "Quasi Experimental",
  "Qualitative",
  "Mixed Methods",
];

export default function OnboardingProjectPage() {
  const router = useRouter();
  const { data, update } = useOnboarding();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    router.push("/onboarding/preferences");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dự án nghiên cứu đầu tiên</h1>
        <p className="mt-1 text-sm text-muted-foreground">Bạn có thể chỉnh sửa lại sau trong workspace dự án.</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="title">Tên dự án / đề tài</Label>
        <Input
          id="title"
          required
          placeholder="Ví dụ: Tác động của ESG đến hiệu quả tài chính doanh nghiệp niêm yết"
          value={data.projectTitle}
          onChange={(e) => update({ projectTitle: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Mô tả ngắn</Label>
        <Textarea
          id="description"
          rows={3}
          value={data.projectDescription}
          onChange={(e) => update({ projectDescription: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="researchType">Phương pháp dự kiến</Label>
        <Select
          id="researchType"
          value={data.researchType}
          onChange={(e) => update({ researchType: e.target.value })}
        >
          <option value="">Chọn phương pháp</option>
          {RESEARCH_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </Select>
      </div>

      <Button type="submit" className="w-full" disabled={!data.projectTitle}>
        Tiếp tục
      </Button>
    </form>
  );
}
