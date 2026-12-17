"use client";

import { ChevronLeft, ChevronRight, Images, Maximize2, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export type Photo = { src: string; alt: string; caption: string; srcSet?: string };

/** Full-screen viewer with Esc to close and arrow keys to move between photos. */
function Lightbox({
  photos,
  index,
  title,
  onClose,
  onIndex,
}: {
  photos: Photo[];
  index: number;
  title: string;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const step = useCallback((d: number) => onIndex((index + d + photos.length) % photos.length), [index, onIndex, photos.length]);

  useEffect(() => {
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, step]);

  const photo = photos[index];
  // Rendered on <body>: inside a card, the card's hover lift would become the viewer's frame and make it jump.
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[70] flex flex-col bg-ink-950/95 backdrop-blur-sm animate-fade-up"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="container-page flex h-16 shrink-0 items-center justify-between">
        <p className="text-sm text-fog">
          {title} · {index + 1} / {photos.length}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="grid size-11 place-items-center rounded-full text-white hover:bg-white/10"
        >
          <X className="size-5" />
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-16"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo.src} srcSet={photo.srcSet} sizes="100vw" alt={photo.alt} className="max-h-full max-w-full rounded-xl object-contain shadow-2xl" />
        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous"
              className="absolute left-2 grid size-11 place-items-center rounded-full border border-line bg-ink-900/80 text-white hover:border-sky sm:left-4"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next"
              className="absolute right-2 grid size-11 place-items-center rounded-full border border-line bg-ink-900/80 text-white hover:border-sky sm:right-4"
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        )}
      </div>

      <p className="container-page shrink-0 py-5 text-center text-[15px] text-mist">{photo.caption}</p>
    </div>,
    document.body,
  );
}

/** A button that opens a lightbox, so proof photos don't lengthen the page. */
export function PhotoGallery({
  photos,
  title,
  label,
  compact = false,
  size,
}: {
  photos: Photo[];
  title: string;
  /** Button text. Defaults to "View photos (n)". */
  label?: string;
  compact?: boolean;
  /** Match the height of the neighbouring link buttons (sm or md). */
  size?: "sm" | "md";
}) {
  const [index, setIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => {
    setIndex(null);
    triggerRef.current?.focus();
  }, []);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIndex(0)}
        className={`inline-flex items-center gap-2 rounded-full border border-sky/30 font-medium text-white transition-colors hover:border-sky hover:bg-sky/10 ${
          size === "md" ? "h-12 px-6 text-[15px]" : size === "sm" ? "h-10 px-4 text-sm" : compact ? "h-9 px-3.5 text-[13px]" : "mt-4 h-10 px-4 text-sm"
        }`}
      >
        <Images className="size-4 text-sky" aria-hidden="true" />
        {label ?? `View photos (${photos.length})`}
      </button>
      {index !== null && <Lightbox photos={photos} index={index} title={title} onClose={close} onIndex={setIndex} />}
    </>
  );
}

/** Clickable screenshot grid: the first image large, the rest as a strip. */
export function ScreenshotGallery({ photos, title }: { photos: Photo[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2">
        {photos.map((p, i) => (
          <li key={p.src} className={i === 0 ? "sm:col-span-2" : ""}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group block w-full overflow-hidden rounded-2xl border border-line bg-ink-950 text-left transition-colors hover:border-sky/50"
              aria-label={`Open screenshot: ${p.caption}`}
            >
              <span className="relative block overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.src}
                  srcSet={p.srcSet}
                  sizes="(min-width: 1024px) 480px, 100vw"
                  alt={p.alt}
                  loading="lazy"
                  className={`w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.02] ${
                    i === 0 ? "aspect-[16/9]" : "aspect-[16/10]"
                  }`}
                />
                <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-ink-950/80 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                  <Maximize2 className="size-4" aria-hidden="true" />
                </span>
              </span>
              <span className="block px-4 py-3 text-sm text-fog">{p.caption}</span>
            </button>
          </li>
        ))}
      </ul>
      {index !== null && <Lightbox photos={photos} index={index} title={title} onClose={close} onIndex={setIndex} />}
    </>
  );
}
