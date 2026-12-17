/**
 * What the editor shows for each kind of section: plain-language labels,
 * help text, and the starting content for anything newly added.
 */
import type { Section, SectionType } from "@/lib/siteTypes";

type Common = { key: string; label: string; hint?: string };

export type Field =
  | (Common & { kind: "text" | "url" | "email"; placeholder?: string })
  | (Common & { kind: "textarea"; rows?: number })
  | (Common & { kind: "toggle" })
  | (Common & { kind: "select"; options: { value: string; label: string }[] })
  | (Common & { kind: "image" | "file"; accept: string })
  | (Common & { kind: "strings"; itemLabel: string; multiline?: boolean })
  | (Common & {
      kind: "list";
      itemLabel: string;
      /** Key whose value names each item in its header. */
      titleKey: string;
      fields: Field[];
      newItem: () => Record<string, unknown>;
    })
  | (Common & { kind: "group"; fields: Field[] });

const photoFields: Field[] = [
  { kind: "image", key: "src", label: "Image", accept: "image/*" },
  { kind: "text", key: "caption", label: "Caption", hint: "Shown under the image." },
  {
    kind: "text",
    key: "alt",
    label: "Image description for screen readers",
    hint: "Describe what the image shows. Leave empty to reuse the caption.",
  },
];

const skillIconOptions = [
  { value: "BrainCircuit", label: "Brain (machine learning)" },
  { value: "Layers", label: "Layers (deep learning)" },
  { value: "MessageSquareText", label: "Speech bubble (AI and NLP)" },
  { value: "Code2", label: "Code brackets (programming)" },
  { value: "Database", label: "Database (data)" },
  { value: "Cloud", label: "Cloud" },
  { value: "Cpu", label: "Chip (computer science)" },
  { value: "Wrench", label: "Wrench (tools)" },
  { value: "Globe", label: "Globe (web)" },
];

export const settingsFields: Field[] = [
  { kind: "text", key: "name", label: "Your name", hint: "Shown in the big heading, the menu bar and the footer." },
  { kind: "text", key: "initials", label: "Initials", hint: "The small badge at the top left, for example HC." },
  { kind: "text", key: "role", label: "Your role", hint: "A short description, for example Data Science undergraduate." },
  { kind: "text", key: "location", label: "Location", hint: "Shown in the top section." },
  { kind: "email", key: "email", label: "Email address", hint: "Leave empty to hide email everywhere." },
  {
    kind: "group",
    key: "links",
    label: "Profile links",
    hint: "Paste the full web address. An empty GitHub or LinkedIn link shows a 'coming soon' label.",
    fields: [
      { kind: "url", key: "github", label: "GitHub", placeholder: "https://github.com/..." },
      { kind: "url", key: "linkedin", label: "LinkedIn", placeholder: "https://www.linkedin.com/in/..." },
      { kind: "url", key: "codechef", label: "CodeChef", placeholder: "https://www.codechef.com/users/..." },
    ],
  },
  {
    kind: "file",
    key: "resume",
    label: "Resume (PDF)",
    accept: "application/pdf",
    hint: "Upload a new PDF (up to 10 MB) to replace your resume, then save Site settings. Visitors download it from the menu bar and the contact section.",
  },
  { kind: "text", key: "resumeButtonLabel", label: "Resume button text", hint: "The button in the menu bar." },
  {
    kind: "url",
    key: "formEndpoint",
    label: "Contact form address (Formspree)",
    hint: "Where contact form messages are sent. Leave as it is unless you change your Formspree form.",
  },
  { kind: "text", key: "seoTitle", label: "Browser tab and Google title" },
  { kind: "textarea", key: "seoDescription", label: "Google description", rows: 3, hint: "One or two sentences shown in search results." },
  {
    kind: "text",
    key: "googleSiteVerification",
    label: "Google Search Console verification code",
    hint: "In Search Console choose the HTML tag method and paste only the long code from content=\"…\". Leave empty if you don't use it.",
  },
  {
    kind: "text",
    key: "ga4Id",
    label: "Google Analytics 4 measurement ID",
    placeholder: "G-XXXXXXXXXX",
    hint: "Turns on visitor statistics. Leave empty to keep analytics off.",
  },
];

export type SectionTypeInfo = {
  label: string;
  description: string;
  /** Only one of these can exist on the page. */
  single: boolean;
  /** Shows the shared heading fields (menu label, small label, heading, intro). */
  hasHeading: boolean;
  fields: Field[];
  newData: () => Record<string, unknown>;
  defaults: { navLabel: string; kicker: string; title: string };
};

export const sectionTypes: Record<SectionType, SectionTypeInfo> = {
  hero: {
    label: "Top banner",
    description: "The first thing visitors see: your name, headline and main buttons.",
    single: true,
    hasHeading: false,
    defaults: { navLabel: "", kicker: "", title: "" },
    newData: () => ({
      availability: "",
      headline: "",
      subtitle: [],
      primaryButtonLabel: "Explore Projects",
      showGithubButton: true,
      showLinkedinButton: true,
      showLocation: true,
      showFeaturedProject: true,
      featuredLabel: "Featured project",
      featuredLinkLabel: "Case study",
    }),
    fields: [
      { kind: "text", key: "availability", label: "Status badge", hint: "The small pill above your name. Leave empty to hide it." },
      { kind: "text", key: "headline", label: "Headline", hint: "The large sentence under your name." },
      { kind: "strings", key: "subtitle", label: "Focus words", itemLabel: "word", hint: "Short words shown in a row under the headline." },
      { kind: "text", key: "primaryButtonLabel", label: "Main button text", hint: "Scrolls to your projects. Leave empty to hide it." },
      { kind: "toggle", key: "showGithubButton", label: "Show the GitHub button" },
      { kind: "toggle", key: "showLinkedinButton", label: "Show the LinkedIn button" },
      { kind: "toggle", key: "showLocation", label: "Show your location" },
      { kind: "toggle", key: "showFeaturedProject", label: "Show the featured project box", hint: "Uses the project marked as Featured." },
      { kind: "text", key: "featuredLabel", label: "Featured project label" },
      { kind: "text", key: "featuredLinkLabel", label: "Featured project link text" },
    ],
  },
  about: {
    label: "About",
    description: "A few paragraphs about you, with quick facts and focus areas.",
    single: false,
    hasHeading: true,
    defaults: { navLabel: "About", kicker: "About", title: "About me" },
    newData: () => ({ paragraphs: [""], facts: [], focusLabel: "Focus areas", focus: [] }),
    fields: [
      { kind: "strings", key: "paragraphs", label: "Paragraphs", itemLabel: "paragraph", multiline: true },
      {
        kind: "list",
        key: "facts",
        label: "Quick facts",
        itemLabel: "fact",
        titleKey: "label",
        hint: "Shown in the box beside the paragraphs.",
        newItem: () => ({ icon: "other", label: "", value: "" }),
        fields: [
          {
            kind: "select",
            key: "icon",
            label: "Icon",
            options: [
              { value: "study", label: "Graduation cap" },
              { value: "location", label: "Map pin" },
              { value: "work", label: "Briefcase" },
              { value: "other", label: "Info" },
            ],
          },
          { kind: "text", key: "label", label: "Label", hint: "For example Studying." },
          { kind: "text", key: "value", label: "Value" },
        ],
      },
      { kind: "text", key: "focusLabel", label: "Focus areas title" },
      { kind: "strings", key: "focus", label: "Focus areas", itemLabel: "focus area" },
    ],
  },
  skills: {
    label: "Skills",
    description: "Groups of skills, each with an icon and a list of tags.",
    single: false,
    hasHeading: true,
    defaults: { navLabel: "Skills", kicker: "Skills", title: "Skills" },
    newData: () => ({ groups: [] }),
    fields: [
      {
        kind: "list",
        key: "groups",
        label: "Skill groups",
        itemLabel: "skill group",
        titleKey: "title",
        newItem: () => ({ title: "", icon: "Code2", wide: false, items: [] }),
        fields: [
          { kind: "toggle", key: "hidden", label: "Hide this from the website", hint: "Keeps it here as a draft. Visitors won't see it until you untick this and save." },
          { kind: "text", key: "title", label: "Group name" },
          { kind: "select", key: "icon", label: "Icon", options: skillIconOptions },
          { kind: "toggle", key: "wide", label: "Make this card twice as wide", hint: "Useful for long lists." },
          { kind: "strings", key: "items", label: "Skills", itemLabel: "skill" },
        ],
      },
    ],
  },
  projects: {
    label: "Projects",
    description: "Project cards. Each project also gets its own detail page.",
    single: true,
    hasHeading: true,
    defaults: { navLabel: "Projects", kicker: "Projects", title: "Projects" },
    newData: () => ({ items: [] }),
    fields: [
      {
        kind: "list",
        key: "items",
        label: "Projects",
        itemLabel: "project",
        titleKey: "title",
        hint: "The first project is shown large at the top.",
        newItem: () => ({
          slug: "",
          title: "",
          shortTitle: "",
          tagline: "",
          description: "",
          thumbnail: "classification",
          featured: false,
          metrics: [],
          details: [],
          pipeline: [],
          tech: [],
          links: { github: "", demo: "", notebooks: [] },
          linkNote: "",
          screenshots: [],
        }),
        fields: [
          { kind: "toggle", key: "hidden", label: "Hide this from the website", hint: "Keeps it here as a draft. Visitors won't see it until you untick this and save." },
          { kind: "text", key: "title", label: "Project title" },
          { kind: "text", key: "shortTitle", label: "Short title", hint: "Used where space is tight." },
          {
            kind: "text",
            key: "slug",
            label: "Page address",
            hint: "Lowercase words joined by dashes, for example my-new-project. The project page will be /projects/my-new-project.",
          },
          { kind: "text", key: "tagline", label: "One-line summary" },
          { kind: "textarea", key: "description", label: "Description", rows: 3 },
          {
            kind: "select",
            key: "thumbnail",
            label: "Card illustration",
            hint: "Shown when the project has no screenshots.",
            options: [
              { value: "traffic", label: "Road network" },
              { value: "classification", label: "Data points" },
              { value: "schedule", label: "Schedule grid" },
            ],
          },
          { kind: "toggle", key: "featured", label: "Featured project", hint: "Shown in the box in the top banner. Mark only one." },
          {
            kind: "text",
            key: "category",
            label: "Category",
            hint: "For example AI / ML or Web development. Filter buttons appear above the projects once two or more categories are used.",
          },
          {
            kind: "list",
            key: "metrics",
            label: "Key numbers",
            itemLabel: "number",
            titleKey: "label",
            newItem: () => ({ value: "", label: "" }),
            fields: [
              { kind: "text", key: "value", label: "Number", hint: "For example 16,242." },
              { kind: "text", key: "label", label: "What it measures", hint: "For example road segments." },
              { kind: "text", key: "group", label: "Group (optional)", hint: "Numbers with the same group are shown together under it, for example Original study. The home page card shows the first four numbers." },
            ],
          },
          { kind: "strings", key: "details", label: "What I built", itemLabel: "point", multiline: true },
          {
            kind: "list",
            key: "pipeline",
            label: "How it fits together (steps)",
            itemLabel: "step",
            titleKey: "step",
            newItem: () => ({ step: "", note: "" }),
            fields: [
              { kind: "text", key: "step", label: "Step name" },
              { kind: "text", key: "note", label: "Note" },
            ],
          },
          { kind: "strings", key: "tech", label: "Tech stack", itemLabel: "technology", hint: "Shown as tags on the home page card, and on the project page when there are no groups below." },
          {
            kind: "list",
            key: "techGroups",
            label: "Tech stack groups (project page)",
            itemLabel: "group",
            titleKey: "name",
            hint: "Optional. Groups the tech stack by area on the project page, for example Backend or MLOps.",
            newItem: () => ({ name: "", items: [] }),
            fields: [
              { kind: "text", key: "name", label: "Group name" },
              { kind: "strings", key: "items", label: "Technologies", itemLabel: "technology" },
            ],
          },
          {
            kind: "group",
            key: "architecture",
            label: "Architecture diagram (optional)",
            hint: "A main flow of steps drawn left to right, plus boxes for supporting components. Leave empty to hide it. Write \"Name: detail\" to show a detail under a step.",
            fields: [
              { kind: "text", key: "heading", label: "Heading", hint: "For example Extended platform architecture." },
              { kind: "textarea", key: "lede", label: "Short introduction", rows: 2 },
              { kind: "strings", key: "flow", label: "Main flow steps, in order", itemLabel: "step" },
              {
                kind: "list",
                key: "groups",
                label: "Supporting components",
                itemLabel: "component box",
                titleKey: "title",
                newItem: () => ({ title: "", items: [] }),
                fields: [
                  { kind: "text", key: "title", label: "Box title" },
                  { kind: "strings", key: "items", label: "Lines in the box", itemLabel: "line" },
                ],
              },
            ],
          },
          {
            kind: "group",
            key: "links",
            label: "Links",
            hint: "An empty link hides its button.",
            fields: [
              { kind: "url", key: "github", label: "GitHub repository" },
              { kind: "url", key: "demo", label: "Live demo" },
              {
                kind: "list",
                key: "notebooks",
                label: "Other links (for example notebooks)",
                itemLabel: "link",
                titleKey: "label",
                newItem: () => ({ label: "", url: "" }),
                fields: [
                  { kind: "text", key: "label", label: "Link text" },
                  { kind: "url", key: "url", label: "Web address" },
                ],
              },
            ],
          },
          { kind: "url", key: "videoUrl", label: "Walkthrough video link", hint: "Optional. A YouTube, Loom or Google Drive link to a recorded demo." },
          { kind: "text", key: "linkNote", label: "Note beside the links", hint: "Optional." },
          {
            kind: "list",
            key: "caseStudy",
            label: "Case study sections",
            itemLabel: "case study section",
            titleKey: "heading",
            hint: "Optional write-up on the project page, for example Problem, Solution, Key innovation, Results. Leave a blank line between paragraphs. Start a line with \"- \" to make a bullet point; words before a colon in a bullet are shown in bold. Start a line with \"### \" to begin a card with that title; two or more cards are shown side by side. Only write what is true.",
            newItem: () => ({ heading: "", body: "", image: "", imageAlt: "" }),
            fields: [
              { kind: "text", key: "heading", label: "Heading", hint: "For example Problem statement." },
              { kind: "textarea", key: "body", label: "Text", rows: 6 },
              { kind: "image", key: "image", label: "Image or diagram (optional)", accept: "image/*" },
              { kind: "text", key: "imageAlt", label: "Image description for screen readers" },
            ],
          },
          {
            kind: "list",
            key: "screenshots",
            label: "Screenshots",
            itemLabel: "screenshot",
            titleKey: "caption",
            hint: "Shown one at a time on the project page, in this order, with the caption underneath.",
            newItem: () => ({ src: "", alt: "", caption: "" }),
            fields: photoFields,
          },
        ],
      },
    ],
  },
  achievements: {
    label: "Achievements",
    description: "Awards and results, each with an optional photo and link.",
    single: false,
    hasHeading: true,
    defaults: { navLabel: "Achievements", kicker: "Achievements", title: "Achievements" },
    newData: () => ({ items: [] }),
    fields: [
      {
        kind: "list",
        key: "items",
        label: "Achievements",
        itemLabel: "achievement",
        titleKey: "title",
        newItem: () => ({ title: "", body: "", kind: "trophy", photos: [], linkKey: "" }),
        fields: [
          { kind: "toggle", key: "hidden", label: "Hide this from the website", hint: "Keeps it here as a draft. Visitors won't see it until you untick this and save." },
          { kind: "text", key: "title", label: "Title" },
          { kind: "textarea", key: "body", label: "Description", rows: 3 },
          {
            kind: "select",
            key: "kind",
            label: "Icon",
            options: [
              { value: "trophy", label: "Trophy" },
              { value: "rating", label: "Rising chart" },
            ],
          },
          {
            kind: "select",
            key: "linkKey",
            label: "Link to one of your profiles",
            hint: "Adds a View profile link.",
            options: [
              { value: "", label: "No link" },
              { value: "github", label: "GitHub" },
              { value: "linkedin", label: "LinkedIn" },
              { value: "codechef", label: "CodeChef" },
            ],
          },
          {
            kind: "list",
            key: "photos",
            label: "Photos",
            itemLabel: "photo",
            titleKey: "caption",
            newItem: () => ({ src: "", alt: "", caption: "" }),
            fields: photoFields,
          },
        ],
      },
    ],
  },
  certifications: {
    label: "Certifications",
    description: "Certificates, each with an optional image and verify link.",
    single: false,
    hasHeading: true,
    defaults: { navLabel: "", kicker: "Certifications", title: "Certifications" },
    newData: () => ({ items: [] }),
    fields: [
      {
        kind: "list",
        key: "items",
        label: "Certificates",
        itemLabel: "certificate",
        titleKey: "name",
        newItem: () => ({ name: "", issuer: "", date: "", proof: [], verifyUrl: "" }),
        fields: [
          { kind: "toggle", key: "hidden", label: "Hide this from the website", hint: "Keeps it here as a draft. Visitors won't see it until you untick this and save." },
          { kind: "text", key: "name", label: "Certificate name" },
          { kind: "text", key: "issuer", label: "Issued by" },
          { kind: "text", key: "date", label: "Date", hint: "For example Nov 2026." },
          {
            kind: "list",
            key: "proof",
            label: "Certificate images",
            itemLabel: "image",
            titleKey: "caption",
            hint: "With no images, the View certificate button is hidden.",
            newItem: () => ({ src: "", caption: "" }),
            fields: photoFields,
          },
          { kind: "url", key: "verifyUrl", label: "Verify link", hint: "Leave empty to hide the Verify button." },
        ],
      },
    ],
  },
  education: {
    label: "Education",
    description: "Schools and degrees, shown as a timeline.",
    single: false,
    hasHeading: true,
    defaults: { navLabel: "Education", kicker: "Education", title: "Education" },
    newData: () => ({ items: [] }),
    fields: [
      {
        kind: "list",
        key: "items",
        label: "Schools",
        itemLabel: "school",
        titleKey: "school",
        newItem: () => ({ school: "", program: "", period: "", location: "", score: "", current: false }),
        fields: [
          { kind: "toggle", key: "hidden", label: "Hide this from the website", hint: "Keeps it here as a draft. Visitors won't see it until you untick this and save." },
          { kind: "text", key: "school", label: "School or college" },
          { kind: "text", key: "program", label: "Course or degree" },
          { kind: "text", key: "period", label: "Years", hint: "For example 2024 – 2028." },
          { kind: "text", key: "location", label: "City" },
          { kind: "text", key: "score", label: "Score", hint: "For example CGPA 8.96. Leave empty to hide." },
          { kind: "toggle", key: "current", label: "I study here now", hint: "Highlights the dot on the timeline." },
        ],
      },
    ],
  },
  contact: {
    label: "Contact",
    description: "Your email, profile links, resume download and the contact form.",
    single: true,
    hasHeading: true,
    defaults: { navLabel: "Contact", kicker: "Contact", title: "Get in touch" },
    newData: () => ({ showForm: true, linkedinDisplayName: "", resumeRowText: "Download PDF" }),
    fields: [
      { kind: "toggle", key: "showForm", label: "Show the contact form" },
      { kind: "text", key: "linkedinDisplayName", label: "Name shown on the LinkedIn row" },
      { kind: "text", key: "resumeRowText", label: "Resume row text" },
    ],
  },
  custom: {
    label: "Custom section",
    description: "Anything else: a heading, an intro and cards with text, an image and a link.",
    single: false,
    hasHeading: true,
    defaults: { navLabel: "", kicker: "", title: "New section" },
    newData: () => ({ items: [] }),
    fields: [
      {
        kind: "list",
        key: "items",
        label: "Cards",
        itemLabel: "card",
        titleKey: "title",
        newItem: () => ({ title: "", subtitle: "", body: "", image: "", linkUrl: "", linkLabel: "" }),
        fields: [
          { kind: "toggle", key: "hidden", label: "Hide this from the website", hint: "Keeps it here as a draft. Visitors won't see it until you untick this and save." },
          { kind: "text", key: "title", label: "Title" },
          { kind: "text", key: "subtitle", label: "Subtitle" },
          { kind: "textarea", key: "body", label: "Text", rows: 4 },
          { kind: "image", key: "image", label: "Image", accept: "image/*" },
          { kind: "url", key: "linkUrl", label: "Link address" },
          { kind: "text", key: "linkLabel", label: "Link text" },
        ],
      },
    ],
  },
};

export const headingFields: Field[] = [
  {
    kind: "text",
    key: "navLabel",
    label: "Menu label",
    hint: "The word in the top menu that jumps here. Leave empty to keep this section out of the menu.",
  },
  { kind: "text", key: "kicker", label: "Small label above the heading", hint: "Leave empty to hide it." },
  { kind: "text", key: "title", label: "Heading" },
  { kind: "textarea", key: "lede", label: "Intro sentence", rows: 2, hint: "Optional. Shown under the heading." },
];

/** A readable name for a section in lists and buttons. */
export function sectionName(s: Section) {
  const info = sectionTypes[s.type];
  if (s.type === "hero") return info.label;
  if (s.type === "custom") return s.title?.trim() || s.navLabel?.trim() || s.kicker?.trim() || info.label;
  return s.navLabel?.trim() || s.kicker?.trim() || info.label;
}

export function makeSection(type: SectionType, existingIds: string[]): Section {
  const info = sectionTypes[type];
  const base = type === "hero" ? "top" : type === "custom" ? "section" : type;
  let id = base;
  for (let n = 2; existingIds.includes(id); n++) id = `${base}-${n}`;
  return {
    id,
    type,
    enabled: true,
    navLabel: info.defaults.navLabel,
    kicker: info.defaults.kicker,
    title: info.defaults.title,
    lede: "",
    data: info.newData(),
  } as Section;
}

/* ---------- checks before saving ---------- */

export const isValidUrl = (v: string) => /^(https?:\/\/[^\s]+|\/[^\s]*|mailto:[^\s]+)$/i.test(v.trim());
export const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

/** Lists fields whose value can't work on the site, such as a link without https://. */
export function findProblems(fields: Field[], value: Record<string, unknown> | undefined, where: string[] = []): string[] {
  const out: string[] = [];
  for (const f of fields) {
    const v = value?.[f.key];
    const place = [...where, f.label].join(" › ");
    if ((f.kind === "url" || f.kind === "image" || f.kind === "file") && typeof v === "string" && v.trim() && !isValidUrl(v)) {
      out.push(`${place}: "${v}" isn't a full web address. It should start with https://`);
    }
    if (f.kind === "email" && typeof v === "string" && v.trim() && !isValidEmail(v)) out.push(`${place}: "${v}" isn't a valid email address.`);
    if (f.kind === "group") out.push(...findProblems(f.fields, v as Record<string, unknown>, [...where, f.label]));
    if (f.kind === "list" && Array.isArray(v)) {
      v.forEach((item, i) => {
        const name = String((item as Record<string, unknown>)?.[f.titleKey] ?? "").trim() || `${f.itemLabel} ${i + 1}`;
        out.push(...findProblems(f.fields, item as Record<string, unknown>, [...where, f.label, name]));
      });
    }
  }
  return out;
}
