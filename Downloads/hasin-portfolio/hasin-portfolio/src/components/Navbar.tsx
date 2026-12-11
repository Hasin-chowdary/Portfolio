"use client";

import Link from "next/link";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

type NavProps = {
  /** "" on the home page and "/" on project pages so anchors route home. */
  base?: "" | "/";
  items: { href: string; label: string }[];
  name: string;
  initials: string;
  resume: string | null;
  resumeLabel: string;
};

export function Navbar({ base = "", items: navItems, name, initials, resume, resumeLabel }: NavProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "border-b border-line bg-ink-900/85 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between" aria-label="Main">
        <Link href={base || "/"} className="flex items-center gap-2.5 text-white" onClick={() => setOpen(false)}>
          <span className="grid size-8 place-items-center rounded-lg border border-sky/40 bg-ink-850 text-[13px] font-semibold text-sky">
            {initials}
          </span>
          <span className="font-medium tracking-tight">{name}</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={`${base}${item.href}`}
                className="rounded-full px-3.5 py-2 text-[14.5px] text-fog transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {resume && (
          <a
            href={resume}
            download=""
            className="hidden h-10 items-center gap-2 rounded-full border border-sky/30 px-4 text-sm font-medium text-white transition-colors hover:border-sky hover:bg-sky/10 sm:inline-flex"
          >
            <Download className="size-4" aria-hidden="true" />
            {resumeLabel}
          </a>
          )}
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full text-white hover:bg-white/5 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line lg:hidden">
          <ul className="container-page flex flex-col py-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={`${base}${item.href}`}
                  onClick={() => setOpen(false)}
                  className="flex h-12 items-center text-[17px] text-mist hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {resume && (
              <li className="sm:hidden">
                <a href={resume} download="" className="flex h-12 items-center gap-2 text-[17px] text-sky">
                  <Download className="size-4" aria-hidden="true" /> Download resume
                </a>
              </li>
            )}
          </ul>
        </div>
      )}
    </header>
  );
}
