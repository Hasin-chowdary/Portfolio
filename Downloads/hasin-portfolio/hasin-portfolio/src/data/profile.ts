import { settings } from "./site";

const orNull = (v: string) => (v.trim() ? v : null);

/** Personal details and links, from the Site settings in the editor. Empty links become null. */
export const profile = {
  name: settings.name,
  initials: settings.initials,
  role: settings.role,
  location: settings.location,
  email: orNull(settings.email),
  formEndpoint: orNull(settings.formEndpoint),
  links: {
    github: orNull(settings.links.github),
    linkedin: orNull(settings.links.linkedin),
    codechef: orNull(settings.links.codechef),
    resume: orNull(settings.resume),
  },
  resumeButtonLabel: settings.resumeButtonLabel,
};
