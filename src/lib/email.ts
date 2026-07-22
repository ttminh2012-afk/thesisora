import nodemailer from "nodemailer";

function getTransport() {
  const host = process.env.EMAIL_SERVER_HOST;
  const port = Number(process.env.EMAIL_SERVER_PORT ?? 465);
  const user = process.env.EMAIL_SERVER_USER;
  const pass = process.env.EMAIL_SERVER_PASSWORD;

  if (!host || !user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

async function send(to: string, subject: string, html: string) {
  const transport = getTransport();
  const from = process.env.EMAIL_FROM ?? "Thesisora <no-reply@thesisora.com>";

  if (!transport) {
    // No SMTP configured (e.g. local dev) — log instead of failing the request.
    console.warn(`[email:not-configured] to=${to} subject="${subject}"\n${html}`);
    return;
  }

  await transport.sendMail({ from, to, subject, html });
}

export async function sendVerificationEmail(to: string, token: string) {
  const url = `${process.env.NEXT_PUBLIC_APP_URL}/verify-email?token=${encodeURIComponent(token)}`;
  await send(
    to,
    "Xác minh email Thesisora của bạn",
    `<p>Chào bạn,</p>
     <p>Vui lòng bấm vào liên kết dưới đây để xác minh địa chỉ email và kích hoạt tài khoản Thesisora:</p>
     <p><a href="${url}">${url}</a></p>
     <p>Liên kết có hiệu lực trong 24 giờ.</p>`
  );
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendContactMessage(params: { name: string; email: string; message: string }) {
  const inbox = process.env.CONTACT_INBOX_EMAIL ?? process.env.EMAIL_FROM ?? "ops@thesisora.com";
  await send(
    inbox,
    `[Contact] Tin nhắn mới từ ${escapeHtml(params.name)}`,
    `<p><strong>Tên:</strong> ${escapeHtml(params.name)}</p>
     <p><strong>Email:</strong> ${escapeHtml(params.email)}</p>
     <p><strong>Nội dung:</strong></p>
     <p>${escapeHtml(params.message).replace(/\n/g, "<br/>")}</p>`
  );
}

export async function sendPasswordResetEmail(to: string, token: string) {
  const url = `${process.env.NEXT_PUBLIC_APP_URL}/reset-password?token=${encodeURIComponent(token)}`;
  await send(
    to,
    "Đặt lại mật khẩu Thesisora",
    `<p>Chúng tôi nhận được yêu cầu đặt lại mật khẩu cho tài khoản của bạn.</p>
     <p>Bấm vào liên kết dưới đây để đặt mật khẩu mới (hiệu lực 1 giờ):</p>
     <p><a href="${url}">${url}</a></p>
     <p>Nếu bạn không yêu cầu điều này, hãy bỏ qua email này.</p>`
  );
}
