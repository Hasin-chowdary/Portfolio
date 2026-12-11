import { settings } from "@/data/site";
import { Analytics } from "./Analytics";
import { BackToTop } from "./BackToTop";

/** Extras every public page gets: a skip link, back-to-top and (optional) analytics. */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-sky focus:px-4 focus:py-3 focus:font-medium focus:text-ink-950"
    >
      Skip to content
    </a>
  );
}

export function PageExtras() {
  return (
    <>
      <BackToTop />
      <Analytics id={settings.ga4Id ?? ""} />
    </>
  );
}
