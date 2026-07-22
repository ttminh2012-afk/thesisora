import Link from "next/link";
import { GraduationCap, Landmark, Microscope, School, UserCheck, Users } from "lucide-react";

const PROFILES = [
  { icon: School, title: "Student Researcher", href: "/solutions/students", tagline: "Basic Research Mode" },
  { icon: GraduationCap, title: "Masters Researcher", href: "/solutions/masters", tagline: "Advanced Academic Mode" },
  { icon: Microscope, title: "Doctoral Researcher", href: "/solutions/doctoral", tagline: "Doctoral Governance Mode" },
  { icon: Users, title: "Faculty Researcher", href: "/solutions/researchers", tagline: "Independent & funded research" },
  { icon: UserCheck, title: "Research Supervisor", href: "/solutions/supervisors", tagline: "Progress & integrity oversight" },
  { icon: Landmark, title: "Institution", href: "/solutions/institutions", tagline: "University & institute-wide" },
];

export function ResearchProfiles() {
  return (
    <section className="border-t border-border px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Được thiết kế cho từng vai trò nghiên cứu</h2>
          <p className="mt-4 text-muted-foreground">Từ sinh viên nghiên cứu khoa học đến cơ sở đào tạo.</p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROFILES.map((profile) => (
            <Link
              key={profile.href}
              href={profile.href}
              className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40 hover:bg-secondary/40"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <profile.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium">{profile.title}</p>
                <p className="text-sm text-muted-foreground">{profile.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
