import { HorizonEdge, Starfield } from "@/components/illustrations/Sky";
import {
  SpotChart,
  SpotDashboard,
  SpotIdLock,
  SpotInbox,
  SpotLedger,
  SpotTelescope,
  SpotTile,
  type SpotIcon,
} from "@/components/illustrations/spots";
import { Emph } from "@/components/motion/Doodles";
import { AppWindow } from "@/components/product/AppWindow";
import { TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { screens, type ScreenName } from "@/lib/content/screens";

import { SampleNote, SectionHeading } from "./primitives";
import { TourTabs } from "./TourTabs";

const TOUR: { screen: ScreenName; icon: SpotIcon; title: string; body: string }[] = [
  {
    screen: "leads",
    icon: SpotTelescope,
    title: "Leads",
    body: "Search, filter and sort companies, with their scores next to each one.",
  },
  {
    screen: "lead",
    icon: SpotIdLock,
    title: "Lead details",
    body: "Contact details, scores and feedback for a record you have unlocked.",
  },
  {
    screen: "purchased",
    icon: SpotInbox,
    title: "Purchased Leads",
    body: "Every record you have unlocked, ready to open or export again.",
  },
  {
    screen: "dashboard",
    icon: SpotDashboard,
    title: "Dashboard",
    body: "Your balance, your unlocks and how you use credits.",
  },
  {
    screen: "usage",
    icon: SpotLedger,
    title: "Credit Usage",
    body: "Credits added and spent, with your balance after each change.",
  },
  {
    screen: "analytics",
    icon: SpotChart,
    title: "Analytics",
    body: "What is in the database, by score, industry and place.",
  },
];

/** Full screens of the product, one at a time. */
export function ProductTour({ edgeClassName = "text-background" }: { edgeClassName?: string }) {
  return (
    <section aria-labelledby="tour-heading" className="relative isolate overflow-hidden bg-night-950 text-white">
      <HorizonEdge className={edgeClassName} />
      <Starfield quiet className="-z-10" />
      <div aria-hidden className="bg-glow pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/2 opacity-60" />
      <div className="section-y container-site">
        <SectionHeading
          id="tour-heading"
          tone="dark"
          eyebrow="Product tour"
          note="have a look around"
          title={
            <>
              The screens <Emph tone="dark">you&apos;ll use</Emph>
            </>
          }
        />

        <TourTabs defaultValue="leads" className="mt-12 gap-8 sm:mt-16 lg:flex-row lg:gap-12">
          {/* Phones scroll the tabs sideways, with only the far edge faded. Tablets wrap them onto two rows. */}
          <TabsList
            aria-label="Product screens"
            className="-mx-4 flex h-auto w-[calc(100%+2rem)] shrink-0 justify-start gap-2 overflow-x-auto rounded-none bg-transparent p-2 px-4 [scrollbar-width:none] max-sm:[mask-image:linear-gradient(to_right,black_calc(100%_-_1rem),transparent)] sm:mx-0 sm:w-full sm:px-2 sm:max-lg:flex-wrap sm:max-lg:overflow-visible lg:w-80 lg:flex-col lg:items-stretch lg:self-start lg:overflow-visible"
          >
            {TOUR.map(({ screen, icon, title, body }) => (
              <TabsTrigger
                key={screen}
                value={screen}
                className="group h-auto min-w-max flex-none items-start justify-start gap-3 rounded-2xl border border-white/15 bg-white/[0.05] px-4 py-3 text-left whitespace-normal text-white/90 hover:bg-white/10 hover:text-white data-[state=active]:border-white data-[state=active]:bg-white data-[state=active]:text-night-950 data-[state=active]:shadow-float lg:min-w-0"
              >
                <SpotTile icon={icon} size="sm" tone="mist" />
                <span className="min-w-0 self-center">
                  <span className="block text-[0.9375rem] font-semibold">{title}</span>
                  <span className="mt-0.5 hidden text-[0.8125rem] leading-snug font-normal text-white/75 group-data-[state=active]:text-night-500 lg:block">
                    {body}
                  </span>
                </span>
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="min-w-0 flex-1">
            {TOUR.map((t) => (
              <TabsContent
                key={t.screen}
                value={t.screen}
                className="duration-500 data-[state=active]:animate-in data-[state=active]:fade-in-0 motion-reduce:animate-none!"
              >
                <p className="mb-4 text-[0.9375rem] text-white/85 lg:hidden">{t.body}</p>
                <AppWindow screen={screens[t.screen]} className="shadow-frame" sizes="(min-width: 1280px) 860px, 100vw" />
              </TabsContent>
            ))}
            <SampleNote tone="dark" className="mt-5" />
          </div>
        </TourTabs>
      </div>
    </section>
  );
}
