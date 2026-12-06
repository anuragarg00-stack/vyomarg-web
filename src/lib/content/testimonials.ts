/**
 * Testimonials for the home page. Add only real ones, word for word, with the
 * client's permission. A link to the public review (on Upwork or Clutch, say)
 * lets visitors check it. While this list is empty, the section is hidden.
 */
export type Testimonial = {
  quote: string;
  name: string;
  /** Their role and company, as they agreed to be named. */
  role: string;
  /** The public review, if there is one. */
  source?: { label: string; href: string };
};

export const testimonials: Testimonial[] = [];
