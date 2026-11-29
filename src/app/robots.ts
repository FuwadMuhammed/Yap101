import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // Everything past sign-in is personal; only the public pages are worth indexing.
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/", "/auth/", "/home", "/history", "/track", "/profile", "/record", "/feedback/", "/onboarding"] },
    sitemap: `${SITE}/sitemap.xml`,
  };
}
