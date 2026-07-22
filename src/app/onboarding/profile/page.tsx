"use client";

import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useOnboarding } from "@/lib/onboarding-context";

export default function OnboardingProfilePage() {
  const router = useRouter();
  const { data, update } = useOnboarding();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    router.push("/onboarding/research-level");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Hồ sơ của bạn</h1>
        <p className="mt-1 text-sm text-muted-foreground">Cho chúng tôi biết một chút về nơi bạn đang nghiên cứu.</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="institution">Cơ sở đào tạo / tổ chức</Label>
        <Input
          id="institution"
          placeholder="Ví dụ: Đại học Kinh tế Quốc dân"
          value={data.institution}
          onChange={(e) => update({ institution: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="experience">Kinh nghiệm nghiên cứu</Label>
        <Textarea
          id="experience"
          rows={3}
          placeholder="Ví dụ: Đã tham gia 1 đề tài NCKH sinh viên, chưa có bài báo công bố."
          value={data.researchExperience}
          onChange={(e) => update({ researchExperience: e.target.value })}
        />
      </div>

      <Button type="submit" className="w-full">
        Tiếp tục
      </Button>
    </form>
  );
}
