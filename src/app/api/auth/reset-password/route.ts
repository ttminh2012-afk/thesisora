import { NextResponse } from "next/server";
import { z } from "zod";

import { resetPassword } from "@/lib/auth-tokens";

const schema = z.object({
  token: z.string().min(10),
  password: z.string().min(8).max(200),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Dữ liệu không hợp lệ." }, { status: 400 });
  }

  const result = await resetPassword(parsed.data.token, parsed.data.password);

  if (result === "invalid") {
    return NextResponse.json({ error: "Liên kết không hợp lệ." }, { status: 400 });
  }
  if (result === "expired") {
    return NextResponse.json({ error: "Liên kết đã hết hạn." }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
