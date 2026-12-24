"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { MotionConfig, useMotionValueEvent, useScroll } from "framer-motion";
import Background from "./Background";
import { Lines, Reveal, two } from "./Motion";
import "@/styles/site/HomeNew.css";
import "@/styles/site/ProductionNew.css";
import { safeUrl } from "@/lib/content";
import { blurBg, imgProps } from "@/lib/img";

// The steps scroll past on the left while the picture stays pinned and follows the step at mid-screen.
function Steps({ steps }) {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(steps.length - 1, Math.floor(v * steps.length))));
  return (
    <section className="pd-steps">
      <ol ref={ref}>
        {steps.map((s, i) => (
          <li key={i} className={i === active ? "on" : ""}>
            <small>{two(i + 1)}</small>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </li>
        ))}
      </ol>
      <div className="pd-stage" aria-hidden="true">
        {steps.map((s, i) => (
          <img key={i} {...imgProps(safeUrl(s.image), { width: 1200, sizes: "(max-width: 800px) 100vw, 50vw" })} alt="" className={i === active ? "on" : ""} loading="lazy" />
        ))}
      </div>
    </section>
  );
}

export default function ProductionView({ content: c }) {
  return (
    <MotionConfig reducedMotion="user"><div className="hx pd">
      <Background pagename="Nhà máy" />
      <section className="pd-intro">
        <Lines>{c.introTitle}</Lines>
        <Reveal><p>{c.introText}</p></Reveal>
      </section>
      <section className="pd-grid" aria-label="Vật liệu và chi tiết">
        {c.materials.map((m, i) => (
          <figure key={i} style={blurBg(safeUrl(m.image))}>
            <img {...imgProps(safeUrl(m.image), { width: 1200, sizes: "(max-width: 800px) 100vw, 58vw" })} alt={m.title} loading="lazy" />
            <figcaption>{m.spec}</figcaption>
          </figure>
        ))}
      </section>
      <Reveal className="pd-head"><h2>Từ bản vẽ ra thực tế</h2></Reveal>
      <Steps steps={c.process} />
      <dl className="pd-specs">
        {c.specs.map((s, i) => <div key={i}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}
      </dl>
      <div className="pd-more"><Link className="hx-link" href="/san-pham">Xem sản phẩm của xưởng</Link></div>
    </div></MotionConfig>
  );
}
