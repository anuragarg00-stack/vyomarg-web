import type { SpotIcon, SpotTone } from "@/components/illustrations/spots";
import type { Scores } from "@/lib/demo/recommend";

import type { CropName, ScreenName } from "./screens";

/** The picture beside a block of text, rendered by components/product/Visual.tsx. */
export type Visual =
  /** A whole screen in a window. */
  | { kind: "screen"; name: ScreenName }
  /** A readable close-up of one part of a screen. */
  | { kind: "crop"; name: CropName }
  /** A locked record beside an unlocked one. */
  | { kind: "before-after" }
  /** The columns of an export, as a small sheet. */
  | { kind: "export-sheet" }
  /** The sample companies that score highest on `sort`, with all four scores. */
  | { kind: "score-table"; sort: keyof Scores };

/** A heading whose last words are emphasised. HeadlineText draws it. */
export type Headline = { text: string; emph: string };

export type Faq = { q: string; a: string };

export type Block = {
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  visual: Visual;
};

export type Highlight = { icon: SpotIcon; title: string; body: string };

export type Feature = {
  slug: string;
  name: string;
  /** The name as it reads in the middle of a sentence. */
  inText: string;
  /** One line, for menus and cards. */
  short: string;
  icon: SpotIcon;
  tone: Exclude<SpotTone, "white">;
  headline: Headline;
  intro: string;
  hero: Visual;
  whatIs: { title: string; body: string[] };
  blocks: Block[];
  highlights: Highlight[];
  faqs: Faq[];
  related: string[];
  seoTitle: string;
  seoDescription: string;
};

export type Solution = {
  slug: string;
  /** "ERP and software vendors": who it is for. */
  name: string;
  short: string;
  icon: SpotIcon;
  headline: Headline;
  intro: string;
  /** How this audience would set up the Leads screen. */
  recipe: { label: string; value: string }[];
  hero: Visual;
  problems: Highlight[];
  blocks: (Block & { feature: string })[];
  /** Something this audience should know before relying on the data. */
  note: { title: string; body: string };
  features: string[];
  seoTitle: string;
  seoDescription: string;
};
