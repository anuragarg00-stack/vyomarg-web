import { SpotPalette } from "@/components/illustrations/spots";
import type { Service } from "../types";

const service: Service = {
  slug: "branding-creative",
  name: "Branding & Creative",
  inText: "branding and creative",
  short: "A brand and sales materials that earn trust.",
  icon: SpotPalette,
  tone: "blush",
  headline: { text: "Look as good as", emph: "the work you do" },
  intro:
    "We shape your brand, design your logo and visual identity, and create the pitch decks and brochures you use to win business, so buyers trust you before the first call.",
  problem: {
    title: "Your brand hasn't kept up with your business",
    body: [
      "You do good work, but your logo, decks and brochures don't show it. Every presentation looks different, your materials are out of date, and buyers judge you before they ever speak to you.",
      "Without a clear brand, it's harder to stand out from competitors, harder to charge what you're worth, and harder for your team to explain what makes you different.",
    ],
  },
  included: [
    {
      title: "Brand strategy and identity",
      body: "We work out what you stand for, who you're for and how you should sound, then turn it into a brand identity that makes you easy to recognise and remember.",
    },
    {
      title: "Logo and visual design",
      body: "We design your logo, colours, typefaces and visual style, with simple guidelines so everything you make looks like it comes from the same company.",
    },
    {
      title: "Pitch decks and sales presentations",
      body: "We shape the story and design the slides for investor pitches and sales presentations, so your message is clear and your team presents with confidence.",
    },
    {
      title: "Brochures and sales materials",
      body: "We create brochures, one-page summaries and other sales materials that answer buyers' questions and help them say yes, designed for screen or print.",
    },
    {
      title: "Video and content planning",
      body: "We plan your videos and content: what to make, who it's for and a clear brief for each piece, so production runs smoothly and every piece supports your brand.",
    },
  ],
  process: [
    {
      title: "Discover",
      body: "We learn how you work, who you serve and how buyers see you today, and look at how your competitors present themselves.",
    },
    {
      title: "Plan",
      body: "We agree your brand's position, personality and message, and the list of what we'll design, from your logo to decks and brochures.",
    },
    {
      title: "Build",
      body: "We design your identity and materials, share drafts with you and refine them with your feedback.",
    },
    {
      title: "Optimise",
      body: "Once your brand is in use, we review how your decks and materials work in real sales conversations and refine them where needed.",
    },
  ],
  tools: null,
  deliverables: [
    "A brand strategy: your position, audience and message",
    "Your logo in the formats you need for screen and print",
    "Your colours, typefaces and brand guidelines",
    "Pitch decks and sales presentations you can edit",
    "Brochures and sales materials ready for screen or print",
    "A plan and a brief for your video and content production",
    "All the source files",
  ],
  timeline: {
    title: "Set in your proposal",
    body: "Branding usually runs as a fixed project. How long it takes depends on what you need, from a new logo to a full brand, so we set the timeline in your proposal.",
  },
  packages: ["growth-audit"],
  faqs: [
    {
      q: "Do I own the logo and designs?",
      a: "Yes. You own all the work we create for you, including the intellectual property, and you receive the source files.",
    },
    {
      q: "Can you refresh our brand rather than start again?",
      a: "Yes. If your brand has a good foundation, we can update it instead of replacing it. We'll recommend which makes more sense after the Discover step.",
    },
    {
      q: "Do you make the videos too?",
      a: "This service covers the planning: what to make, who it's for and a clear brief for each piece. That way, whoever films or writes it knows exactly what's needed.",
    },
    {
      q: "What should we send you before we start?",
      a: "Your current logo, decks, brochures and website, plus anything you like or dislike about them. If you're starting from nothing, that's fine too.",
    },
    {
      q: "How do we get started?",
      a: "With a Free Growth Audit. We look at how you win customers today and suggest where to start. If you'd like our help, we send a proposal with the scope and timeline.",
    },
  ],
  solutions: ["stalled-sales", "website-conversion"],
  seoTitle: "Brand identity, logos, pitch decks and brochures",
  seoDescription:
    "Brand strategy, logo and visual identity, pitch decks and brochures that help buyers trust you before the first call. You own every file we make.",
};

export default service;
