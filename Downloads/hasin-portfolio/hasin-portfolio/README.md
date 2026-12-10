# Hasin Chowdary · AI/ML Portfolio

A dark, minimal portfolio built with **Next.js (App Router)**, **Tailwind CSS v4** and **Lucide icons**. It exports as a fully static site, so it can be hosted for free almost anywhere.

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build (writes the static site to `out/`):

```bash
npm run build
npm run preview    # serves out/ locally
```

## Make it yours: where to edit

All content lives in `src/data/`, so you rarely need to touch components.

| What | File |
| --- | --- |
| Name, headline, email, GitHub / LinkedIn / CodeChef links, hero status pill | `src/data/profile.ts` |
| About text and focus areas | `src/data/profile.ts` (`about`) |
| Projects (text, metrics, tech, GitHub / demo links) | `src/data/projects.ts` |
| Skills, achievements, education, certifications, nav | `src/data/content.ts` |
| Resume PDF | `public/resume.pdf` (replace the file, keep the name) |
| Colours and fonts | `src/app/globals.css` (`@theme`) and `src/app/layout.tsx` |

**Placeholder links.** Any link set to `null` shows as a dashed "soon" button instead of a dead link. To activate one, paste the real URL, for example in `profile.ts`:

```ts
github: "https://github.com/your-username",
```

and per project in `projects.ts`:

```ts
links: { github: "https://github.com/you/repo", demo: null },
```

Nothing in this site is invented: every number comes from the resume.

### Adding real project screenshots

Thumbnails are currently drawn illustrations (labelled "Illustration"). To use screenshots:

1. Put images in `public/projects/`, e.g. `public/projects/traffic.png`.
2. In `src/components/thumbnails/ProjectThumbnail.tsx`, render an `<img src="/projects/traffic.png" alt="..." className="h-full w-full object-cover" />` for that project (or add an `image` field to the project data and use it when present), and remove the "Illustration" label.

## Contact form

The form is connected to Formspree (`formEndpoint` in `src/data/profile.ts`). Submissions are emailed to the address on that Formspree account, and the form shows "Thanks, your message was sent." on success or a clear error if sending fails. The first submission may need a one-time confirmation from Formspree by email.

To switch forms, change `formEndpoint`, or set `NEXT_PUBLIC_FORM_ENDPOINT` in `.env.local` / your host's environment variables (it overrides the file). Set `formEndpoint` to `null` to disconnect; the form then says plainly that nothing was sent and offers "Open in email app" and "Copy message" instead.

## Deploy

### Vercel (recommended)

1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new), import the repository. Vercel detects Next.js automatically, so keep the defaults.
3. (Optional) add `NEXT_PUBLIC_FORM_ENDPOINT` under Environment Variables.
4. Click Deploy. You get a `*.vercel.app` URL; add a custom domain under Settings → Domains.

Or from the terminal: `npx vercel` and follow the prompts.

### Netlify

Build command `npm run build`, publish directory `out`.

### GitHub Pages

Run `npm run build` and publish the `out/` folder (for a project page at `username.github.io/repo`, set `basePath: "/repo"` in `next.config.ts` first).

## Structure

```
src/
  app/                    pages (home, /projects/[slug], 404), global styles
  components/
    sections/             Hero, About, Skills, Projects, Achievements, Education & Certifications, Contact
    project/              ProjectCard, ProjectDetail
    thumbnails/           Illustrated project visuals (RoadGraph, ROC chart, schedule grid)
    ui/                   LinkButton, SectionHeading, Reveal, Tag, brand icons
    Navbar, Footer, ContactForm
  data/                   all editable content
public/resume.pdf
```

Accessibility and motion: keyboard focus styles, semantic landmarks, and every animation switches off under `prefers-reduced-motion`.
