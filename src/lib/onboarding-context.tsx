"use client";

import { createContext, useContext, useEffect, useState } from "react";

export interface OnboardingData {
  institution: string;
  researchExperience: string;
  academicLevel: "STUDENT" | "MASTERS" | "DOCTORAL" | "FACULTY";
  discipline: string;
  projectTitle: string;
  projectDescription: string;
  researchType: string;
  preferredLanguage: string;
  preferredCitationStyle: string;
  preferredAnalysisSoftware: string;
  publicationTarget: string;
}

const DEFAULTS: OnboardingData = {
  institution: "",
  researchExperience: "",
  academicLevel: "STUDENT",
  discipline: "",
  projectTitle: "",
  projectDescription: "",
  researchType: "",
  preferredLanguage: "vi",
  preferredCitationStyle: "APA7",
  preferredAnalysisSoftware: "",
  publicationTarget: "",
};

const STORAGE_KEY = "thesisora:onboarding";

interface OnboardingContextValue {
  data: OnboardingData;
  update: (patch: Partial<OnboardingData>) => void;
}

const OnboardingContext = createContext<OnboardingContextValue | null>(null);

export function OnboardingProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<OnboardingData>(DEFAULTS);

  useEffect(() => {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        setData({ ...DEFAULTS, ...JSON.parse(raw) });
      } catch {
        // ignore malformed cache
      }
    }
  }, []);

  function update(patch: Partial<OnboardingData>) {
    setData((prev) => {
      const next = { ...prev, ...patch };
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }

  return <OnboardingContext.Provider value={{ data, update }}>{children}</OnboardingContext.Provider>;
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext);
  if (!ctx) throw new Error("useOnboarding must be used within OnboardingProvider");
  return ctx;
}
