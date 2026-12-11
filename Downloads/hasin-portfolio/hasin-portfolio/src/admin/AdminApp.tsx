"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Check,
  ChevronDown,
  CircleAlert,
  ExternalLink,
  History,
  Search,
  Eye,
  EyeOff,
  Loader2,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  Settings,
  Trash2,
  X,
} from "lucide-react";
import type { Section, SectionType, SiteContent, SiteSettings } from "@/lib/siteTypes";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { btn, Fields, type Uploader } from "./fields";
import { findProblems, headingFields, makeSection, sectionName, sectionTypes, settingsFields } from "./schema";
import { EditorError, forgetToken, listHistory, loadToken, readSite, signIn, updateSite, uploadFile, whoAmI, type Version } from "./github";

const LIVE_SITE = "https://hasin-portfolioo.netlify.app";
const SETTINGS = "__settings";
const DRAFT_KEY = "portfolio-editor-draft";

type User = { login: string; avatar: string };
type Status = { kind: "saving" | "saved" | "error"; msg: string };
type Phase = "start" | "signed-out" | "checking" | "no-access" | "ready" | "load-error";

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const errorText = (e: unknown) => (e instanceof EditorError ? e.message : "Something went wrong. Check your internet connection and try again.");

export function AdminApp() {
  const [phase, setPhase] = useState<Phase>("start");
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [problem, setProblem] = useState("");
  const [remote, setRemote] = useState<SiteContent | null>(null);
  const [draft, setDraft] = useState<SiteContent | null>(null);
  const [status, setStatus] = useState<Record<string, Status>>({});
  const [open, setOpen] = useState<Set<string>>(new Set());
  const [announce, setAnnounce] = useState("");
  const addDialog = useRef<HTMLDialogElement>(null);
  const [savedDraft, setSavedDraft] = useState<{ at: string; draft: SiteContent } | null>(null);
  const [history, setHistory] = useState<Version[] | null>(null);
  const [historyBusy, setHistoryBusy] = useState("");
  const [filter, setFilter] = useState("");

  /* ----- sign-in and loading ----- */

  const start = useCallback(async (t: string) => {
    setPhase("checking");
    setProblem("");
    try {
      const me = await whoAmI(t);
      setUser({ login: me.login, avatar: me.avatar });
      if (!me.canEdit) {
        setPhase("no-access");
        return;
      }
      const { content } = await readSite(t);
      setToken(t);
      setRemote(content);
      setDraft(structuredClone(content));
      try {
        const stored = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? "null") as { at: string; draft: SiteContent } | null;
        if (stored?.draft && !same(stored.draft, content)) setSavedDraft(stored);
      } catch {
        /* no saved draft */
      }
      setPhase("ready");
    } catch (e) {
      setProblem(errorText(e));
      if (e instanceof EditorError && e.message.includes("expired")) {
        forgetToken();
        setPhase("signed-out");
      } else setPhase("load-error");
    }
  }, []);

  useEffect(() => {
    const t = loadToken();
    if (t) start(t);
    else setPhase("signed-out");
  }, [start]);

  async function onSignIn() {
    setProblem("");
    try {
      const t = await signIn();
      await start(t);
    } catch (e) {
      setProblem(errorText(e));
    }
  }

  function onSignOut() {
    if (dirtyCount > 0 && !window.confirm("You have unsaved changes. Sign out and lose them?")) return;
    forgetToken();
    setToken(null);
    setUser(null);
    setRemote(null);
    setDraft(null);
    setPhase("signed-out");
  }

  /* ----- change tracking ----- */

  const remoteById = useMemo(() => new Map((remote?.sections ?? []).map((s) => [s.id, s])), [remote]);

  const isDirty = useCallback(
    (key: string) => {
      if (!draft || !remote) return false;
      if (key === SETTINGS) return !same(draft.settings, remote.settings);
      const d = draft.sections.find((s) => s.id === key);
      const r = remoteById.get(key);
      return !!d && (!r || !same(d, r));
    },
    [draft, remote, remoteById],
  );

  const savedIds = useMemo(() => (draft?.sections ?? []).map((s) => s.id).filter((id) => remoteById.has(id)), [draft, remoteById]);
  const orderDirty = useMemo(() => {
    const remoteOrder = (remote?.sections ?? []).map((s) => s.id).filter((id) => savedIds.includes(id));
    return !same(remoteOrder, savedIds);
  }, [remote, savedIds]);

  const dirtyCount = useMemo(() => {
    if (!draft) return 0;
    return [SETTINGS, ...draft.sections.map((s) => s.id)].filter(isDirty).length + (orderDirty ? 1 : 0);
  }, [draft, isDirty, orderDirty]);

  // Keeps unsaved edits on this device, so a closed tab or lost connection doesn't lose work.
  // Drafts live only in this browser and never reach the public site.
  useEffect(() => {
    if (!draft || savedDraft) return;
    try {
      if (dirtyCount > 0) localStorage.setItem(DRAFT_KEY, JSON.stringify({ at: new Date().toISOString(), draft }));
      else localStorage.removeItem(DRAFT_KEY);
    } catch {
      /* storage full or unavailable */
    }
  }, [draft, dirtyCount, savedDraft]);

  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (dirtyCount > 0) e.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirtyCount]);

  /* ----- editing helpers ----- */

  const setSection = (id: string, next: Section) =>
    setDraft((d) => (d ? { ...d, sections: d.sections.map((s) => (s.id === id ? next : s)) } : d));

  const setMessage = (key: string, st: Status) => {
    setStatus((m) => ({ ...m, [key]: st }));
    setAnnounce(st.msg);
  };

  const upload: Uploader = (file, kind) => {
    if (!token) return Promise.reject(new EditorError("Please sign in again."));
    return uploadFile(token, file, kind);
  };

  const toggleOpen = (key: string, force?: boolean) =>
    setOpen((s) => {
      const n = new Set(s);
      const want = force ?? !n.has(key);
      if (want) n.add(key);
      else n.delete(key);
      return n;
    });

  function goTo(key: string) {
    toggleOpen(key, true);
    requestAnimationFrame(() => {
      const el = document.getElementById(`card-${key}`);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
      (el?.querySelector("h2 button") as HTMLElement | null)?.focus({ preventScroll: true });
    });
  }

  /* ----- saving ----- */

  async function saveSettings() {
    if (!token || !draft) return;
    const problems = findProblems(settingsFields, draft.settings as unknown as Record<string, unknown>);
    if (problems.length) {
      setMessage(SETTINGS, { kind: "error", msg: `Please fix ${problems.length === 1 ? "this" : "these"} first: ${problems.slice(0, 3).join(" ")}` });
      return;
    }
    setMessage(SETTINGS, { kind: "saving", msg: "Saving site settings…" });
    try {
      const mine = draft.settings;
      const res = await updateSite(token, "Update site settings from the site editor", (latest) => ({ ...latest, settings: mine }));
      setRemote(res.content);
      setMessage(SETTINGS, { kind: "saved", msg: "Site settings saved. Your live site updates in about a minute." });
    } catch (e) {
      setMessage(SETTINGS, { kind: "error", msg: errorText(e) });
    }
  }

  async function saveSection(id: string) {
    if (!token || !draft) return;
    const mine = draft.sections.find((s) => s.id === id);
    if (!mine) return;
    const name = sectionName(mine);
    if (mine.type === "projects") {
      const slugs = mine.data.items.map((p) => p.slug.trim());
      const bad = mine.data.items.find((p) => !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug.trim()) || !p.title.trim());
      if (bad) {
        setMessage(id, { kind: "error", msg: `Every project needs a title and a page address made of lowercase letters, numbers and dashes. Check "${bad.title || "the new project"}".` });
        return;
      }
      if (new Set(slugs).size !== slugs.length) {
        setMessage(id, { kind: "error", msg: "Two projects have the same page address. Give each one its own." });
        return;
      }
    }
    const problems = [
      ...findProblems(headingFields, mine as unknown as Record<string, unknown>),
      ...findProblems(sectionTypes[mine.type].fields, mine.data as unknown as Record<string, unknown>),
    ];
    if (problems.length) {
      setMessage(id, { kind: "error", msg: `Please fix ${problems.length === 1 ? "this" : "these"} first: ${problems.slice(0, 3).join(" ")}` });
      return;
    }
    setMessage(id, { kind: "saving", msg: `Saving ${name}…` });
    const order = draft.sections.map((s) => s.id);
    try {
      const res = await updateSite(token, `Update the ${name} section from the site editor`, (latest) => {
        const i = latest.sections.findIndex((s) => s.id === id);
        if (i >= 0) latest.sections[i] = mine;
        else {
          // A new section goes after the nearest saved section above it.
          const before = order.slice(0, order.indexOf(id)).reverse().find((x) => latest.sections.some((s) => s.id === x));
          const at = before ? latest.sections.findIndex((s) => s.id === before) + 1 : 0;
          latest.sections.splice(at, 0, mine);
        }
        return latest;
      });
      setRemote(res.content);
      setMessage(id, { kind: "saved", msg: `${name} saved. Your live site updates in about a minute.` });
    } catch (e) {
      setMessage(id, { kind: "error", msg: errorText(e) });
    }
  }

  async function saveOrder() {
    if (!token || !draft) return;
    setMessage("__order", { kind: "saving", msg: "Saving the section order…" });
    const order = draft.sections.map((s) => s.id);
    try {
      const res = await updateSite(token, "Reorder sections from the site editor", (latest) => {
        const known = latest.sections.filter((s) => order.includes(s.id)).sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
        const rest = latest.sections.filter((s) => !order.includes(s.id));
        return { ...latest, sections: [...known, ...rest] };
      });
      setRemote(res.content);
      setMessage("__order", { kind: "saved", msg: "Section order saved. Your live site updates in about a minute." });
    } catch (e) {
      setMessage("__order", { kind: "error", msg: errorText(e) });
    }
  }

  async function deleteSection(id: string) {
    if (!token || !draft) return;
    const s = draft.sections.find((x) => x.id === id);
    if (!s) return;
    const name = sectionName(s);
    const saved = remoteById.has(id);
    const question = saved
      ? `Delete the "${name}" section and everything in it?\n\nIt will be removed from your live site. If you only want to hide it for now, untick "Show this section on the website" instead.`
      : `Remove the new "${name}" section? It hasn't been saved yet.`;
    if (!window.confirm(question)) return;
    if (!saved) {
      setDraft({ ...draft, sections: draft.sections.filter((x) => x.id !== id) });
      setAnnounce(`${name} removed.`);
      return;
    }
    setMessage(id, { kind: "saving", msg: `Deleting ${name}…` });
    try {
      const res = await updateSite(token, `Delete the ${name} section from the site editor`, (latest) => ({
        ...latest,
        sections: latest.sections.filter((x) => x.id !== id),
      }));
      setRemote(res.content);
      setDraft((d) => (d ? { ...d, sections: d.sections.filter((x) => x.id !== id) } : d));
      setAnnounce(`${name} deleted. Your live site updates in about a minute.`);
      document.getElementById("add-section")?.focus();
    } catch (e) {
      setMessage(id, { kind: "error", msg: errorText(e) });
    }
  }

  function undo(key: string) {
    if (!draft || !remote) return;
    if (key === SETTINGS) setDraft({ ...draft, settings: structuredClone(remote.settings) });
    else {
      const r = remoteById.get(key);
      if (r) setSection(key, structuredClone(r));
    }
    setMessage(key, { kind: "saved", msg: "Changes undone." });
  }

  function moveSection(id: string, dir: -1 | 1) {
    if (!draft) return;
    const i = draft.sections.findIndex((s) => s.id === id);
    const j = i + dir;
    if (j < 0 || j >= draft.sections.length) return;
    const next = [...draft.sections];
    [next[i], next[j]] = [next[j], next[i]];
    setDraft({ ...draft, sections: next });
    setAnnounce(`${sectionName(next[j])} moved ${dir < 0 ? "up" : "down"} to position ${j + 1}. Save the order to publish it.`);
  }

  function addSection(type: SectionType) {
    if (!draft) return;
    const s = makeSection(type, draft.sections.map((x) => x.id));
    setDraft({ ...draft, sections: [...draft.sections, s] });
    addDialog.current?.close();
    setAnnounce(`${sectionTypes[type].label} added at the bottom. Fill it in, then save it.`);
    setTimeout(() => goTo(s.id), 50);
  }

  async function loadHistory() {
    if (!token) return;
    setHistoryBusy("Loading history…");
    try {
      setHistory(await listHistory(token));
      setHistoryBusy("");
    } catch (e) {
      setHistoryBusy(errorText(e));
    }
  }

  async function restoreVersion(v: Version) {
    if (!token) return;
    const when = new Date(v.date).toLocaleString();
    if (
      !window.confirm(
        `Restore your whole site to how it was on ${when}?\n\n"${v.message}"\n\nThis replaces the current content on the live site. The current version stays in this history, so you can switch back.`,
      )
    )
      return;
    setHistoryBusy(`Restoring the version from ${when}…`);
    try {
      const { content: old } = await readSite(token, v.sha);
      const res = await updateSite(token, `Restore the version from ${when} using the site editor`, () => old);
      setRemote(res.content);
      setDraft(structuredClone(res.content));
      setHistoryBusy(`Restored the version from ${when}. Your live site updates in about a minute.`);
      setAnnounce(`Restored the version from ${when}.`);
      setHistory(await listHistory(token));
    } catch (e) {
      setHistoryBusy(errorText(e));
    }
  }

  /* ----- screens ----- */

  const shell = (children: React.ReactNode) => (
    <div className="admin-root fixed inset-0 z-[100] overflow-y-auto bg-slate-100 font-sans text-slate-900" style={{ colorScheme: "light" }}>
      {children}
    </div>
  );

  if (phase !== "ready" || !draft || !remote) {
    return shell(
      <main className="grid min-h-full place-items-center p-6">
        <div className="w-full max-w-md rounded-2xl border border-slate-300 bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-bold">Portfolio editor</h1>
          {phase === "start" || phase === "checking" ? (
            <p className="mt-4 flex items-center gap-2 text-[16px] text-slate-700" role="status">
              <Loader2 className="size-5 animate-spin" aria-hidden="true" /> {phase === "checking" ? "Checking your account and loading your site…" : "Loading…"}
            </p>
          ) : phase === "no-access" ? (
            <>
              <p className="mt-4 text-[16px] text-slate-700" role="alert">
                You&apos;re signed in as <strong>{user?.login}</strong>, but that GitHub account can&apos;t edit this site.
              </p>
              <button type="button" className={`${btn.base} ${btn.secondary} mt-6 w-full`} onClick={onSignOut}>
                Sign out
              </button>
            </>
          ) : phase === "load-error" ? (
            <>
              <p className="mt-4 text-[16px] text-red-700" role="alert">
                {problem}
              </p>
              <button type="button" className={`${btn.base} ${btn.primary} mt-6 w-full`} onClick={() => (loadToken() ? start(loadToken()!) : setPhase("signed-out"))}>
                Try again
              </button>
            </>
          ) : (
            <>
              <p className="mt-3 text-[16px] leading-relaxed text-slate-700">
                This private page lets you change everything on your portfolio. Sign in with the GitHub account that owns the site.
              </p>
              <button type="button" className={`${btn.base} ${btn.primary} mt-6 w-full text-[16px]`} onClick={onSignIn}>
                <GitHubIcon className="size-5" /> Sign in with GitHub
              </button>
              {problem && (
                <p className="mt-4 flex gap-2 text-[15px] text-red-700" role="alert">
                  <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" /> {problem}
                </p>
              )}
              <p className="mt-6 text-[14px] text-slate-600">Visitors never see this page. Nobody else can sign in and change your site.</p>
            </>
          )}
        </div>
      </main>,
    );
  }

  const cards: { key: string; name: string; hidden: boolean; type: string }[] = [
    { key: SETTINGS, name: "Site settings", hidden: false, type: "Name, links, resume" },
    ...draft.sections.map((s) => ({ key: s.id, name: sectionName(s), hidden: s.enabled === false, type: sectionTypes[s.type].label })),
  ];

  return shell(
    <>
      <a href="#sections" className="sr-only z-10 rounded-lg bg-blue-700 px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to sections
      </a>
      <p className="sr-only" role="status" aria-live="polite">
        {announce}
      </p>

      <header className="sticky top-0 z-20 border-b border-slate-300 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
          <h1 className="text-xl font-bold">Portfolio editor</h1>
          <span className={`rounded-full px-3 py-1 text-[14px] font-semibold ${dirtyCount ? "bg-amber-100 text-amber-900" : "bg-green-100 text-green-900"}`}>
            {dirtyCount ? `${dirtyCount} unsaved ${dirtyCount === 1 ? "change" : "changes"}` : "Everything saved"}
          </span>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <a href={LIVE_SITE} target="_blank" rel="noopener noreferrer" className={`${btn.base} ${btn.secondary}`}>
              <ExternalLink className="size-4" aria-hidden="true" /> View live site
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <button type="button" className={`${btn.base} ${btn.quiet}`} onClick={onSignOut}>
              <LogOut className="size-4" aria-hidden="true" /> Sign out <span className="sr-only">{user?.login}</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <nav aria-label="Sections" className="rounded-2xl border border-slate-300 bg-white p-3">
            <p className="px-2 pb-2 text-[13px] font-bold tracking-wide text-slate-600 uppercase">Jump to</p>
            <div className="relative mb-2">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
              <label htmlFor="section-filter" className="sr-only">
                Find a section
              </label>
              <input
                id="section-filter"
                type="search"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                placeholder="Find a section"
                className="block w-full rounded-lg border border-slate-400 py-2 pr-3 pl-9 text-[15px] text-slate-900 placeholder:text-slate-500 focus:border-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
              />
            </div>
            <ul className="space-y-0.5">
              {cards.filter((c) => !filter.trim() || `${c.name} ${c.type}`.toLowerCase().includes(filter.trim().toLowerCase())).map((c) => (
                <li key={c.key}>
                  <button
                    type="button"
                    onClick={() => goTo(c.key)}
                    className="flex min-h-11 w-full items-center gap-2 rounded-lg px-2 text-left text-[15px] hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
                  >
                    <span className={`min-w-0 flex-1 truncate ${c.hidden ? "text-slate-500" : "text-slate-900"}`}>{c.name}</span>
                    {c.hidden && <EyeOff className="size-4 shrink-0 text-slate-500" aria-label="hidden" />}
                    {isDirty(c.key) && <span className="size-2.5 shrink-0 rounded-full bg-amber-500" aria-label="unsaved changes" />}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <main id="sections" tabIndex={-1} className="min-w-0 space-y-4 focus:outline-none">
          <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5 text-[15.5px] leading-relaxed text-slate-800">
            <p className="font-semibold text-slate-900">How it works</p>
            <ol className="mt-2 list-decimal space-y-1 pl-5">
              <li>Open a section below and change anything: text, images, links, or whole items.</li>
              <li>
                Click that section&apos;s <strong>Save</strong> button. Each section saves on its own.
              </li>
              <li>Your live site updates about a minute later.</li>
            </ol>
            <p className="mt-2">
              Use the arrows to reorder sections, untick <strong>Show this section on the website</strong> inside a section to hide it, and use <strong>Add a section</strong> at the bottom for something new. To keep a single item as a draft, tick <strong>Hide this from the website</strong> on it.
            </p>
          </div>

          {savedDraft && (
            <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-blue-300 bg-white p-4" role="region" aria-label="Unsaved changes from earlier">
              <p className="flex-1 text-[15.5px] text-slate-900">
                <strong>You have unsaved changes from {new Date(savedDraft.at).toLocaleString()}</strong> on this device. Bring them back to keep working on them?
              </p>
              <button
                type="button"
                className={`${btn.base} ${btn.primary}`}
                onClick={() => {
                  setDraft(savedDraft.draft);
                  setSavedDraft(null);
                  setAnnounce("Your earlier unsaved changes are back. Save each section to publish them.");
                }}
              >
                Bring them back
              </button>
              <button
                type="button"
                className={`${btn.base} ${btn.secondary}`}
                onClick={() => {
                  localStorage.removeItem(DRAFT_KEY);
                  setSavedDraft(null);
                }}
              >
                Discard them
              </button>
            </div>
          )}

          {orderDirty && (
            <div className="sticky top-20 z-10 flex flex-wrap items-center gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 shadow-sm" role="region" aria-label="Section order">
              <p className="flex-1 text-[15.5px] font-semibold text-amber-950">You changed the order of the sections.</p>
              <button type="button" className={`${btn.base} ${btn.primary}`} onClick={saveOrder} disabled={status.__order?.kind === "saving"}>
                <Save className="size-4" aria-hidden="true" /> Save new order
              </button>
              <button
                type="button"
                className={`${btn.base} ${btn.secondary}`}
                onClick={() => {
                  const remoteOrder = remote.sections.map((s) => s.id);
                  setDraft({
                    ...draft,
                    sections: [...draft.sections].sort((a, b) => {
                      const ia = remoteOrder.indexOf(a.id);
                      const ib = remoteOrder.indexOf(b.id);
                      return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib);
                    }),
                  });
                }}
              >
                Put back
              </button>
            </div>
          )}
          {status.__order && !orderDirty && <StatusLine status={status.__order} />}

          <Card
            id={SETTINGS}
            title="Site settings"
            subtitle="Your name, profile links, email, resume PDF and search engine text. Used all over the site."
            icon={<Settings className="size-5" aria-hidden="true" />}
            open={open.has(SETTINGS)}
            onToggle={() => toggleOpen(SETTINGS)}
            dirty={isDirty(SETTINGS)}
            status={status[SETTINGS]}
            onSave={saveSettings}
            onUndo={() => undo(SETTINGS)}
            saveLabel="Save site settings"
          >
            <Fields
              fields={settingsFields}
              value={draft.settings as unknown as Record<string, unknown>}
              onChange={(v) => setDraft({ ...draft, settings: v as unknown as SiteSettings })}
              path="settings"
              upload={upload}
            />
          </Card>

          <h2 className="px-1 pt-4 text-[13px] font-bold tracking-wide text-slate-600 uppercase">Page sections, top to bottom</h2>

          {draft.sections.map((s, i) => {
            const info = sectionTypes[s.type];
            const name = sectionName(s);
            const isNew = !remoteById.has(s.id);
            return (
              <Card
                key={s.id}
                id={s.id}
                title={name}
                heading={s.type !== "custom" && s.title && s.title !== name ? s.title : undefined}
                subtitle={info.description}
                typeLabel={info.label}
                hidden={s.enabled === false}
                isNew={isNew}
                open={open.has(s.id)}
                onToggle={() => toggleOpen(s.id)}
                dirty={isDirty(s.id)}
                status={status[s.id]}
                onSave={() => saveSection(s.id)}
                onUndo={isNew ? undefined : () => undo(s.id)}
                saveLabel={`Save ${name}`}
                tools={
                  <>
                    <button type="button" className={btn.icon} onClick={() => moveSection(s.id, -1)} disabled={i === 0} aria-label={`Move ${name} up`} title="Move up">
                      <ArrowUp className="size-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className={btn.icon}
                      onClick={() => moveSection(s.id, 1)}
                      disabled={i === draft.sections.length - 1}
                      aria-label={`Move ${name} down`}
                      title="Move down"
                    >
                      <ArrowDown className="size-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className={`${btn.icon} text-red-700 hover:bg-red-50`}
                      onClick={() => deleteSection(s.id)}
                      aria-label={`Delete ${name}`}
                      title="Delete section"
                    >
                      <Trash2 className="size-5" aria-hidden="true" />
                    </button>
                  </>
                }
              >
                <div className="space-y-6">
                  <div className="rounded-xl bg-slate-50 p-4">
                    <Fields
                      fields={[{ kind: "toggle", key: "enabled", label: "Show this section on the website", hint: "Untick to hide it from visitors without deleting it." }]}
                      value={s as unknown as Record<string, unknown>}
                      onChange={(v) => setSection(s.id, v as unknown as Section)}
                      path={`${s.id}`}
                      upload={upload}
                    />
                  </div>
                  {info.hasHeading && (
                    <fieldset className="min-w-0 rounded-xl border border-slate-300 p-4 sm:p-5">
                      <legend className="px-1 text-[15px] font-semibold">Heading</legend>
                      <div className="mt-2">
                        <Fields
                          fields={headingFields}
                          value={s as unknown as Record<string, unknown>}
                          onChange={(v) => setSection(s.id, v as unknown as Section)}
                          path={`${s.id}.head`}
                          upload={upload}
                        />
                      </div>
                    </fieldset>
                  )}
                  <Fields
                    fields={info.fields}
                    value={s.data as unknown as Record<string, unknown>}
                    onChange={(v) => setSection(s.id, { ...s, data: v } as Section)}
                    path={`${s.id}.data`}
                    upload={upload}
                  />
                </div>
              </Card>
            );
          })}

          <section aria-labelledby="history-title" className="rounded-2xl border border-slate-300 bg-white p-4 shadow-sm sm:p-6">
            <h2 id="history-title" className="flex items-center gap-2 text-[18px] font-bold">
              <History className="size-5" aria-hidden="true" /> History and restore
            </h2>
            <p className="mt-1 text-[15px] text-slate-600">Every save is kept. If something goes wrong, you can put the whole site back to an earlier version.</p>
            {!history && (
              <button type="button" className={`${btn.base} ${btn.secondary} mt-4`} onClick={loadHistory}>
                Show saved versions
              </button>
            )}
            {historyBusy && (
              <p role="status" className="mt-3 text-[15px] text-slate-800">
                {historyBusy}
              </p>
            )}
            {history && (
              <ol className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-300">
                {history.map((v, i) => (
                  <li key={v.sha} className="flex flex-wrap items-center gap-3 p-3">
                    <div className="min-w-0 flex-1">
                      <p className="text-[15px] font-semibold text-slate-900">{v.message}</p>
                      <p className="text-[14px] text-slate-600">
                        <time dateTime={v.date}>{new Date(v.date).toLocaleString()}</time>
                        {i === 0 && " · current version"}
                      </p>
                    </div>
                    {i > 0 && (
                      <button type="button" className={`${btn.base} ${btn.secondary}`} onClick={() => restoreVersion(v)}>
                        Restore <span className="sr-only">the version from {new Date(v.date).toLocaleString()}</span>
                      </button>
                    )}
                  </li>
                ))}
              </ol>
            )}
          </section>

          <div className="pt-2">
            <button id="add-section" type="button" className={`${btn.base} ${btn.primary} w-full text-[16px]`} onClick={() => addDialog.current?.showModal()}>
              <Plus className="size-5" aria-hidden="true" /> Add a section
            </button>
          </div>
        </main>
      </div>

      <dialog
        ref={addDialog}
        aria-labelledby="add-title"
        className="m-auto w-[min(640px,calc(100%-2rem))] rounded-2xl border border-slate-300 bg-white p-0 text-slate-900 shadow-xl backdrop:bg-slate-900/50"
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 id="add-title" className="text-xl font-bold">
            Add a section
          </h2>
          <button type="button" className={btn.icon} onClick={() => addDialog.current?.close()} aria-label="Close">
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <ul className="max-h-[70vh] space-y-2 overflow-y-auto p-5">
          {(Object.keys(sectionTypes) as SectionType[]).map((t) => {
            const info = sectionTypes[t];
            const taken = info.single && draft.sections.some((s) => s.type === t);
            return (
              <li key={t}>
                <button
                  type="button"
                  disabled={taken}
                  onClick={() => addSection(t)}
                  className="w-full rounded-xl border border-slate-300 p-4 text-left hover:border-blue-700 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-slate-300 disabled:hover:bg-white"
                >
                  <span className="block text-[16px] font-semibold">{info.label}</span>
                  <span className="mt-0.5 block text-[14.5px] text-slate-600">
                    {info.description}
                    {taken && " Already on your page, and you can only have one."}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </dialog>
    </>,
  );
}

function StatusLine({ status }: { status?: Status }) {
  if (!status) return null;
  const tone =
    status.kind === "error" ? "border-red-300 bg-red-50 text-red-800" : status.kind === "saved" ? "border-green-300 bg-green-50 text-green-900" : "border-slate-300 bg-slate-50 text-slate-800";
  const Icon = status.kind === "error" ? CircleAlert : status.kind === "saved" ? Check : Loader2;
  return (
    <p className={`flex items-start gap-2 rounded-lg border px-3 py-2.5 text-[15px] ${tone}`} role={status.kind === "error" ? "alert" : undefined}>
      <Icon className={`mt-0.5 size-5 shrink-0 ${status.kind === "saving" ? "animate-spin" : ""}`} aria-hidden="true" />
      {status.msg}
    </p>
  );
}

function Card({
  id,
  title,
  heading,
  subtitle,
  typeLabel,
  icon,
  hidden,
  isNew,
  open,
  onToggle,
  dirty,
  status,
  onSave,
  onUndo,
  saveLabel,
  tools,
  children,
}: {
  id: string;
  title: string;
  heading?: string;
  subtitle: string;
  typeLabel?: string;
  icon?: React.ReactNode;
  hidden?: boolean;
  isNew?: boolean;
  open: boolean;
  onToggle: () => void;
  dirty: boolean;
  status?: Status;
  onSave: () => void;
  onUndo?: () => void;
  saveLabel: string;
  tools?: React.ReactNode;
  children: React.ReactNode;
}) {
  const saving = status?.kind === "saving";
  const bodyId = `body-${id}`;
  const saveButton = (
    <button type="button" className={`${btn.base} ${btn.primary}`} onClick={onSave} disabled={saving || !dirty}>
      {saving ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Save className="size-4" aria-hidden="true" />}
      {saving ? "Saving…" : saveLabel}
    </button>
  );
  return (
    <section id={`card-${id}`} aria-labelledby={`title-${id}`} className={`scroll-mt-24 rounded-2xl border bg-white shadow-sm ${dirty ? "border-amber-400" : "border-slate-300"}`}>
      <div className="flex flex-wrap items-center gap-2 p-3 sm:p-4">
        <h2 id={`title-${id}`} className="min-w-0 flex-1">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={bodyId}
            onClick={onToggle}
            className="flex w-full min-w-0 items-center gap-3 rounded-lg p-1 text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
          >
            <ChevronDown className={`size-6 shrink-0 text-slate-600 transition-transform ${open ? "" : "-rotate-90"}`} aria-hidden="true" />
            {icon}
            <span className="min-w-0">
              <span className="block truncate text-[18px] font-bold text-slate-900">{title}</span>
              {heading && <span className="block truncate text-[14.5px] text-slate-600">“{heading}”</span>}
              <span className="mt-0.5 flex flex-wrap gap-1.5 text-[13px] font-semibold">
                {typeLabel && <span className="rounded-full bg-slate-100 px-2 py-0.5 text-slate-700">{typeLabel}</span>}
                {hidden ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-200 px-2 py-0.5 text-slate-800">
                    <EyeOff className="size-3.5" aria-hidden="true" /> Hidden from visitors
                  </span>
                ) : typeLabel ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-0.5 text-green-800">
                    <Eye className="size-3.5" aria-hidden="true" /> Visible
                  </span>
                ) : null}
                {isNew && <span className="rounded-full bg-blue-100 px-2 py-0.5 text-blue-900">New, not saved yet</span>}
                {dirty && !isNew && <span className="rounded-full bg-amber-100 px-2 py-0.5 text-amber-900">Unsaved changes</span>}
              </span>
            </span>
          </button>
        </h2>
        {tools && <div className="flex items-center">{tools}</div>}
      </div>
      {!open && status && <div className="px-4 pb-4">{<StatusLine status={status} />}</div>}
      {open && (
        <div id={bodyId}>
          <p className="border-t border-slate-200 px-4 pt-4 text-[15px] text-slate-600 sm:px-6">{subtitle}</p>
          {dirty && <div className="flex flex-wrap gap-2 px-4 pt-3 sm:px-6">{saveButton}</div>}
          <div className="p-4 sm:p-6">{children}</div>
          <div className="flex flex-wrap items-center gap-3 rounded-b-2xl border-t border-slate-200 bg-slate-50 p-4 sm:px-6">
            {saveButton}
            {onUndo && dirty && (
              <button type="button" className={`${btn.base} ${btn.secondary}`} onClick={onUndo} disabled={saving}>
                <RotateCcw className="size-4" aria-hidden="true" /> Undo changes
              </button>
            )}
            {!dirty && !status && <span className="text-[15px] text-slate-600">No unsaved changes.</span>}
            {status && (
              <div className="w-full">
                <StatusLine status={status} />
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
