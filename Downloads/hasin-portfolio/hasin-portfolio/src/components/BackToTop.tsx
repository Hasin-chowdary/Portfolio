"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

/** A small button that appears after scrolling down and jumps back to the top. */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <button
      type="button"
      onClick={() => {
        window.scrollTo({ top: 0 });
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
      className="fixed right-4 bottom-4 z-40 grid size-12 place-items-center rounded-full border border-sky/40 bg-ink-850/90 text-sky shadow-lg backdrop-blur transition-colors hover:border-sky hover:text-white sm:right-6 sm:bottom-6"
      aria-label="Back to top"
      title="Back to top"
    >
      <ArrowUp className="size-5" aria-hidden="true" />
    </button>
  );
}
