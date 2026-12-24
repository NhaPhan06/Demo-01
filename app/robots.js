import { SITE_URL } from "@/lib/api";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/management", "/api/"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
