import { getServerSession } from "next-auth";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

import { SettingsClient } from "./settings-client";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/sign-in");

  const profile = await prisma.profile.findUnique({ where: { userId: session.user.id } });
  if (!profile) redirect("/onboarding/profile");

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-2xl font-bold">Settings</h1>
      <p className="mt-1 text-sm text-muted-foreground">Cập nhật hồ sơ và tuỳ chọn của bạn.</p>
      <div className="mt-6">
        <SettingsClient
          initial={{
            institution: profile.institution ?? "",
            discipline: profile.discipline ?? "",
            academicLevel: profile.academicLevel ?? "STUDENT",
            preferredLanguage: profile.preferredLanguage,
            preferredCitationStyle: profile.preferredCitationStyle,
            preferredAnalysisSoftware: profile.preferredAnalysisSoftware ?? "",
            publicationTarget: profile.publicationTarget ?? "",
          }}
        />
      </div>
    </div>
  );
}
