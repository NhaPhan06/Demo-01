import { ViewTransition } from "react";
import SmoothScroll from "@/components/site/SmoothScroll";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import FloatingIcons from "@/components/site/FloatingIcons";
import JsonLd from "@/components/site/JsonLd";
import { getCategories, getContent, SITE_URL } from "@/lib/api";
import { categoryPath, projectMenu } from "@/lib/categories";
import { safeUrl } from "@/lib/content";

export default async function SiteLayout({ children }) {
  const [site, categories] = await Promise.all([getContent("site"), getCategories()]);
  const projectLinks = projectMenu(categories).map((c) => [categoryPath(categories, c), c.name]);
  const office = site.offices[0];
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-[2000] focus:bg-white focus:p-2">
        Bỏ qua đến nội dung chính
      </a>
      <Header projectLinks={projectLinks} site={site} />
      <main id="main"><ViewTransition default="page">{children}</ViewTransition></main>
      <SmoothScroll />
      <FloatingIcons site={site} />
      <Footer site={site} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HomeAndConstructionBusiness",
          "@id": `${SITE_URL}/#organization`,
          name: site.companyName,
          url: SITE_URL,
          logo: `${SITE_URL}/assets/img/logo/lar-fullsize.png`,
          image: `${SITE_URL}/assets/img/logo/lar-fullsize.png`,
          description: site.seoDescription,
          telephone: site.phone,
          email: site.email,
          ...(office?.address ? { address: { "@type": "PostalAddress", streetAddress: office.address, addressCountry: "VN" } } : {}),
          sameAs: ["facebookUrl", "instagramUrl", "youtubeUrl", "tiktokUrl"].map((k) => safeUrl(site[k])).filter(Boolean),
        }}
      />
    </>
  );
}
