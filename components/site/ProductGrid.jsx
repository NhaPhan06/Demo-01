"use client";
import { useState } from "react";
import Link from "next/link";
import { safeUrl } from "@/lib/content";
import { imgProps } from "@/lib/img";

const ORDER = ["Bàn", "Ghế", "Sofa", "Tủ & Kệ"];
const rank = (t) => (ORDER.indexOf(t) + 1 || 99);
const img = { width: 828, ratio: 1, sizes: "(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 33vw" };

export default function ProductGrid({ items }) {
  const [type, setType] = useState("Tất cả");
  const types = [...new Set(items.map((p) => p.type).filter(Boolean))].sort((a, b) => rank(a) - rank(b));
  return (
    <>
      <div className="pr-filter" role="group" aria-label="Lọc theo loại">
        {["Tất cả", ...types].map((t) => <button type="button" key={t} aria-pressed={t === type} onClick={() => setType(t)}>{t}</button>)}
      </div>
      <section className="pr-grid" aria-label="Danh sách sản phẩm">
        {items.filter((p) => type === "Tất cả" || p.type === type).map((p) => (
          <Link href={`/san-pham/${p.slug}`} key={p.slug}>
            <span className="pr-photo">
              <img {...imgProps(safeUrl(p.image), img)} alt={`${p.name}, ${p.material}`} loading="lazy" />
              {p.image2 && <img {...imgProps(safeUrl(p.image2), img)} alt={`${p.name}, góc khác`} loading="lazy" />}
            </span>
            <h3>{p.name}</h3>
            <p>{p.material}</p>
            <small>Đặt chế tác theo kích thước</small>
          </Link>
        ))}
      </section>
    </>
  );
}
