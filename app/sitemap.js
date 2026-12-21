/**
 * Generates sitemap.xml via Next.js App Router.
 * Returns an empty set until SITE_URL is explicitly configured so no
 * placeholder or unconfirmed production domain is ever published.
 */
export default function sitemap() {
  const rawSiteUrl = process.env.SITE_URL?.trim() || "";
  if (!rawSiteUrl) return [];

  let origin = "";
  try {
    origin = new URL(rawSiteUrl).origin;
  } catch {
    return [];
  }

  return [
    {
      url: origin,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
