/* Serve the studio's photographs through Next's image optimiser: resized
   to the width actually shown and re-encoded as AVIF/WebP, instead of the
   full-size JPEG. Only site images under /images are routed (uploaded
   media lives behind the studio session, which the optimiser can't use).
   Widths must be listed in next.config images.deviceSizes / imageSizes. */
export type OptWidth = 256 | 384 | 640 | 828 | 1080 | 1200 | 1920;

export function optimised(src: string | undefined | null, width: OptWidth = 640): string {
  if (!src) return "";
  if (!src.startsWith("/images/") || /\.(svg|gif)$/i.test(src)) return src;
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;
}

const WIDTHS: OptWidth[] = [256, 384, 640, 828, 1080, 1200, 1920];

/** A 1x/2x srcSet for the same photograph, so retina screens get a sharp
    copy; undefined for images the optimiser does not handle. */
export function optimisedSrcSet(src: string | undefined | null, width: OptWidth = 640): string | undefined {
  if (!src || !src.startsWith("/images/") || /\.(svg|gif)$/i.test(src)) return undefined;
  const two = WIDTHS.find((w) => w >= width * 2) ?? 1920;
  return `${optimised(src, width)} 1x, ${optimised(src, two)} 2x`;
}
