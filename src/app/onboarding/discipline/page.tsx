"use client";

import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useOnboarding } from "@/lib/onboarding-context";

const DISCIPLINES = [
  "Kinh tế học",
  "Quản trị kinh doanh",
  "Tài chính - Ngân hàng",
  "Kế toán - Kiểm toán",
  "Marketing",
  "Khoa học máy tính",
  "Kỹ thuật",
  "Y - Dược",
  "Khoa học xã hội",
  "Giáo dục học",
  "Khác",
];

export default function OnboardingDisciplinePage() {
  const router = useRouter();
  const { data, update } = useOnboarding();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    router.push("/onboarding/project");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Lĩnh vực nghiên cứu</h1>
        <p className="mt-1 text-sm text-muted-foreground">Chọn lĩnh vực gần nhất với đề tài của bạn.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {DISCIPLINES.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => update({ discipline: d })}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition-colors",
              data.discipline === d ? "border-primary bg-primary/10 text-primary" : "border-border hover:bg-secondary/50"
            )}
          >
            {d}
          </button>
        ))}
      </div>

      <Button type="submit" className="w-full" disabled={!data.discipline}>
        Tiếp tục
      </Button>
    </form>
  );
}
