import type { Metadata } from "next";

import { Emph } from "@/components/motion/Doodles";
import { FaqList } from "@/components/sections/FaqList";
import { AudienceCards } from "@/components/sections/home/AudienceCards";
import { FactStrip } from "@/components/sections/home/FactStrip";
import { FeatureTabs } from "@/components/sections/home/FeatureTabs";
import { Hero } from "@/components/sections/home/Hero";
import { PricingTeaser } from "@/components/sections/home/PricingTeaser";
import { ScoresBand } from "@/components/sections/home/ScoresBand";
import { TryIt } from "@/components/sections/home/TryIt";
import { PathRoute } from "@/components/sections/PathRoute";
import { ArrowLink, SectionHeading } from "@/components/sections/primitives";
import { RecordSection } from "@/components/sections/RecordSection";
import { SignupSection } from "@/components/sections/SignupSection";
import { StraightAnswers } from "@/components/sections/StraightAnswers";
import { homeFaqs } from "@/lib/content/faq";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: siteConfig.title },
  alternates: { canonical: "/" },
};

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: siteConfig.name,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: siteConfig.url,
  description: siteConfig.description,
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <FactStrip />
      <TryIt />
      <PathRoute />
      <FeatureTabs />
      <RecordSection className="bg-background" />
      <ScoresBand />
      <AudienceCards />
      <PricingTeaser />
      <StraightAnswers className="bg-mist-100" />

      <section aria-labelledby="faq-heading" className="section-y bg-white">
        <div className="container-site grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              id="faq-heading"
              align="left"
              title={
                <>
                  Questions <Emph>people ask</Emph>
                </>
              }
              lead="Short, honest answers. You'll find more on the FAQ page."
            />
            <ArrowLink href="/faq" className="mt-6">
              Read all the questions
            </ArrowLink>
          </div>
          <FaqList items={homeFaqs} />
        </div>
      </section>

      <SignupSection />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }} />
    </>
  );
}
