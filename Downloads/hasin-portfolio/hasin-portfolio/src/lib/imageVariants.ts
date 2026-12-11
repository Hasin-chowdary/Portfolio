import fs from "node:fs";
import path from "node:path";

/**
 * Build-time only (server components): if smaller WebP copies of a local image exist next to it
 * (photo.webp and photo-960.webp beside photo.jpg), return a srcSet so browsers download the
 * lighter file. Images without those copies, such as new uploads from the editor, are used as they are.
 */
export function webpSrcSet(src: string | undefined): string | undefined {
  if (!src || !src.startsWith("/") || !/\.(jpe?g|png)$/i.test(src)) return undefined;
  const base = src.replace(/\.(jpe?g|png)$/i, "");
  const exists = (p: string) => fs.existsSync(path.join(process.cwd(), "public", p));
  const parts: string[] = [];
  if (exists(`${base}-960.webp`)) parts.push(`${base}-960.webp 960w`);
  if (exists(`${base}.webp`)) parts.push(`${base}.webp 1600w`);
  return parts.length ? parts.join(", ") : undefined;
}

export function withSrcSet<T extends { src: string }>(img: T): T & { srcSet?: string } {
  const srcSet = webpSrcSet(img.src);
  return srcSet ? { ...img, srcSet } : img;
}
