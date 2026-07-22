"use client";

import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useOnboarding, type OnboardingData } from "@/lib/onboarding-context";

const LEVELS: { value: OnboardingData["academicLevel"]; title: string; mode: string }[] = [
  { value: "STUDENT", title: "Student Researcher", mode: "Basic Research Mode" },
  { value: "MASTERS", title: "Masters Researcher", mode: "Advanced Academic Mode" },
  { value: "DOCTORAL", title: "Doctoral Researcher", mode: "Doctoral Governance Mode" },
  { value: "FACULTY", title: "Faculty Researcher", mode: "Independent & Funded Research" },
];

export default function OnboardingResearchLevelPage() {
  const router = useRouter();
  const { data, update } = useOnboarding();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    router.push("/onboarding/discipline");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Trình độ nghiên cứu</h1>
        <p className="mt-1 text-sm text-muted-foreground">Chọn chế độ phù hợp nhất với bạn.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {LEVELS.map((level) => (
          <button
            key={level.value}
            type="button"
            onClick={() => update({ academicLevel: level.value })}
            className={cn(
              "rounded-xl border p-4 text-left transition-colors",
              data.academicLevel === level.value
                ? "border-primary bg-primary/5"
                : "border-border hover:bg-secondary/50"
            )}
          >
            <p className="font-medium">{level.title}</p>
            <p className="text-xs text-muted-foreground">{level.mode}</p>
          </button>
        ))}
      </div>

      <Button type="submit" className="w-full">
        Tiếp tục
      </Button>
    </form>
  );
}
