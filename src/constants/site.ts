// Public site URL, used for canonical links, Open Graph, robots and sitemap.
// Override per environment with NEXT_PUBLIC_SITE_URL (e.g. a Vercel preview URL).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://kemetrix.org").replace(/\/$/, "");

export const SITE_NAME = "Kemetrix Commerce";
