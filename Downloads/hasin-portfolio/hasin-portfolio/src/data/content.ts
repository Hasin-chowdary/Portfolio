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
import skillsData from "@/content/skills.json";
import achievementsData from "@/content/achievements.json";
import educationData from "@/content/education.json";
import certificationsData from "@/content/certifications.json";

/*
 * Site content lives in the JSON files in src/content, which you can edit from
 * the private /admin page. This file only shapes that data for the components.
 */

const icons: Record<string, LucideIcon> = {
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Globe,
  Layers,
  MessageSquareText,
  Wrench,
};

export type SkillGroup = {
  title: string;
  icon: LucideIcon;
  items: string[];
  /** Optional labelled sub-lists, e.g. a cloud provider and its services. */
  subgroups?: { label: string; items: string[] }[];
  wide?: boolean;
};

type RawSkillGroup = Omit<SkillGroup, "icon"> & { icon: string };

export const skills: SkillGroup[] = (skillsData.groups as RawSkillGroup[]).map((g) => ({
  ...g,
  icon: icons[g.icon] ?? Code2,
  subgroups: g.subgroups?.length ? g.subgroups : undefined,
}));

type Photo = { src: string; alt: string; caption: string };

export type Achievement = {
  title: string;
  body: string;
  kind: "trophy" | "rating";
  /** Proof photos open in a popup so they don't lengthen the page. */
  photos?: Photo[];
  /** Links the achievement to one of your profile links. */
  linkKey?: "github" | "linkedin" | "codechef";
};

type RawAchievement = Omit<Achievement, "linkKey" | "kind"> & { kind: string; linkKey?: string };

export const achievements: Achievement[] = (achievementsData.items as RawAchievement[]).map((a) => ({
  title: a.title,
  body: a.body,
  kind: a.kind === "rating" ? "rating" : "trophy",
  photos: a.photos?.length ? a.photos : undefined,
  linkKey:
    a.linkKey === "github" || a.linkKey === "linkedin" || a.linkKey === "codechef" ? a.linkKey : undefined,
}));

export type Education = {
  school: string;
  program: string;
  period: string;
  location: string;
  score: string;
  current?: boolean;
};

export const education: Education[] = educationData.items;

export type Certification = {
  name: string;
  issuer: string;
  date: string;
  /** Certificate images, opened in a popup. */
  proof: Photo[];
  /** Public verification link, only where the certificate itself gives one. */
  verifyUrl?: string;
};

type RawCertification = {
  name: string;
  issuer: string;
  date: string;
  proof?: { src: string; caption: string }[];
  verifyUrl?: string;
};

export const certifications: Certification[] = (certificationsData.items as RawCertification[]).map((c) => ({
  name: c.name,
  issuer: c.issuer,
  date: c.date,
  proof: (c.proof ?? []).map((p) => ({ src: p.src, caption: p.caption, alt: `Certificate: ${p.caption}` })),
  verifyUrl: c.verifyUrl || undefined,
}));

export const navItems = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#achievements", label: "Achievements" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];
