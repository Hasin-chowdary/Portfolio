import type { LucideIcon } from "lucide-react";
import {
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Globe,
  Layers,
  MessageSquareText,
  Wrench,
} from "lucide-react";

export type SkillGroup = {
  title: string;
  icon: LucideIcon;
  items: string[];
  /** Optional labelled sub-lists, e.g. a cloud provider and its services. */
  subgroups?: { label: string; items: string[] }[];
  wide?: boolean;
};

export const skills: SkillGroup[] = [
  {
    title: "Machine Learning",
    icon: BrainCircuit,
    wide: true,
    items: [
      "Supervised Learning",
      "Unsupervised Learning",
      "Predictive Modeling",
      "Feature Engineering",
      "Data Preprocessing",
      "Model Training",
      "Model Evaluation",
      "Hyperparameter Optimization",
      "Cross-Validation",
      "Model Optimization",
      "Statistical Modeling",
      "Exploratory Data Analysis (EDA)",
    ],
  },
  {
    title: "Deep Learning",
    icon: Layers,
    wide: true,
    items: [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "Artificial Neural Networks (ANN)",
      "Convolutional Neural Networks (CNN)",
      "Recurrent Neural Networks (RNN)",
      "Long Short-Term Memory (LSTM)",
      "Gated Recurrent Units (GRU)",
      "Generative Adversarial Networks (GAN)",
      "Graph Neural Networks (GNN)",
      "Deep Belief Networks (DBN)",
      "Autoencoders",
      "Transfer Learning",
      "Encoder-Decoder Models",
      "Attention Mechanisms",
    ],
  },
  {
    title: "AI & NLP",
    icon: MessageSquareText,
    items: ["NLP", "Transformers", "LLM Fundamentals", "RAG", "LangChain"],
  },
  { title: "Programming", icon: Code2, items: ["Python", "C++", "C", "Java", "SQL"] },
  {
    title: "Data Libraries",
    icon: Database,
    wide: true,
    items: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Scikit-learn", "TensorFlow", "Keras", "PyTorch"],
  },
  {
    title: "Cloud",
    icon: Cloud,
    wide: true,
    items: ["Amazon Web Services (AWS)", "Google Cloud Platform (GCP, BigQuery)"],
  },
  { title: "Tools", icon: Wrench, items: ["Git", "GitHub", "VS Code", "Jupyter Notebook"] },
  { title: "Web", icon: Globe, items: ["HTML", "CSS", "JavaScript"] },
];

export const achievements = [
  {
    title: "3rd prize, Eco Champions Hackathon",
    body: "Won third prize at the Eco Champions Hackathon (theme: single-use plastic), conducted by the Telangana Pollution Control Board (TGPCB) with the Center for Environment, UCEST, JNTUH, in June 2026.",
    kind: "trophy" as const,
    // Proof photos open in a popup so they don't lengthen the page. Files live in /public/achievements.
    photos: [
      {
        src: "/achievements/eco-hackathon-award.jpg",
        alt: "Team members holding Eco Champions Hackathon certificates on stage with the organisers",
        caption: "Prize presentation at the Eco Champions Hackathon, TGPCB × JNTUH",
      },
      {
        src: "/achievements/eco-hackathon-presentation.jpg",
        alt: "Team presenting a 'Challenges and key learnings' slide at the Eco Champions Hackathon",
        caption: "Presenting our solution at the hackathon",
      },
    ],
  },
  {
    title: "CodeChef 2-star",
    body: "Peak contest rating of 1550 in competitive programming.",
    kind: "rating" as const,
    linkKey: "codechef" as const,
  },
];

export const education = [
  {
    school: "B V Raju Institute of Technology",
    program: "B.Tech, Data Science",
    period: "2024 – 2028",
    location: "Hyderabad",
    score: "CGPA 8.96",
    current: true,
  },
  {
    school: "Sri Chaitanya Junior Kalasala",
    program: "TSBIE, MPC",
    period: "2022 – 2024",
    location: "Hyderabad",
    score: "97.7%",
  },
  {
    school: "Sentia The Global School",
    program: "CBSE",
    period: "2021 – 2022",
    location: "Hyderabad",
    score: "82.2%",
  },
];

export type Certification = {
  name: string;
  issuer: string;
  date: string;
  /** Certificate images, opened in a popup (files in /public/certificates). */
  proof: { src: string; alt: string; caption: string }[];
  /** Public verification link, only where the certificate itself gives one. */
  verifyUrl?: string;
};

const cert = (src: string, caption: string) => ({
  src,
  alt: `Certificate: ${caption}`,
  caption,
});

export const certifications: Certification[] = [
  {
    // AWS Skill Builder course-completion certificate (exam-prep domain review), not the AWS exam certification.
    name: "Domain 1 Review: AWS Certified Machine Learning Engineer – Associate (MLA-C02)",
    issuer: "AWS Training & Certification",
    date: "Nov 2026",
    proof: [cert("/certificates/aws-ml-engineer-domain-1.jpg", "AWS Training & Certification completion certificate, November 27, 2026")],
  },
  {
    name: "Domain 3 Review: AWS Certified AI Practitioner (AIF-C01)",
    issuer: "AWS Training & Certification",
    date: "Dec 2026",
    proof: [cert("/certificates/aws-ai-practitioner-domain-3.jpg", "AWS Training & Certification completion certificate, December 7, 2026")],
  },
  {
    name: "Oracle Agentic AI Certified Foundations Associate",
    issuer: "Oracle University",
    date: "Dec 2026 · valid until Dec 2028",
    proof: [cert("/certificates/oracle-agentic-ai-foundations.jpg", "Oracle Certified Foundations Associate, December 7, 2026")],
  },
  {
    name: "Complete Data Science, Machine Learning, DL, NLP Bootcamp",
    issuer: "Krish Naik · Udemy · 101.5 hours",
    date: "Aug 2026",
    proof: [cert("/certificates/krish-naik-bootcamp.jpg", "Udemy certificate of completion, August 11, 2026")],
    verifyUrl: "https://ude.my/UC-b3bf039e-ba58-462e-b12d-dee3fa2e4436",
  },
  {
    name: "Intro to Machine Learning",
    issuer: "Kaggle",
    date: "Nov 2026",
    proof: [cert("/certificates/kaggle-intro-ml.jpg", "Kaggle certificate of completion, November 26, 2026")],
  },
  {
    name: "Machine Learning and Deep Learning",
    issuer: "Infosys Springboard",
    date: "Dec 2025 – Jan 2026",
    proof: [
      cert("/certificates/infosys-machine-learning.jpg", "Introduction to Machine Learning, completed December 28, 2025"),
      cert("/certificates/infosys-deep-learning.jpg", "Introduction to Deep Learning, completed January 22, 2026"),
    ],
  },
];

export const navItems = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#achievements", label: "Achievements" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];
