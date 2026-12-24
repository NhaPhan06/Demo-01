import { notFound } from "next/navigation";
import Background from "@/components/site/Background";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import ProjectFilter from "@/components/site/ProjectFilter";
import { getCategories, getContent, getPosts } from "@/lib/api";
import { childrenOf, findGroup } from "@/lib/categories";
import { pageMetadata } from "@/lib/seo";
import "@/styles/site/ProjectType.css";

export const revalidate = 300;
// Pages are rendered on first request, then cached (ISR) and refreshed by admin saves.
export const generateStaticParams = async () => [];

async function load(params) {
  const { group: groupSlug, type: typeSlug } = await params;
  const categories = await getCategories();
  const group = findGroup(categories, groupSlug);
  const type = group?.children.find((c) => c.slug === typeSlug);
  if (!type) notFound();
  return { group, type, subcategories: childrenOf(categories, type.categoryId) };
}

export async function generateMetadata({ params }) {
  const { group, type } = await load(params);
  const site = await getContent("site");
  return pageMetadata({
    title: `${group.name} ${type.name}`,
    description: type.description || `Dự án ${group.name.toLowerCase()} ${type.name.toLowerCase()} tiêu biểu của ${site.companyName}.`,
    path: `/${group.slug}/${type.slug}`,
    image: type.imageUrl,
  });
}

export default async function ProjectTypePage({ params }) {
  const { group, type, subcategories } = await load(params);
  const { items } = await getPosts({ categorySlug: type.slug, pageSize: 100 });
  return (
    <div className="project-type">
      <Background pagename={type.name} />
      <Breadcrumbs items={[{ name: group.name, href: `/${group.slug}` }, { name: type.name }]} />
      {type.description && (
        <div className="section-title">
          <div className="description">{type.description}</div>
        </div>
      )}
      <ProjectFilter categories={subcategories} initialProjects={items} />
    </div>
  );
}
