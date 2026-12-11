import Link from "next/link";
import { ArrowDown, ArrowRight, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { LinkButton } from "../ui/LinkButton";
import { GitHubIcon, LinkedInIcon } from "../ui/BrandIcons";
import type { HeroData } from "@/lib/siteTypes";

export function Hero({ id, data, projectsAnchor }: { id: string; data: HeroData; projectsAnchor: string | null }) {
  const featured = data.showFeaturedProject !== false ? (projects.find((p) => p.featured) ?? projects[0]) : undefined;
  const subtitle = data.subtitle ?? [];

  return (
    <section id={id} className="relative isolate overflow-hidden bg-ink-900 pt-28 pb-12 sm:pt-36 sm:pb-16">
      {/* Subtle animated background: survey grid + neural network with flowing signals */}
      <div className="survey-grid absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_75%)]" aria-hidden="true" />
      <div
        className="absolute -z-10 top-16 right-[-30%] w-[150%] opacity-45 sm:right-[-18%] sm:w-[95%] lg:top-6 lg:right-[-8%] lg:w-[min(64vw,820px)] lg:opacity-100"
        aria-hidden="true"
      >
        {/* Static file: keeps ~30 KB of SVG out of the page and off the main thread. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/art/neural-field.svg" alt="" width={720} height={600} decoding="async" className="h-auto w-full" />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--color-ink-900)_10%,rgb(7_26_45/0.75)_45%,transparent_80%)] max-lg:bg-[linear-gradient(180deg,rgb(7_26_45/0.3),var(--color-ink-900)_85%)]" aria-hidden="true" />

      <div className="container-page">
        <div className="max-w-[640px] animate-fade-up">
          {data.availability?.trim() && (
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-ink-850/70 px-3.5 py-1.5 text-[13.5px] text-mist backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-sky/70" />
              <span className="relative inline-flex size-2 rounded-full bg-sky" />
            </span>
            {data.availability}
          </p>
          )}

          <h1 className="text-[clamp(3.1rem,9vw,6.4rem)] font-light leading-[0.95] tracking-[-0.035em]">
            {profile.name}
          </h1>

          <p className="mt-6 text-[clamp(1.35rem,2.6vw,1.9rem)] font-normal leading-snug text-white/90">
            {data.headline}
          </p>

          <ul className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15.5px] text-fog" aria-label="Focus areas">
            {subtitle.map((s, i) => (
              <li key={s} className="flex items-center gap-3">
                {i > 0 && <span className="size-1 rounded-full bg-sky/60" aria-hidden="true" />}
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            {projectsAnchor && data.primaryButtonLabel?.trim() && (
              <LinkButton href={projectsAnchor} variant="primary" trailingIcon={<ArrowDown className="size-4" />}>
                {data.primaryButtonLabel}
              </LinkButton>
            )}
            {data.showGithubButton !== false && (
              <LinkButton href={profile.links.github} external icon={<GitHubIcon />} placeholderLabel="GitHub link coming soon">
                GitHub
              </LinkButton>
            )}
            {data.showLinkedinButton !== false && (
              <LinkButton href={profile.links.linkedin} external icon={<LinkedInIcon />} placeholderLabel="LinkedIn link coming soon">
                LinkedIn
              </LinkButton>
            )}
          </div>

          {data.showLocation !== false && profile.location && (
            <p className="mt-8 flex items-center gap-2 text-sm text-fog">
              <MapPin className="size-4 text-sky" aria-hidden="true" /> {profile.location}
            </p>
          )}
        </div>

        {/* Featured project strip: the first thing a recruiter can click into */}
        {featured && (
        <Link
          href={`/projects/${featured.slug}`}
          className="group mt-14 grid max-w-[880px] gap-5 rounded-2xl border border-line bg-ink-900/70 p-5 backdrop-blur-md transition-colors hover:border-sky/40 sm:mt-20 sm:grid-cols-[1fr_auto] sm:items-center sm:p-6"
        >
          <div>
            <p className="text-[13px] font-medium text-signal">{data.featuredLabel}</p>
            <p className="mt-1 text-lg font-medium text-white">{featured.title}</p>
            <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
              {featured.metrics.map((m) => (
                <div key={m.label} className="flex flex-col-reverse">
                  <dt className="text-[13px] leading-tight text-fog">{m.label}</dt>
                  <dd className="text-xl font-light whitespace-nowrap text-white">{m.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <span className="inline-flex items-center gap-2 text-sm font-medium text-sky">
            {data.featuredLinkLabel}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </Link>
        )}
      </div>
    </section>
  );
}
