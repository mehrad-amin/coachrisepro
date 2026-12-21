/**
 * Generates robots.txt via Next.js App Router.
 * Emits the sitemap reference only once SITE_URL is configured for production.
 */
export default function robots() {
  const rawSiteUrl = process.env.SITE_URL?.trim() || "";
  let origin = "";
  if (rawSiteUrl) {
    try {
      origin = new URL(rawSiteUrl).origin;
    } catch {
      origin = "";
    }
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    ...(origin ? { sitemap: `${origin}/sitemap.xml` } : {}),
  };
}
