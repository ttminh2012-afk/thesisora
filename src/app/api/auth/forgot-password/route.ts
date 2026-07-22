import { NextResponse } from "next/server";
import { z } from "zod";

import { requestPasswordReset } from "@/lib/auth-tokens";

const schema = z.object({ email: z.string().trim().email() });

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Email không hợp lệ." }, { status: 400 });
  }

  await requestPasswordReset(parsed.data.email);

  // Always return ok to prevent account enumeration.
  return NextResponse.json({ ok: true });
}
