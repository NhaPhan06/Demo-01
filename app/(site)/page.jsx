import { preload } from "react-dom";
import HomeView from "@/components/site/HomeView";
import { imgProps } from "@/lib/img";
import { safeUrl } from "@/lib/content";
import JsonLd from "@/components/site/JsonLd";
import { getContent, getFeatured, SITE_URL } from "@/lib/api";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 300;

export async function generateMetadata() {
  const [site, home] = await Promise.all([getContent("site"), getContent("home")]);
  return pageMetadata({
    title: `${site.companyName} – ${home.seoTitle}`,
    absoluteTitle: true,
    description: home.seoDescription || site.seoDescription,
    path: "/",
    image: home.slides[0]?.image,
  });
}

export default async function HomePage() {
  const [site, home, projects, posts] = await Promise.all([
    getContent("site"),
    getContent("home"),
    getFeatured("project"),
    getFeatured("post"),
  ]);
  // LCP = first carousel slide: start downloading it in <head>, in parallel with the CSS.
  const hero = imgProps(safeUrl(home.slides[0]?.image), { width: 1920, sizes: "100vw" });
  if (hero.src) preload(hero.src, { as: "image", imageSrcSet: hero.srcSet, imageSizes: hero.sizes, fetchPriority: "high" });

  return (
    <>
      <HomeView content={home} companyName={site.companyName} projectData={projects} postData={posts} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: site.companyName, url: SITE_URL, inLanguage: "vi-VN" }} />
    </>
  );
}
