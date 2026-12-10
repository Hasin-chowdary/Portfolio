import { profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "./ui/BrandIcons";
import { Mail } from "lucide-react";

export function Footer() {
  const { email, links } = profile;
  const icons = [
    { href: links.github, label: "GitHub", icon: <GitHubIcon /> },
    { href: links.linkedin, label: "LinkedIn", icon: <LinkedInIcon /> },
    { href: email ? `mailto:${email}` : null, label: "Email", icon: <Mail className="size-4" /> },
  ].filter((i) => i.href);

  return (
    <footer className="border-t border-line py-10">
      <div className="container-page flex flex-col items-center justify-between gap-5 text-sm text-fog sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <ul className="flex items-center gap-1">
          {icons.map((i) => (
            <li key={i.label}>
              <a
                href={i.href!}
                aria-label={i.label}
                className="grid size-11 place-items-center rounded-full transition-colors hover:bg-white/5 hover:text-white"
                {...(i.href!.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {i.icon}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
