import { ArrowUpRight, Download, Mail } from "lucide-react";
import type { ReactNode } from "react";
import { profile } from "@/data/profile";
import { ContactForm } from "../ContactForm";
import { GitHubIcon, LinkedInIcon } from "../ui/BrandIcons";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import type { ContactData } from "@/lib/siteTypes";
import type { SectionShell } from "./types";

function Row({ icon, label, value, href, download }: { icon: ReactNode; label: string; value: string; href: string | null; download?: boolean }) {
  const inner = (
    <>
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sky/10 text-sky">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] text-fog">{label}</span>
        <span className={`block truncate ${href ? "text-white" : "text-fog"}`}>{value}</span>
      </span>
      {href && <ArrowUpRight className="size-4 text-fog transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky" aria-hidden="true" />}
    </>
  );
  const cls = "group flex items-center gap-4 rounded-2xl border border-line bg-ink-850/60 p-4 transition-colors";
  if (!href) return <div className={`${cls} border-dashed`} aria-disabled="true">{inner}</div>;
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={`${cls} hover:border-sky/40 hover:bg-ink-850`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download: "" } : {})}
    >
      {inner}
    </a>
  );
}

export function Contact({ shell, data }: { shell: SectionShell; data: ContactData }) {
  const { email, links } = profile;
  const showForm = data.showForm !== false;
  return (
    <section id={shell.id} className={`band border-t border-line ${shell.tinted ? "bg-ink-950/40" : ""}`}>
      <div className={`container-page grid grid-cols-1 gap-12 [&>*]:min-w-0 ${showForm ? "lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16" : ""}`}>
        <Reveal>
          <SectionHeading kicker={shell.kicker} title={shell.title} lede={shell.lede} />
          <div className="space-y-3">
            <Row icon={<Mail className="size-5" />} label="Email" value={email ?? "Email coming soon"} href={email ? `mailto:${email}` : null} />
            <Row icon={<LinkedInIcon className="size-5" />} label="LinkedIn" value={links.linkedin ? data.linkedinDisplayName || profile.name : "Profile coming soon"} href={links.linkedin} />
            <Row icon={<GitHubIcon className="size-5" />} label="GitHub" value={links.github ? links.github.replace(/^https?:\/\//, "") : "Profile coming soon"} href={links.github} />
            {links.resume && <Row icon={<Download className="size-5" />} label="Resume" value={data.resumeRowText || "Download PDF"} href={links.resume} download />}
          </div>
        </Reveal>
        {showForm && (
          <Reveal delay={120}>
            <ContactForm />
          </Reveal>
        )}
      </div>
    </section>
  );
}
