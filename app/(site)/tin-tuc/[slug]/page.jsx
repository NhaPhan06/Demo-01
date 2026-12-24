import { notFound, permanentRedirect } from "next/navigation";
import Background from "@/components/site/Background";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import JsonLd from "@/components/site/JsonLd";
import { getContent, getPostBySlug, SITE_URL } from "@/lib/api";
import { absoluteUrl, DEFAULT_OG_IMAGE, pageMetadata, postDescription } from "@/lib/seo";
import "@/styles/site/MediaDetail.css";

export const revalidate = 300;
// Pages are rendered on first request, then cached (ISR) and refreshed by admin saves.
export const generateStaticParams = async () => [];

async function load(params) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();
  if (post.kind !== "post") permanentRedirect(`/du-an/${post.slug}`);
  return post;
}

export async function generateMetadata({ params }) {
  const [post, site] = await Promise.all([load(params), getContent("site")]);
  return pageMetadata({
    title: post.title,
    description: postDescription(post, site.companyName),
    path: `/tin-tuc/${post.slug}`,
    image: post.images[0],
    type: "article",
  });
}

export default async function NewsDetailPage({ params }) {
  const [post, site] = await Promise.all([load(params), getContent("site")]);
  return (
    <article className="media-detail">
      <Background pagename="Tin tức" as="p" />
      <Breadcrumbs items={[{ name: "Tin tức", href: "/tin-tuc" }, { name: post.title }]} />

      <div className="section-title">
        <h1 className="h3">{post.title}</h1>
        <time dateTime={post.createDate} className="sr-only">{new Date(post.createDate).toLocaleDateString("vi-VN")}</time>
      </div>

      <div className="container max-w-screen-xl justify-self-center">
        {/* description is sanitized by the API (Html.Clean) */}
        <div className="description quill-description  " dangerouslySetInnerHTML={{ __html: post.description }} />
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: post.title,
          description: postDescription(post, site.companyName),
          image: (post.images.length ? post.images : [DEFAULT_OG_IMAGE]).map(absoluteUrl),
          datePublished: post.createDate,
          dateModified: post.updateDate || post.createDate,
          mainEntityOfPage: `${SITE_URL}/tin-tuc/${post.slug}`,
          author: { "@type": "Organization", name: site.companyName, url: SITE_URL },
          publisher: { "@id": `${SITE_URL}/#organization` },
          inLanguage: "vi-VN",
        }}
      />
    </article>
  );
}
