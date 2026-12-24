import AboutView from "@/components/site/AboutView";
import { getContent } from "@/lib/api";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 300;

export async function generateMetadata() {
  const [site, about] = await Promise.all([getContent("site"), getContent("about")]);
  return pageMetadata({
    title: "Giới thiệu",
    description: about.seoDescription || `Giới thiệu ${site.companyName}: dịch vụ, mục tiêu và đội ngũ kiến trúc sư.`,
    path: "/gioi-thieu",
    image: about.introImage,
  });
}

export default async function AboutPage() {
  const [site, about] = await Promise.all([getContent("site"), getContent("about")]);
  return <AboutView content={about} companyName={site.companyName} />;
}
