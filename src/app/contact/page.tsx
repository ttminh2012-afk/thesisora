import type { Metadata } from "next";

import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl">
          <h1 className="text-4xl font-bold tracking-tight">Liên hệ</h1>
          <p className="mt-4 text-muted-foreground">
            Gửi câu hỏi của bạn về Thesisora, hợp tác với cơ sở đào tạo, hoặc yêu cầu tư vấn gói Institution.
          </p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
