import "server-only";
import { sample } from "@/demo/data.mjs";
import { mergeContent } from "./content";
import { DEMO } from "./demo.mjs";

const API = process.env.API_INTERNAL_URL || "http://localhost:5044";
export const SITE_URL = (process.env.SITE_URL || (DEMO ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || "localhost"}` : "https://larconcept.com")).replace(/\/$/, "");

// Server-side reads with ISR caching. Admin saves call /api/revalidate with the matching tags.
// Returns null when the API is down so pages still render (with defaults) instead of erroring.
async function apiGet(path, tags) {
  if (DEMO) {
    const u = new URL(path, "http://demo");
    return sample(u.pathname, u.searchParams);
  }
  try {
    const res = await fetch(`${API}/api${path}`, { next: { revalidate: 300, tags } });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.resultStatus === "Success" ? json.data : null;
  } catch (error) {
    console.error(`API ${path} failed:`, error.message);
    return null;
  }
}

export const getCategories = async () => (await apiGet("/categories", ["categories"])) ?? [];

export const getContent = async (slug) =>
  mergeContent(slug, (await apiGet(`/pages/${slug}`, [`page:${slug}`]))?.content);

export async function getPosts({ kind, categorySlug, categoryId, pageNumber = 1, pageSize = 12 } = {}) {
  const q = new URLSearchParams({ pageNumber, pageSize });
  if (kind) q.set("kind", kind);
  if (categorySlug) q.set("categorySlug", categorySlug);
  if (categoryId) q.set("categoryId", categoryId);
  return (await apiGet(`/posts?${q}`, ["posts"])) ?? { items: [], totalCount: 0, totalPages: 0, pageNumber: 1 };
}

export const getFeatured = async (kind) => (await apiGet(`/posts/featured/${kind}`, ["posts"])) ?? [];
export const getPostBySlug = (slug) => apiGet(`/posts/slug/${encodeURIComponent(slug)}`, ["posts"]);
export const getPostById = (id) => apiGet(`/posts/${encodeURIComponent(id)}`, ["posts"]);
export const getSitemapPosts = async () => (await apiGet("/posts/sitemap", ["posts"])) ?? [];
