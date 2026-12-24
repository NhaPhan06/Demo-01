"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export const two = (n) => String(n).padStart(2, "0");

export const Reveal = (props) => (
  <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} {...props} />
);

// Heading whose lines rise from behind an invisible edge. Lines depend on the screen width, so they are
// read from the layout (words sharing an offsetTop) at the moment the heading comes into view.
export function Lines({ children, className = "" }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: "-80px" });
  const lineOf = () => {
    let line = -1, top = null;
    return [...ref.current.children].map((w) => (w.offsetTop !== top ? ((top = w.offsetTop), ++line) : line));
  };
  const lines = seen ? lineOf() : [];
  return (
    <h2 ref={ref} className={`hx-lines ${seen ? "on" : ""} ${className}`}>
      {children.split(/\s+/).flatMap((word, i) => [i ? " " : "", <span key={i}><span style={{ transitionDelay: `${(lines[i] ?? 0) * 0.13}s` }}>{word}</span></span>])}
    </h2>
  );
}
