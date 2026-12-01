import { LeadDemo } from "@/components/demo/LeadDemo";
import { Emph } from "@/components/motion/Doodles";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/sections/primitives";

/** The working demo. */
export function TryIt() {
  return (
    <section id="try" aria-labelledby="try-heading" className="section-y bg-background">
      <div className="container-site">
        <SectionHeading
          id="try-heading"
          eyebrow="Live demo"
          note="go on, click around"
          title={
            <>
              Find your <Emph>next call</Emph>
            </>
          }
          lead="This is a small working version of the Leads screen, with 12 invented companies and enough sample credits for three records. Sort by the score that fits what you sell, then unlock a record."
        />
        <Reveal y={32} className="mt-12 sm:mt-14">
          <LeadDemo />
        </Reveal>
      </div>
    </section>
  );
}
