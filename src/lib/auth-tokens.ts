import { randomBytes } from "crypto";

import bcrypt from "bcryptjs";

import { sendPasswordResetEmail } from "@/lib/email";
import { prisma } from "@/lib/prisma";

export type VerifyEmailResult = "verified" | "invalid" | "expired";

export async function verifyEmailToken(token: string): Promise<VerifyEmailResult> {
  const record = await prisma.verificationToken.findUnique({ where: { token } });
  if (!record) return "invalid";

  if (record.expires < new Date()) {
    await prisma.verificationToken.delete({ where: { token } }).catch(() => undefined);
    return "expired";
  }

  await prisma.user.update({
    where: { email: record.identifier },
    data: { emailVerified: new Date() },
  });

  await prisma.verificationToken.delete({ where: { token } });

  return "verified";
}

export async function requestPasswordReset(email: string): Promise<void> {
  const user = await prisma.user.findUnique({ where: { email: email.toLowerCase().trim() } });
  // Always behave the same way whether or not the account exists, to avoid user enumeration.
  if (!user || !user.passwordHash) return;

  const token = randomBytes(32).toString("hex");
  await prisma.passwordResetToken.create({
    data: {
      token,
      userId: user.id,
      expiresAt: new Date(Date.now() + 60 * 60 * 1000),
    },
  });

  await sendPasswordResetEmail(user.email, token);
}

export type ResetPasswordResult = "reset" | "invalid" | "expired";

export async function resetPassword(token: string, newPassword: string): Promise<ResetPasswordResult> {
  const record = await prisma.passwordResetToken.findUnique({ where: { token } });
  if (!record || record.usedAt) return "invalid";
  if (record.expiresAt < new Date()) return "expired";

  const passwordHash = await bcrypt.hash(newPassword, 12);

  await prisma.$transaction([
    prisma.user.update({ where: { id: record.userId }, data: { passwordHash } }),
    prisma.passwordResetToken.update({ where: { token }, data: { usedAt: new Date() } }),
  ]);

  return "reset";
}
