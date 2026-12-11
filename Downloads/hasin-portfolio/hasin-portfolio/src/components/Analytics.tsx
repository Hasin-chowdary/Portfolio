"use client";

import Script from "next/script";
import { useEffect } from "react";

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    gtag?: Gtag;
    dataLayer?: unknown[];
  }
}

/** Sends a custom event to Google Analytics, if it is switched on. */
export function track(name: string, params: Record<string, string | number> = {}) {
  window.gtag?.("event", name, params);
}

/**
 * Google Analytics 4, loaded only when a measurement ID is set in the editor's
 * Site settings. Advertising features and Google signals are switched off.
 * Page views, outbound clicks and PDF downloads (the resume) come from GA4's
 * built-in enhanced measurement; this adds which sections people reach.
 */
export function Analytics({ id }: { id: string }) {
  useEffect(() => {
    if (!id) return;
    const seen = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const sid = (e.target as HTMLElement).id;
          if (e.isIntersecting && sid && !seen.has(sid)) {
            seen.add(sid);
            track("section_view", { section_id: sid });
          }
        }
      },
      { threshold: 0.35 },
    );
    document.querySelectorAll("main section[id], main [id] > div[id]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [id]);

  if (!id) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${id}',{allow_google_signals:false,allow_ad_personalization_signals:false});`}
      </Script>
    </>
  );
}
