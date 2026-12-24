import type { PortfolioMedia } from "./editorial-content";

/** Longest side of the "-sm" files written by scripts/optimize-docs.mjs. */
const THUMB_EDGE = 720;

/**
 * Lets the browser choose between the thumbnail and the full file, so large frames and
 * high-density screens get enough pixels while small ones stay light.
 */
export function mediaSource(item: PortfolioMedia, sizes: string) {
  const { src, thumb, width, height } = item;
  if (!thumb || !width || !height) return { src: thumb ?? src };
  const thumbWidth = Math.round(width * Math.min(1, THUMB_EDGE / Math.max(width, height)));
  if (thumbWidth >= width) return { src };
  return { src: thumb, srcSet: `${thumb} ${thumbWidth}w, ${src} ${width}w`, sizes };
}
