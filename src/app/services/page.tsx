import type { Metadata } from "next";

import { PillarOrbit } from "@/components/illustrations/PillarOrbit";
import { SpotTeam } from "@/components/illustrations/spots";
import { Emph } from "@/components/motion/Doodles";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { LinkCard, PointCard } from "@/components/sections/cards";
import { CtaBand } from "@/components/sections/CtaBand";
import { DarkHero } from "@/components/sections/DarkHero";
import { ArrowLink, SectionHeading } from "@/components/sections/primitives";
import { engagementModels } from "@/lib/content/process";
import { pillarShortName, pillars, serviceBySlug } from "@/lib/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services: marketing, sales, websites, apps and AI",
  description:
    "Six services under one roof: lead generation, digital marketing, branding, sales growth, websites and apps, and AI and automation. Plus dedicated teams.",
  path: "/services",
});

export default function ServicesPage() {
  const teams = serviceBySlug("dedicated-teams");
  return (
    <>
      <DarkHero
        eyebrow="Services"
        eyebrowIcon={SpotTeam}
        title={
          <>
            Everything you need to grow, <Emph tone="dark">under one roof</Emph>
          </>
        }
        lead="From your first lead to the software that runs your business: marketing, sales, websites, apps and AI, planned together and reported on clearly."
        secondary={{ label: "See the six services", href: "#pillars" }}
      >
        <PillarOrbit
          pillars={pillars.map((p) => ({ label: p.name, short: pillarShortName[p.slug], href: `/services/${p.slug}`, icon: <p.icon /> }))}
          core="One team"
          note="six services"
          label="Our six services"
          className="max-w-[30rem]"
        />
      </DarkHero>

      <section id="pillars" aria-labelledby="pillars-heading" className="section-y bg-background">
        <div className="container-site">
          <SectionHeading
            id="pillars-heading"
            eyebrow="Six services"
            title={
              <>
                Pick what you need, <Emph>or let us help</Emph>
              </>
            }
            lead="Start with one service and add others as you grow. If you're not sure which fits, the Free Growth Audit is a good place to begin."
          />
          <Stagger className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((s) => (
              <StaggerItem key={s.slug}>
                <LinkCard
                  href={`/services/${s.slug}`}
                  icon={s.icon}
                  tone={s.tone}
                  title={s.name}
                  body={s.short}
                  cta="See the service"
                  size="lg"
                />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section aria-labelledby="teams-heading" className="section-y-sm bg-mist-100">
        <div className="container-site">
          <div className="grid items-center gap-8 rounded-[2rem] border border-mist-200 bg-white p-6 sm:p-10 lg:grid-cols-[1fr_auto] lg:gap-12">
            <div className="flex flex-col items-start gap-3">
              <span className="inline-flex rounded-full bg-gold-100 px-3 py-1 text-[0.8125rem] font-semibold text-gold-900">Also available</span>
              <h2 id="teams-heading" className="font-display text-display-3 font-bold text-night-950">
                {teams.name}
              </h2>
              <p className="max-w-2xl text-lead text-night-600">{teams.short}</p>
            </div>
            <ArrowLink href={`/services/${teams.slug}`}>About dedicated teams</ArrowLink>
          </div>
        </div>
      </section>

      <section id="models" aria-labelledby="models-heading" className="section-y bg-background">
        <div className="container-site">
          <SectionHeading
            id="models-heading"
            eyebrow="Ways to work with us"
            title={
              <>
                Three ways <Emph>to work together</Emph>
              </>
            }
            lead="Choose the model that fits the work. Whichever you pick, you own everything we make for you."
          />
          <Stagger className="mt-12 grid gap-4 sm:mt-14 md:grid-cols-3">
            {engagementModels.map((m) => (
              <StaggerItem key={m.title}>
                <PointCard icon={m.icon} tone={m.tone} title={m.title} body={`${m.body} Best for: ${m.bestFor.charAt(0).toLowerCase()}${m.bestFor.slice(1)}`} />
              </StaggerItem>
            ))}
          </Stagger>
          <div className="mt-10 flex justify-center">
            <ArrowLink href="/packages">See the packages</ArrowLink>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
