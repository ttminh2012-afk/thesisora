"use client";

import { useState } from "react";
import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";

interface ProfileData {
  institution: string;
  discipline: string;
  academicLevel: string;
  preferredLanguage: string;
  preferredCitationStyle: string;
  preferredAnalysisSoftware: string;
  publicationTarget: string;
}

export function SettingsClient({ initial }: { initial: ProfileData }) {
  const [form, setForm] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSaving(false);
    setSaved(true);
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-lg space-y-4">
      <div className="space-y-2">
        <Label>Cơ sở đào tạo / tổ chức</Label>
        <Input value={form.institution} onChange={(e) => setForm({ ...form, institution: e.target.value })} />
      </div>
      <div className="space-y-2">
        <Label>Lĩnh vực nghiên cứu</Label>
        <Input value={form.discipline} onChange={(e) => setForm({ ...form, discipline: e.target.value })} />
      </div>
      <div className="space-y-2">
        <Label>Trình độ học thuật</Label>
        <Select
          value={form.academicLevel}
          onChange={(e) => setForm({ ...form, academicLevel: e.target.value })}
        >
          <option value="STUDENT">Student</option>
          <option value="MASTERS">Masters</option>
          <option value="DOCTORAL">Doctoral</option>
          <option value="FACULTY">Faculty</option>
        </Select>
      </div>
      <div className="space-y-2">
        <Label>Ngôn ngữ ưu tiên</Label>
        <Select
          value={form.preferredLanguage}
          onChange={(e) => setForm({ ...form, preferredLanguage: e.target.value })}
        >
          <option value="vi">Tiếng Việt</option>
          <option value="en">English</option>
        </Select>
      </div>
      <div className="space-y-2">
        <Label>Kiểu trích dẫn ưu tiên</Label>
        <Select
          value={form.preferredCitationStyle}
          onChange={(e) => setForm({ ...form, preferredCitationStyle: e.target.value })}
        >
          <option value="APA7">APA 7</option>
          <option value="MLA">MLA</option>
          <option value="Chicago">Chicago</option>
          <option value="Harvard">Harvard</option>
          <option value="IEEE">IEEE</option>
        </Select>
      </div>
      <div className="space-y-2">
        <Label>Phần mềm phân tích ưu tiên</Label>
        <Select
          value={form.preferredAnalysisSoftware}
          onChange={(e) => setForm({ ...form, preferredAnalysisSoftware: e.target.value })}
        >
          <option value="">Chưa xác định</option>
          <option value="Stata">Stata</option>
          <option value="R">R</option>
          <option value="Python">Python</option>
          <option value="SPSS">SPSS</option>
        </Select>
      </div>
      <div className="space-y-2">
        <Label>Mục tiêu công bố</Label>
        <Input
          value={form.publicationTarget}
          onChange={(e) => setForm({ ...form, publicationTarget: e.target.value })}
        />
      </div>

      <Button type="submit" disabled={saving}>
        {saved && !saving ? (
          <>
            <Check className="h-4 w-4" /> Đã lưu
          </>
        ) : saving ? (
          "Đang lưu…"
        ) : (
          "Lưu thay đổi"
        )}
      </Button>
    </form>
  );
}
