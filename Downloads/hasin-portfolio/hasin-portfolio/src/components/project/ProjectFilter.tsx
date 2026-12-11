"use client";

import { useState } from "react";

/**
 * Category buttons above the project cards. The cards are rendered on the
 * server; this only shows or hides them, so it adds very little JavaScript.
 */
export function ProjectFilter({ sectionId, categories }: { sectionId: string; categories: string[] }) {
  const [active, setActive] = useState("All");
  const [count, setCount] = useState<number | null>(null);

  function choose(cat: string) {
    setActive(cat);
    const items = document.querySelectorAll<HTMLElement>(`#${CSS.escape(sectionId)} [data-category]`);
    let shown = 0;
    items.forEach((el) => {
      const show = cat === "All" || el.dataset.category === cat;
      el.hidden = !show;
      if (show) shown++;
    });
    setCount(shown);
  }

  return (
    <div className="mb-8">
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {["All", ...categories].map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={active === c}
            onClick={() => choose(c)}
            className={`h-10 rounded-full border px-4 text-sm font-medium transition-colors ${
              active === c ? "border-sky bg-sky/15 text-white" : "border-line text-fog hover:border-sky/40 hover:text-white"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {count === null ? "" : `Showing ${count} ${count === 1 ? "project" : "projects"}`}
      </p>
    </div>
  );
}
