import Link from "next/link";

const COLUMNS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Product",
    links: [
      { href: "/features", label: "Features" },
      { href: "/pricing", label: "Pricing" },
      { href: "/research-integrity", label: "Research Integrity" },
      { href: "/status", label: "System Status" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { href: "/solutions/students", label: "Student Researcher" },
      { href: "/solutions/masters", label: "Masters Researcher" },
      { href: "/solutions/doctoral", label: "Doctoral Researcher" },
      { href: "/solutions/institutions", label: "Institutions" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/resources/blog", label: "Blog" },
      { href: "/resources/guides", label: "Guides" },
      { href: "/resources/documentation", label: "Documentation" },
      { href: "/help", label: "Help Center" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Service" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 sm:px-6 md:grid-cols-5 lg:px-8">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 text-lg font-bold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              T
            </span>
            Thesisora
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Nền tảng Trí tuệ và Quản trị Nghiên cứu Học thuật.
          </p>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h4 className="text-sm font-semibold">{col.title}</h4>
            <ul className="mt-3 space-y-2">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-border px-4 py-6 text-center text-xs text-muted-foreground sm:px-6 lg:px-8">
        © {new Date().getFullYear()} Thesisora. All rights reserved.
      </div>
    </footer>
  );
}
