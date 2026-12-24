import Link from "next/link";
import { notFound } from "next/navigation";
import Background from "@/components/site/Background";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import ProjectList from "@/components/site/ProjectList";
import { getCategories, getContent, getPosts } from "@/lib/api";
import { findGroup } from "@/lib/categories";
import { pageMetadata } from "@/lib/seo";
import "@/styles/site/Project.css";

export const revalidate = 300;
// Pages are rendered on first request, then cached (ISR) and refreshed by admin saves.
export const generateStaticParams = async () => [];

// Project groups (Thiết Kế, Thi Công, or any group the admin creates under "Project").
async function load(params) {
  const { group: slug } = await params;
  const group = findGroup(await getCategories(), slug);
  if (!group) notFound();
  return group;
}

export async function generateMetadata({ params }) {
  const group = await load(params);
  const site = await getContent("site");
  const types = group.children.map((c) => c.name.toLowerCase()).join(", ");
  return pageMetadata({
    title: `${group.name} – Dự án`,
    description: group.description || `Dự án ${group.name.toLowerCase()} ${types ? `(${types}) ` : ""}của ${site.companyName}.`,
    path: `/${group.slug}`,
    image: group.imageUrl,
  });
}

export default async function GroupPage({ params }) {
  const group = await load(params);
  const { items } = await getPosts({ categorySlug: group.slug, pageSize: 100 });
  return (
    <div className="project">
      <Background pagename={group.name} />
      <Breadcrumbs items={[{ name: group.name }]} />

      <div className="container">
        <div className="project-type row justify-content-center">
          {group.children.map((item) => (
            <div className="col-lg-3 col-md-6 mb-4 mb-md-5" key={item.categoryId}>
              <Link href={`/${group.slug}/${item.slug}`} style={{ textDecoration: "none", color: "black" }}>
                <div className="list-box d-flex">
                  <div className="list-icon">
                    <i className={item.icon || "fas fa-pencil-ruler"} aria-hidden="true"></i>
                  </div>
                  <div className="content">
                    <div className="list-title">
                      <h3>{item.name}</h3>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {items.length > 0 ? <ProjectList projects={items} /> : <p className="text-center">Đang cập nhật dự án.</p>}
    </div>
  );
}
