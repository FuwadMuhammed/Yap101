/** Public origin of the app, without a trailing slash. Set NEXT_PUBLIC_SITE_URL in production. */
export const SITE = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://yap101.vercel.app").replace(/\/+$/, "");
