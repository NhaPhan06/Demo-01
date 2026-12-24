import Link from "next/link";
import Background from "@/components/site/Background";
import ProductGrid from "@/components/site/ProductGrid";
import { getContent } from "@/lib/api";
import { pageMetadata } from "@/lib/seo";
import "@/styles/site/HomeNew.css";
import "@/styles/site/Product.css";

export const revalidate = 300;

export async function generateMetadata() {
  const [site, c] = await Promise.all([getContent("site"), getContent("products")]);
  return pageMetadata({ title: "Sản phẩm nội thất", description: c.seoDescription || `Nội thất đặt chế tác theo kích thước của ${site.companyName}.`, path: "/san-pham", image: c.items[0]?.image });
}

export default async function ProductsPage() {
  const c = await getContent("products");
  return (
    <div className="hx">
      <Background pagename="Sản phẩm" />
      <section className="pr-intro"><h2>{c.introTitle}</h2><p>{c.introText}</p></section>
      <ProductGrid items={c.items} />
      <section className="pr-factory">
        <h2>Tất cả được làm tại nhà máy của chúng tôi</h2>
        <Link className="hx-link" href="/nha-may">Xem nhà máy</Link>
      </section>
    </div>
  );
}
