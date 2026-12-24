import Background from "@/components/site/Background";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import ProjectFilter from "@/components/site/ProjectFilter";
import { getCategories, getContent, getPosts } from "@/lib/api";
import { projectMenu } from "@/lib/categories";
import { pageMetadata } from "@/lib/seo";
import "@/styles/site/ProjectType.css";

export const revalidate = 300;

export async function generateMetadata() {
  const site = await getContent("site");
  return pageMetadata({ title: "Dự án", description: `Các dự án thiết kế và thi công của ${site.companyName}.`, path: "/du-an" });
}

// All projects, with the same entries as the menu dropdown as filters.
export default async function ProjectsPage() {
  const [categories, { items }] = await Promise.all([getCategories(), getPosts({ kind: "project", pageSize: 100 })]);
  return (
    <div className="project-type">
      <Background pagename="Dự án" />
      <Breadcrumbs items={[{ name: "Dự án" }]} />
      <ProjectFilter categories={projectMenu(categories)} initialProjects={items} />
    </div>
  );
}
