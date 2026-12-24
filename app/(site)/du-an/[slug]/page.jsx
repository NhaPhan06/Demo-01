import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import Background from "@/components/site/Background";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import JsonLd from "@/components/site/JsonLd";
import Hotspots from "@/components/site/Hotspots";
import Gallery from "@/components/site/Gallery";
import { getCategories, getContent, getPostBySlug, getPosts, SITE_URL } from "@/lib/api";
import { categoryPath } from "@/lib/categories";
import { imgProps } from "@/lib/img";
import { projectLine } from "@/lib/projectLine";
import { absoluteUrl, DEFAULT_OG_IMAGE, pageMetadata, postDescription } from "@/lib/seo";
import "@/styles/site/ProjectDetail.css";

export const revalidate = 300;
// Pages are rendered on first request, then cached (ISR) and refreshed by admin saves.
export const generateStaticParams = async () => [];

async function load(params) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();
  if (post.kind !== "project") permanentRedirect(`/tin-tuc/${post.slug}`);
  return post;
}

export async function generateMetadata({ params }) {
  const [post, site] = await Promise.all([load(params), getContent("site")]);
  return pageMetadata({
    title: post.title,
    description: postDescription(post, site.companyName),
    path: `/du-an/${post.slug}`,
    image: post.images[0],
    type: "article",
  });
}

export default async function ProjectDetailPage({ params }) {
  const [project, categories, site, products, { items: all }] = await Promise.all([load(params), getCategories(), getContent("site"), getContent("products"), getPosts({ kind: "project", pageSize: 100 })]);
  // Breadcrumbs from the API are names/slugs root→leaf; map them to the public category URLs.
  const crumbs = project.breadcrumbs
    .map((b) => categories.find((c) => c.slug === b.slug))
    .filter(Boolean)
    .slice(0, 2)
    .map((c) => ({ name: c.name, href: categoryPath(categories, c) }));

  const next = all[(all.findIndex((p) => p.slug === project.slug) + 1) % all.length];
  const facts = [["Hạng mục", project.categoryName], ["Diện tích", project.area], ["Địa điểm", project.location], ["Hoàn thành", project.year]].filter(([, v]) => v);

  return (
    <article className="project-detail">
      <Background pagename="Dự án" as="p" />
      <Breadcrumbs items={[...crumbs, { name: project.title }]} />

      <div className="section-title">
        <h1 className="h2">{project.title}</h1>
      </div>

      <dl className="pd-facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>

      {/* description is sanitized by the API (Html.Clean) */}
      <div className="description quill-description" dangerouslySetInnerHTML={{ __html: project.description }} />

      <Hotspots images={project.images} spots={products.hotspots} products={products.items} />

      <Gallery images={project.images} title={project.title} />

      {next && next.slug !== project.slug && (
        <Link className="pd-next" href={`/du-an/${next.slug}`}>
          <img {...imgProps(next.images || "/assets/img/background/project.jpg", { width: 1920, sizes: "100vw" })} alt="" loading="lazy" />
          <span>Dự án tiếp theo</span>
          <h2>{next.title}</h2>
          <p>{projectLine(next)}</p>
        </Link>
      )}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: postDescription(project, site.companyName),
          image: (project.images.length ? project.images : [DEFAULT_OG_IMAGE]).map(absoluteUrl),
          dateCreated: project.createDate,
          dateModified: project.updateDate || project.createDate,
          url: `${SITE_URL}/du-an/${project.slug}`,
          genre: project.categoryName,
          creator: { "@type": "Organization", name: site.companyName, url: SITE_URL },
          inLanguage: "vi-VN",
        }}
      />
    </article>
  );
}
