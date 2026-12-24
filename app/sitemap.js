import { getCategories, getContent, getSitemapPosts, SITE_URL } from "@/lib/api";
import { categoryPath, postPath, projectGroups } from "@/lib/categories";

export const revalidate = 3600;

export default async function sitemap() {
  const [categories, posts, products] = await Promise.all([getCategories(), getSitemapPosts(), getContent("products")]);
  const url = (path) => `${SITE_URL}${path}`;

  const staticPages = [
    ["/", 1.0, "weekly"],
    ["/du-an", 0.8, "weekly"],
    ["/san-pham", 0.8, "weekly"],
    ...products.items.map((p) => [`/san-pham/${p.slug}`, 0.7, "monthly"]),
    ["/gioi-thieu", 0.7, "monthly"],
    ["/san-xuat", 0.7, "monthly"],
    ["/tin-tuc", 0.8, "daily"],
    ["/lien-he", 0.6, "yearly"],
  ].map(([path, priority, changeFrequency]) => ({ url: url(path), priority, changeFrequency }));

  const categoryPages = projectGroups(categories).flatMap((group) => [
    { url: url(categoryPath(categories, group)), priority: 0.8, changeFrequency: "weekly" },
    ...group.children.map((type) => ({ url: url(categoryPath(categories, type)), priority: 0.7, changeFrequency: "weekly" })),
  ]);

  const postPages = posts.map((p) => ({
    url: url(postPath(p)),
    lastModified: new Date(p.updatedAt),
    priority: p.kind === "project" ? 0.7 : 0.6,
    changeFrequency: "monthly",
  }));

  return [...staticPages, ...categoryPages, ...postPages];
}
