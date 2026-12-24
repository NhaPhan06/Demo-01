"use client";
import { useRef, useState } from "react";
import { motion, MotionConfig, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Founder from "./Founder";
import Background from "./Background";
import { Lines, Reveal, two } from "./Motion";
import "@/styles/site/HomeNew.css";
import "@/styles/site/AboutNew.css";
import { safeUrl } from "@/lib/content";
import { imgProps } from "@/lib/img";

function Collage({ big, small }) {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const slow = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [30, -30]);
  const fast = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [130, -130]);
  return (
    <div className="ab-collage" ref={ref}>
      <motion.img style={{ y: slow }} {...imgProps(safeUrl(big), { width: 1920, sizes: "(max-width: 800px) 100vw, 66vw" })} alt="Kiến trúc sư làm việc trên bản vẽ và mẫu màu" />
      <motion.img style={{ y: fast }} {...imgProps(safeUrl(small), { width: 1080, sizes: "(max-width: 800px) 60vw, 34vw" })} alt="Góc nội thất hoàn thiện" />
    </div>
  );
}

function Values({ items }) {
  const [active, setActive] = useState(0);
  return (
    <ul className="ab-values">
      {items.map((v, i) => (
        <li key={i} className={i === active ? "on" : ""} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}>
          <h3>
            <button type="button" aria-expanded={i === active} onClick={() => setActive(i)}><small>{two(i + 1)}</small> {v.title}</button>
          </h3>
          <div><p>{v.text}</p></div>
        </li>
      ))}
    </ul>
  );
}

const Person = ({ image, name, position, text }) => (
  <figure>
    <img {...imgProps(safeUrl(image), { width: 750, ratio: 1.25, sizes: "(max-width: 800px) 100vw, 33vw" })} alt={name} loading="lazy" />
    <figcaption><h3>{name}</h3><p>{position}</p>{text && <p>{text}</p>}</figcaption>
  </figure>
);

export default function AboutView({ content: c }) {
  return (
    <MotionConfig reducedMotion="user"><div className="hx ab">
      <Background pagename="Giới thiệu" />
      <Founder c={c} />
      <section className="ab-intro">
        <Lines>{c.introTitle}</Lines>
        <Collage big={c.introImage} small={c.introImage2} />
        <Reveal className="ab-text"><p>{c.introText}</p></Reveal>
      </section>
      {c.values.length > 0 && <Values items={c.values} />}
      {c.team.length > 0 && (
        <section className="ab-people">
          <Reveal><h2>Đội ngũ</h2></Reveal>
          <div>{c.team.map((m, i) => <Person key={i} image={m.image} name={m.name} position={m.position} text={m.description} />)}</div>
        </section>
      )}
    </div></MotionConfig>
  );
}
