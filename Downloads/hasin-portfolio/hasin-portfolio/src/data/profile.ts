/**
 * Personal details and links. The values live in src/content/profile.json,
 * which you can edit from the private /admin page.
 *
 * An empty link renders as a clearly marked "coming soon" placeholder
 * instead of a dead link.
 */
import data from "@/content/profile.json";

const orNull = (v: string | null | undefined) => (v && v.trim() ? v : null);

export const profile = {
  name: data.name,
  role: data.role,
  location: data.location,
  headline: data.headline,
  subtitle: data.subtitle,
  /** Small status pill in the hero. Empty hides it. */
  availability: orNull(data.availability),
  email: orNull(data.email),
  /** Formspree endpoint for the contact form. NEXT_PUBLIC_FORM_ENDPOINT overrides it if set. */
  formEndpoint: orNull(data.formEndpoint),
  links: {
    github: orNull(data.links.github),
    linkedin: orNull(data.links.linkedin),
    codechef: orNull(data.links.codechef),
    resume: data.links.resume || "/resume.pdf",
  },
};

export const about = {
  paragraphs: data.about.paragraphs,
  focus: data.about.focus,
};
