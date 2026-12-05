"use client";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * next/image loader for static hosting.
 * - Unsplash URLs: let the Unsplash CDN resize and convert (AVIF/WebP via auto=format).
 * - Local files (e.g. /work/mantel.jpg): served as-is, prefixed with the base path.
 */
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (src.startsWith("https://images.unsplash.com")) {
    const url = new URL(src);
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "crop");
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 70));
    return url.toString();
  }
  if (src.startsWith("/")) return `${basePath}${src}`;
  return src;
}
