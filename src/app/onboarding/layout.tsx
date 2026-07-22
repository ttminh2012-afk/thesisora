import { OnboardingProvider } from "@/lib/onboarding-context";

import { OnboardingProgress } from "./onboarding-progress";

export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return (
    <OnboardingProvider>
      <div className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-4 py-12">
        <OnboardingProgress />
        {children}
      </div>
    </OnboardingProvider>
  );
}
