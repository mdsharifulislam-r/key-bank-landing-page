/**
 * Hosts that may serve images uploaded from the admin panel. Kept in sync with
 * `images.remotePatterns` in next.config.ts, which imports this list.
 */
export const mediaOrigins = [
  "https://api.keybankmena.com",
  ...(process.env.KEYBANK_MEDIA_ORIGIN ? [process.env.KEYBANK_MEDIA_ORIGIN.replace(/\/$/, "")] : []),
];

export const MEDIA_PATH = "/api/v1/site-content/media/";

/** Site-relative images, or images uploaded through the admin panel. */
export function isAllowedImage(src: string): boolean {
  if (src.startsWith("/") && !src.startsWith("//")) return true;
  return mediaOrigins.some((origin) => src.startsWith(`${origin}${MEDIA_PATH}`));
}
