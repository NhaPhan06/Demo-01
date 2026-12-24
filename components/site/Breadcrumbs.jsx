import Link from "next/link";
import { SITE_URL } from "@/lib/api";
import JsonLd from "./JsonLd";

// Visible trail + BreadcrumbList schema. items: [{ name, href? }] (last item = current page).
export default function Breadcrumbs({ items }) {
  const all = [{ name: "Trang chủ", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="container" style={{ padding: "16px 15px 0", fontSize: 14 }}>
        <ol style={{ listStyle: "none", display: "flex", flexWrap: "wrap", gap: 6, margin: 0, padding: 0, color: "#555" }}>
          {all.map((item, i) => (
            <li key={i} style={{ display: "flex", gap: 6 }}>
              {i > 0 && <span aria-hidden="true">›</span>}
              {item.href && i < all.length - 1 ? (
                <Link href={item.href} style={{ color: "#1a1a1a" }}>{item.name}</Link>
              ) : (
                <span aria-current={i === all.length - 1 ? "page" : undefined}>{item.name}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.name,
            ...(item.href ? { item: `${SITE_URL}${item.href}` } : {}),
          })),
        }}
      />
    </>
  );
}
