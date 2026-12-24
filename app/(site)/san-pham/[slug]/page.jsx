import { notFound } from "next/navigation";
import Background from "@/components/site/Background";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import ProductView from "@/components/site/ProductView";
import { getContent } from "@/lib/api";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 300;
export const generateStaticParams = async () => [];

async function load(params) {
  const { slug } = await params;
  const product = (await getContent("products")).items.find((p) => p.slug === slug);
  if (!product) notFound();
  return product;
}

export async function generateMetadata({ params }) {
  const p = await load(params);
  return pageMetadata({ title: p.name, description: `${p.name}, ${p.material}. ${p.description}`, path: `/san-pham/${p.slug}`, image: p.image });
}

export default async function ProductPage({ params }) {
  const [product, site] = await Promise.all([load(params), getContent("site")]);
  return (
    <>
      <Background pagename="Sản phẩm" as="p" />
      <Breadcrumbs items={[{ name: "Sản phẩm", href: "/san-pham" }, { name: product.name }]} />
      <ProductView key={product.slug} product={product} phone={site.phone} />
    </>
  );
}
