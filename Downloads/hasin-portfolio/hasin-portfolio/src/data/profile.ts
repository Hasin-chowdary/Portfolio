/**
 * Single source of truth for personal details and links.
 *
 * A link set to `null` renders as a clearly marked "coming soon" placeholder
 * instead of a dead link. Paste the real URL here and every button that uses
 * it (hero, project cards, contact, footer) starts working.
 */
export const profile = {
  name: "Hasin Chowdary",
  role: "Data Science undergraduate · aspiring AI/ML Engineer",
  location: "Narsapur, Hyderabad, Telangana",
  headline: "Building Intelligent Systems with AI & Machine Learning",
  subtitle: ["Data Science Student", "ML", "Deep Learning", "NLP", "LLMs & RAG"],
  // Small status pill in the hero. Edit the wording, or set to null to hide it.
  availability: "Open to internships and roles" as string | null,

  // From the resume. Replace or set to null if you prefer not to publish it.
  email: "saihasinchowdarygudapati@gmail.com" as string | null,

  // Formspree endpoint for the contact form. NEXT_PUBLIC_FORM_ENDPOINT overrides it if set.
  formEndpoint: "https://formspree.io/f/xeakeprp" as string | null,

  links: {
    github: "https://github.com/Hasin-chowdary" as string | null,
    // From the resume.
    linkedin: "https://www.linkedin.com/in/hasin-chowdary-ba05b3324/" as string | null,
    codechef: "https://www.codechef.com/users/hasinchowdary" as string | null,
    // Served from /public/resume.pdf
    resume: "/resume.pdf",
  },
} as const;

export const about = {
  paragraphs: [
    "I'm a Data Science undergraduate at B V Raju Institute of Technology with a strong interest in AI and Machine Learning. I enjoy exploring new technologies and building solutions that can solve real-world problems. My interests include Machine Learning, Deep Learning, NLP, Generative AI, and AI Agents.",
    "I like working on end-to-end applications, experimenting with new ideas, and turning what I learn into practical projects. Currently, I'm exploring LLMs, RAG, MLOps, and scalable AI systems. I'm always eager to learn, build new things, and collaborate with others who share the same passion for technology.",
  ],
  focus: [
    "Machine Learning",
    "Deep Learning",
    "NLP",
    "LLMs",
    "RAG",
  ],
};
