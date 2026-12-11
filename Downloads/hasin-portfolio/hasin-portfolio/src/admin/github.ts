/**
 * Sign-in and saving for the private editor.
 *
 * Sign-in goes through Netlify's GitHub OAuth provider (installed under the
 * site's Access & security settings). Saving writes straight to the GitHub
 * repository, which makes Netlify rebuild the site. Only GitHub accounts with
 * write access to the repository can save anything.
 *
 * The sign-in asks GitHub only for access to public repositories
 * (public_repo), which is all this public site's repository needs, and the
 * token is kept in this browser tab only (sessionStorage).
 */
import type { SiteContent } from "@/lib/siteTypes";

export const REPO = "Hasin-chowdary/Portfolio";
export const BRANCH = "main";
const PROJECT_DIR = "Downloads/hasin-portfolio/hasin-portfolio";
export const CONTENT_PATH = `${PROJECT_DIR}/src/content/site.json`;
const UPLOAD_DIR = `${PROJECT_DIR}/public/uploads`;
const NETLIFY_SITE = "hasin-portfolioo.netlify.app";
const NETLIFY_ORIGIN = "https://api.netlify.com";
const TOKEN_KEY = "portfolio-editor-token";

export class EditorError extends Error {}

/* ---------- sign-in ---------- */

export function loadToken() {
  try {
    return sessionStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function forgetToken() {
  try {
    sessionStorage.removeItem(TOKEN_KEY);
  } catch {
    /* storage unavailable */
  }
}

/** Opens the GitHub sign-in window and resolves with an access token. */
export function signIn(): Promise<string> {
  return new Promise((resolve, reject) => {
    const w = 960;
    const h = 700;
    const left = window.screenX + (window.outerWidth - w) / 2;
    const top = window.screenY + (window.outerHeight - h) / 2;
    const popup = window.open(
      `${NETLIFY_ORIGIN}/auth?provider=github&site_id=${NETLIFY_SITE}&scope=public_repo`,
      "github-sign-in",
      `width=${w},height=${h},left=${left},top=${top}`,
    );
    if (!popup) {
      reject(new EditorError("Your browser blocked the sign-in window. Allow pop-ups for this site and try again."));
      return;
    }

    const done = (fn: () => void) => {
      window.removeEventListener("message", onMessage);
      clearInterval(closedCheck);
      fn();
    };

    function onMessage(e: MessageEvent) {
      if (e.origin !== NETLIFY_ORIGIN || typeof e.data !== "string") return;
      if (e.data === "authorizing:github") {
        popup?.postMessage(e.data, e.origin);
        return;
      }
      const ok = "authorization:github:success:";
      const bad = "authorization:github:error:";
      if (e.data.startsWith(ok)) {
        try {
          const { token } = JSON.parse(e.data.slice(ok.length)) as { token: string };
          try {
            sessionStorage.setItem(TOKEN_KEY, token);
          } catch {
            /* storage unavailable: stay signed in for this page only */
          }
          done(() => resolve(token));
        } catch {
          done(() => reject(new EditorError("Sign-in returned something unexpected. Please try again.")));
        }
      } else if (e.data.startsWith(bad)) {
        done(() => reject(new EditorError("GitHub sign-in was cancelled or failed. Please try again.")));
      }
    }

    const closedCheck = setInterval(() => {
      if (popup.closed) done(() => reject(new EditorError("The sign-in window was closed before you finished.")));
    }, 700);
    window.addEventListener("message", onMessage);
  });
}

/* ---------- GitHub API ---------- */

async function gh(token: string, path: string, init: RequestInit = {}) {
  const res = await fetch(`https://api.github.com${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
      ...(init.body ? { "Content-Type": "application/json" } : {}),
    },
  });
  if (res.status === 401) throw new EditorError("Your sign-in has expired. Please sign in again.");
  return res;
}

export async function whoAmI(token: string) {
  const [userRes, repoRes] = await Promise.all([gh(token, "/user"), gh(token, `/repos/${REPO}`)]);
  if (!userRes.ok) throw new EditorError("Couldn't read your GitHub account.");
  const user = (await userRes.json()) as { login: string; avatar_url: string };
  const repo = repoRes.ok ? ((await repoRes.json()) as { permissions?: { push?: boolean } }) : null;
  return { login: user.login, avatar: user.avatar_url, canEdit: !!repo?.permissions?.push };
}

const fromBase64 = (b64: string) =>
  new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, "")), (c) => c.charCodeAt(0)));

function bytesToBase64(bytes: Uint8Array) {
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

const toBase64 = (text: string) => bytesToBase64(new TextEncoder().encode(text));

export async function readSite(token: string, ref: string = BRANCH): Promise<{ content: SiteContent; sha: string }> {
  const res = await gh(token, `/repos/${REPO}/contents/${CONTENT_PATH}?ref=${ref}&t=${Date.now()}`);
  if (res.status === 404) throw new EditorError("Your site content isn't on GitHub yet. Push the latest changes from your computer, then try again.");
  if (!res.ok) throw new EditorError(`Couldn't load your site content (GitHub said ${res.status}).`);
  const file = (await res.json()) as { content: string; sha: string };
  return { content: JSON.parse(fromBase64(file.content)) as SiteContent, sha: file.sha };
}

/**
 * Loads the latest content, applies `change` to it and saves it, so a save
 * only ever touches the part you changed. Retries once if the file moved on.
 */
export async function updateSite(
  token: string,
  message: string,
  change: (latest: SiteContent) => SiteContent,
): Promise<{ content: SiteContent; sha: string }> {
  for (let attempt = 0; attempt < 2; attempt++) {
    const { content, sha } = await readSite(token);
    const next = change(structuredClone(content));
    const res = await gh(token, `/repos/${REPO}/contents/${CONTENT_PATH}`, {
      method: "PUT",
      body: JSON.stringify({
        message,
        content: toBase64(JSON.stringify(next, null, 2) + "\n"),
        sha,
        branch: BRANCH,
      }),
    });
    if (res.ok) {
      const out = (await res.json()) as { content: { sha: string } };
      return { content: next, sha: out.content.sha };
    }
    if (res.status === 409 || res.status === 422) continue; // changed meanwhile: reload and retry
    if (res.status === 403 || res.status === 404) throw new EditorError("This GitHub account isn't allowed to change the site.");
    throw new EditorError(`Saving failed (GitHub said ${res.status}). Your changes are still here, so try again.`);
  }
  throw new EditorError("The content changed while saving. Please try again.");
}

export type Version = { sha: string; date: string; message: string; author: string };

/** The most recent saved versions of the site content, newest first. */
export async function listHistory(token: string): Promise<Version[]> {
  const res = await gh(token, `/repos/${REPO}/commits?sha=${BRANCH}&path=${encodeURIComponent(CONTENT_PATH)}&per_page=30`);
  if (!res.ok) throw new EditorError(`Couldn't load the history (GitHub said ${res.status}).`);
  const list = (await res.json()) as { sha: string; commit: { message: string; author: { date: string; name: string } } }[];
  return list.map((c) => ({ sha: c.sha, date: c.commit.author.date, message: c.commit.message.split("\n")[0], author: c.commit.author.name }));
}

const LIMITS = {
  pdf: { types: ["application/pdf"], exts: [".pdf"], max: 10, label: "a PDF" },
  image: { types: ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"], exts: [".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"], max: 8, label: "a JPG, PNG, WebP, GIF or AVIF image" },
};

/** Uploads an image or PDF into public/uploads and returns its address on the site. */
export async function uploadFile(token: string, file: File, kind: "pdf" | "image" = "image"): Promise<string> {
  const rule = LIMITS[kind];
  const lower = file.name.toLowerCase();
  if (!rule.types.includes(file.type) || !rule.exts.some((e) => lower.endsWith(e))) {
    throw new EditorError(`"${file.name}" isn't ${rule.label}. Please choose ${rule.label}.`);
  }
  if (file.size > rule.max * 1024 * 1024) throw new EditorError(`"${file.name}" is larger than ${rule.max} MB. Please use a smaller file.`);
  const dot = file.name.lastIndexOf(".");
  const ext = dot > 0 ? file.name.slice(dot).toLowerCase() : "";
  const stem = (dot > 0 ? file.name.slice(0, dot) : file.name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 50) || "file";
  const name = `${new Date().toISOString().slice(0, 10)}-${Date.now().toString(36)}-${stem}${ext}`;
  const bytes = new Uint8Array(await file.arrayBuffer());
  const res = await gh(token, `/repos/${REPO}/contents/${UPLOAD_DIR}/${name}`, {
    method: "PUT",
    body: JSON.stringify({ message: `Upload ${file.name} from the site editor`, content: bytesToBase64(bytes), branch: BRANCH }),
  });
  if (!res.ok) throw new EditorError(`Upload failed (GitHub said ${res.status}).`);
  return `/uploads/${name}`;
}

/** Shows an uploaded file before the site has rebuilt with it. */
export function previewUrl(src: string) {
  if (!src) return "";
  if (/^https?:\/\//.test(src)) return src;
  if (src.startsWith("/uploads/")) return `https://raw.githubusercontent.com/${REPO}/${BRANCH}/${PROJECT_DIR}/public${src}`;
  return src;
}
