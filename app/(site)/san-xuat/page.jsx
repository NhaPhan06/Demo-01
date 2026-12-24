import ProductionView from "@/components/site/ProductionView";
import { getContent } from "@/lib/api";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 300;

export async function generateMetadata() {
  const [site, production] = await Promise.all([getContent("site"), getContent("production")]);
  return pageMetadata({
    title: "Nhà máy nội thất",
    description: production.seoDescription || `Quy trình sản xuất và sản phẩm nội thất của ${site.companyName}.`,
    path: "/san-xuat",
    image: production.materials[0]?.image,
  });
}

export default async function ProductionPage() {
  return <ProductionView content={await getContent("production")} />;
}
