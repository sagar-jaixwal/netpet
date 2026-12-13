import { Hero } from "@/components/marketing/hero";
import { PartnershipPopup } from "@/components/marketing/partnership-popup";
import { PartnershipSection } from "@/components/marketing/partnership-section";
import { ProcessTimeline } from "@/components/marketing/process-timeline";
import { Services } from "@/components/marketing/services";
import { getPublishedContent } from "@/services/content";

export default async function HomePage() {
  const [heroContent, servicesContent] = await Promise.all([
    getPublishedContent("home-hero").catch(() => null),
    getPublishedContent("home-services").catch(() => null),
  ]);

  const hero = (heroContent?.content ?? {}) as {
    eyebrow?: string;
    headline?: string;
    subheadline?: string;
    primaryCta?: string;
    secondaryCta?: string;
  };

  const services = (servicesContent?.content ?? {}) as {
    items?: Array<{ title: string; description: string }>;
  };

  return (
    <>
      <Hero
        eyebrow={hero.eyebrow}
        headline={hero.headline}
        subheadline={hero.subheadline}
        primaryCta={hero.primaryCta}
        secondaryCta={hero.secondaryCta}
      />
      <Services items={services.items} />
      <PartnershipSection />
      <ProcessTimeline />
      <PartnershipPopup />
    </>
  );
}
