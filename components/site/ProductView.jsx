"use client";
import { useRef, useState } from "react";
import DimensionDrawing from "./DimensionDrawing";
import QuoteDrawer from "./QuoteDrawer";
import "@/styles/site/HomeNew.css";
import "@/styles/site/Product.css";
import { safeUrl } from "@/lib/content";
import { imgProps } from "@/lib/img";

const QUOTE = "Yêu cầu báo giá & Tư vấn vật liệu";
const CAD = "Nhận file 3D / CAD";

export default function ProductView({ product: p, phone }) {
  const options = p.options ?? [];
  const groups = [...new Set(options.map((o) => o.group))];
  const [picked, setPicked] = useState(() => Object.fromEntries(groups.map((g) => [g, options.find((o) => o.group === g)])));
  const [topic, setTopic] = useState(null);
  const drawer = useRef(null);
  const open = (t) => { setTopic(t); drawer.current.showModal(); };
  const choice = groups.length ? groups.map((g) => picked[g].name).join(" & ") : p.material;
  const cad = safeUrl(p.cadUrl);
  const img = { width: 1200, ratio: 1, sizes: "(max-width: 900px) 100vw, 55vw" };

  return (
    <article className="hx pr">
      <div className="pr-photos">
        {/* A material photo sits on top of the main one: a full photo replaces it, a cut-out PNG tints only its part. */}
        <div className="pr-main">
          <img {...imgProps(safeUrl(p.image), img)} alt={`${p.name}, ${choice}`} />
          {options.filter((o) => safeUrl(o.image)).map((o) => (
            <img key={o.name} {...imgProps(safeUrl(o.image), img)} alt="" className={picked[o.group] === o ? "on" : ""} />
          ))}
        </div>
        {p.image2 && <img {...imgProps(safeUrl(p.image2), img)} alt={`${p.name}, góc khác`} loading="lazy" />}
      </div>

      <div className="pr-info">
        <h1>{p.name}</h1>
        <p className="pr-choice" aria-live="polite">{choice}</p>
        <p>{p.description}</p>
        <DimensionDrawing kind={p.kind} width={p.width} depth={p.depth} height={p.height} wood={picked["Gỗ"]?.color ?? "#efece6"} cover={picked["Bọc"]?.color ?? "#fbfaf7"} />
        {groups.map((g) => (
          <fieldset key={g}>
            <legend>{g}: {picked[g].name}</legend>
            {options.filter((o) => o.group === g).map((o) => (
              <label key={o.name} title={o.name}>
                <input type="radio" name={g} className="sr-only" checked={picked[g] === o} onChange={() => setPicked({ ...picked, [g]: o })} />
                <i style={{ background: o.color }} /><span className="sr-only">{o.name}</span>
              </label>
            ))}
          </fieldset>
        ))}
        <div className="pr-actions">
          <button type="button" className="hx-btn" onClick={() => open(QUOTE)}>{QUOTE}</button>
          {cad ? <a className="hx-link" href={cad} download>Tải file 3D / CAD</a> : <button type="button" className="hx-link" onClick={() => open(CAD)}>{CAD}</button>}
        </div>
      </div>
      <QuoteDrawer ref={drawer} product={p.name} choice={choice} topic={topic} phone={phone} onClose={() => setTopic(null)} />
    </article>
  );
}
