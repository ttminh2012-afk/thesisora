import { NextResponse } from "next/server";
import { z } from "zod";

import { sendContactMessage } from "@/lib/email";

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  message: z.string().trim().min(10).max(4000),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Vui lòng điền đầy đủ và hợp lệ thông tin." }, { status: 400 });
  }

  await sendContactMessage(parsed.data);

  return NextResponse.json({ ok: true });
}
