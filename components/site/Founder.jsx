"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Lines, Reveal } from "./Motion";
import { safeUrl } from "@/lib/content";
import { imgProps } from "@/lib/img";

const EASE = [0.16, 1, 0.3, 1];

// Draws each stroke in turn, then fills the letters. A traced signature is a set of outlines, hence the fill.
function Signature({ path, box, name }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const strokes = path.match(/[Mm][^Mm]*/g) ?? [];
  const each = 2.4 / strokes.length;
  const wait = 0.9; // the quote above has finished rising
  return (
    <svg ref={ref} className="fd-sign" viewBox={box} role="img" aria-label={`Chữ ký ${name}`}>
      {strokes.map((d, i) => (
        <motion.path
          key={i} d={d} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={seen ? { pathLength: 1, opacity: 1 } : undefined}
          transition={{ pathLength: { delay: wait + i * each, duration: each * 1.8, ease: "easeInOut" }, opacity: { delay: wait + i * each, duration: 0.01 } }}
        />
      ))}
      <motion.path d={path} fill="currentColor" initial={{ opacity: 0 }} animate={seen ? { opacity: 1 } : undefined} transition={{ delay: wait + 2.3, duration: 0.7 }} />
    </svg>
  );
}

function Portrait({ src, name }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  return (
    <div className="fd-photo" ref={ref}>
      <motion.img
        {...imgProps(safeUrl(src), { width: 1200, ratio: 1.33, sizes: "(max-width: 800px) 100vw, 45vw" })} alt={`Chân dung ${name}`}
        initial={{ scale: 1.06 }} animate={seen ? { scale: 1.01 } : undefined} transition={{ duration: 1.8, ease: EASE }}
      />
      <motion.span className="fd-curtain" initial={{ x: "0%" }} animate={seen ? { x: "101%" } : undefined} transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }} />
    </div>
  );
}

export default function Founder({ c }) {
  return (
    <section className="fd">
      <div className="fd-top">
        <Portrait src={c.leaderImage} name={c.leaderName} />
        <figure>
          <blockquote><Lines>{`“${c.leaderQuote}”`}</Lines></blockquote>
          {c.leaderSignature && c.leaderSignatureBox && <Signature path={c.leaderSignature} box={c.leaderSignatureBox} name={c.leaderName} />}
          <figcaption><b>{c.leaderName}</b> — {c.leaderTitle}</figcaption>
        </figure>
      </div>
      <div className="fd-story">
        <Reveal><p>{c.leaderBio}</p></Reveal>
        <dl>{c.leaderStats.map((s, i) => <div key={i}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}</dl>
      </div>
    </section>
  );
}
