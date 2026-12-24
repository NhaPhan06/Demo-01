import { DEMO } from "./lib/demo.mjs";

// The browser only talks to this app; /api and /uploads are proxied to the internal API,
// which lets the admin session use a SameSite=Strict httpOnly cookie.
const API = process.env.API_INTERNAL_URL || "http://localhost:5044";

// Old Vite routes → new SEO routes (permanent), so existing Google results and backlinks keep working.
// /projecttype, /projectdetail and /mediadetail (query-string URLs) are handled by their pages.

const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'" + (process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""),
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://www.google.com",
  "connect-src 'self' https://api.emailjs.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  poweredByHeader: false,
  // Always put <title>/<meta> in the initial <head> (no metadata streaming), so every crawler and
  // link-preview bot (Zalo, Facebook…) sees them, not only the user agents Next knows as bots.
  htmlLimitedBots: /.*/,
  images: {
    formats: ["image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "firebasestorage.googleapis.com" }],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async rewrites() {
    if (DEMO) return []; // app/api/[...path] answers with sample data
    return [
      { source: "/api/:path*", destination: `${API}/api/:path*` }, // app/api/* route files win over this
      { source: "/uploads/:path*", destination: `${API}/uploads/:path*` },
    ];
  },
  async redirects() {
    return [
      { source: "/about", destination: "/gioi-thieu", permanent: true },
      { source: "/contact", destination: "/lien-he", permanent: true },
      { source: "/media", destination: "/tin-tuc", permanent: true },
      { source: "/production", destination: "/nha-may", permanent: true },
      { source: "/san-xuat", destination: "/nha-may", permanent: true },
      { source: "/design", destination: "/thiet-ke", permanent: true },
      { source: "/construction", destination: "/thi-cong", permanent: true },
    ];
  },
  async headers() {
    return [
      ...(DEMO ? [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }] : []),
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
        ],
      },
      { source: "/management/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      // File names under /assets are not content-hashed, so cache for 30 days rather than forever.
      { source: "/assets/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }] },
    ];
  },
};

export default nextConfig;
