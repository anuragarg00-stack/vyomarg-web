import { SpotChip } from "@/components/illustrations/spots";
import type { Solution } from "../types";

const solution: Solution = {
  slug: "use-ai",
  quote: "I want to use AI in my business",
  name: "Using AI in your business",
  short: "Start with one AI task that does a real job.",
  icon: SpotChip,
  tone: "blush",
  headline: { text: "Put AI to work on", emph: "one real task first" },
  intro:
    "We find the tasks where AI can help your business, set up a chatbot or automation to take them on, and show your team how to use it. Wherever a mistake would matter, a person checks its work.",
  problem: {
    title: "Plenty of tools, no clear place to start",
    body: [
      "Your team spends time on the same jobs every week: answering the same questions, copying details from one system to another, reading long documents to find one fact. You're sure AI could take some of that on, but there are so many tools and no obvious first step.",
      "You may have tried already: a chatbot that gave customers wrong answers, or a subscription nobody uses. And you're not sure which tools you can trust with your customers' information.",
    ],
  },
  causes: [
    {
      title: "No clear first task",
      body: "AI can do many things, so teams try a little of everything and finish nothing. One well-chosen task is a better place to start.",
    },
    {
      title: "Generic tools give generic answers",
      body: "A general AI tool doesn't know your products, prices or policies. Unless it's set up with your own information, its answers are vague or wrong.",
    },
    {
      title: "Worries about mistakes and data",
      body: "Wrong answers to customers and private information in the wrong place are real risks. Without clear rules for both, projects stall.",
    },
    {
      title: "Nobody shows the team how",
      body: "When a tool arrives without training, people go back to the old way of working, and the subscription keeps running.",
    },
  ],
  approach: [
    {
      title: "Find the right first task",
      body: "We look at where your team's time goes, assess where AI is ready to help, and agree with you which task to start with.",
      service: "ai-automation",
    },
    {
      title: "Start with one tool",
      body: "That might be a chatbot for your website or WhatsApp, or an automation built with Zapier, Make or n8n, set up around your own information and the way your team works.",
      service: "ai-automation",
    },
    {
      title: "Keep a person in charge",
      body: "Where a mistake would matter, a person checks the work before it goes out. We train your team to use the tool, check its work and step in when needed.",
      service: "ai-automation",
    },
    {
      title: "Add more as you go",
      body: "Once the first tool is part of the routine, we can add more: tools that draft support replies, qualify sales leads, answer staff questions from your documents or summarise long files.",
      service: "ai-automation",
    },
  ],
  package: "ai-starter",
  faqs: [
    {
      q: "Will AI replace my staff?",
      a: "That isn't what we set it up to do. It takes on repetitive work, such as answering common questions, drafting replies and sorting documents, so your team has more time for the work that needs them.",
    },
    {
      q: "What if it gets something wrong?",
      a: "Where a mistake would matter, a person checks its work before anything goes out. We also agree with you what it should answer, and what it should leave to your team.",
    },
    {
      q: "What information will the AI tools see?",
      a: "Only what you decide. We agree that with you in writing before work starts, and we can sign an NDA (non-disclosure agreement) if you need one.",
    },
    {
      q: "Where should we start?",
      a: "With our AI Starter package: an audit of where AI fits your business, one chatbot or automation, and training for your team.",
    },
  ],
  seoTitle: "Use AI in your business, one task at a time",
  seoDescription:
    "Find where AI can help, start with one chatbot or automation, and train your team to use it, with a person checking its work where mistakes would matter.",
};

export default solution;
