"use client";

import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const STEPS = ["profile", "research-level", "discipline", "project", "preferences"];

export function OnboardingProgress() {
  const pathname = usePathname();
  const currentStep = STEPS.findIndex((s) => pathname.includes(s));

  return (
    <div className="mb-8">
      <div className="flex items-center gap-2">
        {STEPS.map((step, i) => (
          <div
            key={step}
            className={cn(
              "h-1.5 flex-1 rounded-full transition-colors",
              i <= currentStep ? "bg-primary" : "bg-secondary"
            )}
          />
        ))}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        Bước {Math.max(currentStep, 0) + 1} / {STEPS.length}
      </p>
    </div>
  );
}
