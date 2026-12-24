"use client";
import { useState } from "react";
import Link from "next/link";
import "@/styles/site/HomeNew.css";
import "@/styles/site/Product.css";
import { safeUrl } from "@/lib/content";
import { imgProps } from "@/lib/img";

const clamp = (v) => Math.min(97, Math.max(3, parseFloat(v) || 0));

// Project photos that have products pinned to them, uncropped so the pins stay on the furniture.
export default function Hotspots({ images, spots, products }) {
  const [open, setOpen] = useState(null);
  const pins = spots.map((s) => ({ ...s, item: products.find((p) => p.slug === s.product) })).filter((s) => s.item && images.includes(s.image));
  if (!pins.length) return null;
  return (
    <section className="hx hs" onKeyDown={(e) => e.key === "Escape" && setOpen(null)}>
      <h2>Nội thất trong công trình</h2>
      {images.filter((src) => pins.some((s) => s.image === src)).map((src) => (
        <div className="hs-photo" key={src}>
          <img {...imgProps(safeUrl(src), { width: 1920, sizes: "100vw" })} alt="Nội thất LAR Concept trong công trình" loading="lazy" onClick={() => setOpen(null)} />
          {pins.map((s, i) => s.image === src && (
            <div key={i} className={`hs-pin ${clamp(s.x) > 50 ? "left" : ""} ${clamp(s.y) > 50 ? "up" : ""} ${open === i ? "open" : ""}`} style={{ "--x": `${clamp(s.x)}%`, "--y": `${clamp(s.y)}%` }}>
              <button type="button" aria-label={s.item.name} aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} />
              {open === i && (
                <Link href={`/san-pham/${s.item.slug}`}>
                  <img {...imgProps(safeUrl(s.item.image), { width: 640, ratio: 1, sizes: "110px" })} alt="" />
                  <span><b>{s.item.name}</b>{s.item.material}<u>Xem sản phẩm</u></span>
                </Link>
              )}
            </div>
          ))}
        </div>
      ))}
      <ul className="hs-list">
        {[...new Map(pins.map((s) => [s.item.slug, s.item])).values()].map((p) => (
          <li key={p.slug}><Link href={`/san-pham/${p.slug}`}><b>{p.name}</b> {p.material}</Link></li>
        ))}
      </ul>
    </section>
  );
}
