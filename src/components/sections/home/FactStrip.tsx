import {
  Columns3,
  Eye,
  FileSpreadsheet,
  Flag,
  Gauge,
  Infinity as InfinityIcon,
  MapPin,
  Receipt,
  Search,
  Tags,
  type LucideIcon,
} from "lucide-react";

/*
 * Where other sites put customer logos. Vyomarg has none that are approved for
 * use, so the strip shows things anyone can check in the product.
 */
const FACTS: { icon: LucideIcon; label: string }[] = [
  { icon: Search, label: "Search by company, contact name, phone, city or industry" },
  { icon: MapPin, label: "Filter by state, city and industry" },
  { icon: Tags, label: "Seven company types" },
  { icon: Gauge, label: "Four scores, from 0 to 100" },
  { icon: Eye, label: "Open any record for free" },
  { icon: Receipt, label: "See the cost before you unlock" },
  { icon: FileSpreadsheet, label: "Excel and CSV exports" },
  { icon: Flag, label: "Flag numbers that don't work" },
  { icon: Columns3, label: "Choose which columns you see" },
  { icon: InfinityIcon, label: "Credits don't expire" },
];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-3 pr-3">
      {FACTS.map(({ icon: Icon, label }) => (
        <li
          key={label}
          className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium whitespace-nowrap"
        >
          <Icon className="size-4 text-clay-300" aria-hidden />
          {label}
        </li>
      ))}
    </ul>
  );
}

/** A drifting row of product facts between the hero and the page. It pauses on hover. */
export function FactStrip() {
  return (
    <section
      aria-labelledby="facts-heading"
      className="relative z-10 border-y-[3px] border-clay-400 bg-gradient-to-r from-prussian-950 via-royal-800 to-prussian-950 py-7 text-white sm:py-8"
    >
      <h2 id="facts-heading" className="container-site text-center text-base font-semibold sm:text-lg">
        What you get with every account
      </h2>
      <div className="mask-fade-x mt-5 flex overflow-hidden motion-reduce:overflow-x-auto">
        <div className="animate-marquee flex w-max [--marquee-duration:60s] hover:[animation-play-state:paused]">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
