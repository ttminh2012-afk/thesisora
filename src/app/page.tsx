import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { StatsSection } from "@/components/site/stats-section";
import { LiveActivity } from "@/components/site/live-activity";
import { FeaturesGrid } from "@/components/site/features-grid";
import { ResearchProfiles } from "@/components/site/research-profiles";
import { FinalCta } from "@/components/site/cta-section";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <StatsSection />
        <ResearchProfiles />
        <FeaturesGrid />
        <LiveActivity />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}
