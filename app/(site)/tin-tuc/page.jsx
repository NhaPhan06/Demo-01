import Background from "@/components/site/Background";
import NewsList from "@/components/site/NewsList";
import { getContent, getPosts } from "@/lib/api";
import { pageMetadata } from "@/lib/seo";
import "@/styles/site/Media.css";

const PAGE_SIZE = 6;
const pageOf = (sp) => Math.max(1, Number.parseInt(sp?.trang, 10) || 1);

export async function generateMetadata({ searchParams }) {
  const page = pageOf(await searchParams);
  const site = await getContent("site");
  return pageMetadata({
    title: page > 1 ? `Tin tức – Trang ${page}` : "Tin tức",
    description: `Tin tức, bài viết và cập nhật mới nhất từ ${site.companyName}.`,
    path: page > 1 ? `/tin-tuc?trang=${page}` : "/tin-tuc",
  });
}

export default async function NewsPage({ searchParams }) {
  const page = pageOf(await searchParams);
  const data = await getPosts({ kind: "post", pageNumber: page, pageSize: PAGE_SIZE });
  return (
    <div className="media">
      <Background pagename="Tin tức" />
      {data.items.length === 0 && <p className="text-center" style={{ padding: "5vh 0" }}>Chưa có bài viết.</p>}
      <NewsList key={page} initial={data} pageSize={PAGE_SIZE} />
    </div>
  );
}
