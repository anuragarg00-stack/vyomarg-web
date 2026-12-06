import type { Article } from "../types";

const article: Article = {
  slug: "cold-email-rules",
  title: "The rules on cold email, in plain English",
  description:
    "What the GDPR and CAN-\u2060SPAM ask of cold email to businesses, in plain English, and the habits of a careful campaign. General information, not legal advice.",
  category: "Outreach",
  minutes: 5,
  published: "2026-12-06",
  intro:
    "Cold email can be a sensible way to start conversations with businesses that could use what you sell. It also comes with rules. Two sets come up again and again: CAN-\u2060SPAM, the United States law on commercial email, and the GDPR, the European Union's data protection law, which the UK has kept a version of. This article explains, in general terms, what each one asks for and how a careful campaign respects them. It is general information, not legal advice. The rules change, they differ between countries and how they apply depends on your situation, so for advice on your own campaigns, speak to a qualified lawyer.",
  sections: [
    {
      heading: "In the United States: honest emails and an easy way out",
      paragraphs: [
        "CAN-\u2060SPAM covers commercial email: email whose main purpose is to promote a product or service. It applies to emails sent to businesses as well as to consumers, so business-to-business outreach is not exempt.",
        "The law doesn't ask you to get permission before your first email. What it asks for is honesty about who you are and what you're sending, and a simple way for people to stop hearing from you. In practice, that means:",
      ],
      list: [
        "Honest headers: the details that show who an email is from and where replies go must be accurate and identify the real sender.",
        "Honest subject lines: the subject must reflect what the email is about, not trick people into opening it.",
        "Saying it's an ad where required: where the law calls for it, make clear that the email is an advertisement.",
        "A valid postal address: every email must include a valid postal address for your business.",
        "A working opt-out: every email needs a clear way to stop receiving your emails. It must keep working for at least 30 days after you send, and opt-out requests must be honoured within 10 business days.",
      ],
    },
    {
      heading: "In Europe and the United Kingdom: a fair reason and openness",
      paragraphs: [
        "The GDPR, short for General Data Protection Regulation, protects personal data, and so does the UK's version of it. Personal data means information about a person who can be identified. In business outreach, that usually includes a named contact's work email address, so the GDPR matters even when you're writing to someone in their professional role. If you email people in Europe or the UK, it's safest to assume these rules apply to you, wherever your business is based.",
        "The GDPR on its own doesn't rule out cold email, but it does ask you to handle people's data fairly and openly. For business outreach, a few points matter most:",
      ],
      list: [
        "A lawful basis: you need a legal reason to use someone's data. For business outreach, this can be legitimate interests, which means you have a genuine business reason to contact the person, and that reason isn't outweighed by their own interests and rights.",
        "Openness: tell people who you are, why you're contacting them and where you got their details.",
        "Objections honoured: if someone objects to receiving your marketing, stop using their data for it.",
      ],
    },
    {
      heading: "Country rules on email marketing",
      paragraphs: [
        "On top of the GDPR, every EU country, and the UK, has its own rules on email marketing. In the UK these are in PECR (the Privacy and Electronic Communications Regulations), which sits alongside the UK's data protection law.",
        "These rules differ from country to country, and some require consent before you send a marketing email, even to a business address. A campaign that's fine in one market may need changes in another. Before you email a new country, check its rules, or ask a lawyer who knows them. The same goes for markets outside Europe and the US: check the rules of every country on your list.",
      ],
    },
    {
      heading: "How a careful campaign respects the rules",
      paragraphs: [
        "Following the rules is easier when it's built into how a campaign runs, rather than checked at the end. The habits below cover the points above. They also tend to make your emails more welcome, because a relevant, honest message from a real person is easier to say yes to.",
      ],
      list: [
        "Choose each recipient for a reason: contact people whose role makes your offer relevant to their work, and write down why.",
        "Record where each contact's details came from, so you can tell them if they ask, and mention it briefly in your first email.",
        "Introduce yourself honestly, with your real name, your company and a sender address that receives replies.",
        "Write subject lines that match the email. If a subject would surprise someone once they've read the email, change it.",
        "Include your business's postal address and a link to your privacy notice in every email.",
        "Give a clear way to opt out in every email, and test that it works.",
        "Keep a do-not-contact list of everyone who has opted out or objected, and check every new list against it before you send.",
        "Collect only the details you need, keep them accurate and delete contacts you no longer have a reason to keep.",
        "Keep follow-ups few and polite, and stop when someone shows no interest.",
      ],
    },
    {
      heading: "Questions to ask before you hire help",
      paragraphs: [
        "If someone else runs outreach for you, the emails still carry your name and your reputation. In the US, you also stay legally responsible for emails sent on your behalf: hiring someone else to send them doesn't pass that responsibility on. Ask them to explain, in plain words, how their campaigns handle each of the points above. If they can't answer clearly, that's a risk to your brand, however good their messages are.",
        "And whoever sends the emails, treat this article as a starting point. It is general information, not legal advice, so check your own campaigns with a qualified lawyer.",
      ],
      list: [
        "Who will the emails go to, and why is the offer relevant to them?",
        "Where does the contact data come from, and can you show me the record for any contact?",
        "For contacts in Europe and the UK, what lawful basis do you rely on, and is the reasoning written down?",
        "What does every email include: a postal address, a way to opt out and privacy information?",
        "How are opt-outs and objections recorded, and how quickly are they acted on?",
        "Which countries are on the list, and have their own rules been checked?",
      ],
    },
  ],
  takeaway:
    "Be honest about who you are and why you're writing, have a fair reason to contact each person, tell them where you found their details and make it easy to say no. At Vyomarg, we run cold email in line with GDPR and CAN-\u2060SPAM, and every email has a clear way to opt out.",
  service: "lead-generation",
};

export default article;
