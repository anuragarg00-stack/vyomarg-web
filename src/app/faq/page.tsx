import type { Metadata } from "next";

import { SpotChat, SpotQuestion, SpotTelescope } from "@/components/illustrations/spots";
import { Emph } from "@/components/motion/Doodles";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqList, FaqSchema } from "@/components/sections/FaqList";
import { PageHero } from "@/components/sections/PageHero";
import { TileFan } from "@/components/sections/TileFan";
import { faqGroups } from "@/lib/content/faq";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Questions and answers",
  description:
<<<<<<< HEAD
    "Straight answers on working with Vyomarg: engagement models, pricing and payment, contracts and IP, our process, time zones and the Free Growth Audit.",
=======
    "Straight answers about Business Data: what's free, where the records come from, how scores and credits work, and what the product doesn't do.",
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <PageHero
        tone="blush"
        layout="split"
        eyebrow="FAQ"
        eyebrowIcon={SpotQuestion}
        title={
          <>
            Ask us <Emph>the hard ones</Emph>
          </>
        }
<<<<<<< HEAD
        lead="How we work, how pricing works, who owns what, and how we fit around your time zone."
        primary={{ label: "Book a call", href: "/book" }}
=======
        lead="Here is how Business Data works, what it costs, and what it can't do."
        primary={{ label: "Start free", href: "/signup" }}
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
        secondary={{ label: "Contact us", href: "/contact" }}
        visual={<TileFan tiles={[{ icon: SpotChat, tone: "mist" }, { icon: SpotQuestion, tone: "blush" }, { icon: SpotTelescope, tone: "gold" }]} />}
      />

      <section aria-label="Questions and answers" className="section-y-sm bg-background">
        <div className="container-site grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
          <nav aria-label="Topics" className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-sm font-semibold text-night-600">Topics</p>
            <ul className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {faqGroups.map((g) => (
                <li key={g.id}>
                  <a
                    href={`#${g.id}`}
                    className="block rounded-full border border-mist-300 bg-white px-4 py-2 text-sm font-semibold text-night-800 transition-colors outline-none hover:border-brand-400 hover:text-brand-700 focus-visible:ring-[3px] focus-visible:ring-ring/60 lg:-ml-3 lg:rounded-xl lg:border-transparent lg:bg-transparent lg:px-3 lg:hover:border-transparent lg:hover:bg-mist-100"
                  >
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid gap-16">
            {faqGroups.map((g) => (
              <section key={g.id} id={g.id} aria-labelledby={`${g.id}-heading`}>
                <Reveal>
                  <h2 id={`${g.id}-heading`} className="mb-6 font-display text-display-3 font-bold text-night-950">
                    {g.title}
                  </h2>
                  <FaqList items={g.items} withSchema={false} />
                </Reveal>
              </section>
            ))}
          </div>
        </div>
        <FaqSchema items={faqGroups.flatMap((g) => g.items)} />
      </section>

      <CtaBand
        title="Still have a question?"
        lead="Ask us on a call, or start with a Free Growth Audit."
        primary={{ label: "Book a call", href: "/book" }}
        secondary={{ label: "Free Growth Audit", href: "/growth-audit" }}
      />
    </>
  );
}
