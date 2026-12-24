import { SITE_URL } from "./api";

export const plainText = (html = "", max = 160) => {
  const text = html.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
  return text.length <= max ? text : text.slice(0, max - 1).trimEnd() + "…";
};

export const absoluteUrl = (path) => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${path}`);

// Shared metadata shape: canonical + Open Graph + Twitter for every page.
export const DEFAULT_OG_IMAGE = "/assets/img/logo/lar-og.jpg";

// Meta description for a post: its own SEO text, else the body if it is long enough to be useful,
// else a sentence built from title + category so Google never gets a 5-word snippet.
export function postDescription(post, companyName) {
  if (post.metaDescription) return post.metaDescription;
  const body = plainText(post.description);
  if (body.length >= 70) return body;
  const what = post.kind === "project" ? `Dự án ${post.categoryName.toLowerCase()}` : "Tin tức";
  return plainText(`${post.title} – ${what} của ${companyName}. ${body}`);
}

export function pageMetadata({ title, description, path, image, type = "website", absoluteTitle = false }) {
  const images = [{ url: absoluteUrl(image || DEFAULT_OG_IMAGE) }];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type, images },
    twitter: { card: image ? "summary_large_image" : "summary", title, description, images },
  };
}
