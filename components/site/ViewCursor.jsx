"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// A ring that trails the real pointer and says "Xem" over [data-view]. Mouse only; the native cursor stays.
export default function ViewCursor() {
  const [state, setState] = useState("off"); // off | dot | view
  const x = useMotionValue(0), y = useMotionValue(0);
  const spring = { stiffness: 420, damping: 38, mass: 0.6 };
  const sx = useSpring(x, spring), sy = useSpring(y, spring);
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e) => {
      x.set(e.clientX); y.set(e.clientY);
      over(e.target);
    };
    const over = (el) => setState(el?.closest?.("[data-view]") ? "view" : "dot");
    // the page can move under a still pointer
    const scroll = () => setState((s) => (s === "off" ? s : document.elementFromPoint(x.get(), y.get())?.closest("[data-view]") ? "view" : "dot"));
    const leave = () => setState("off");
    addEventListener("pointermove", move, { passive: true });
    addEventListener("scroll", scroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => { removeEventListener("pointermove", move); removeEventListener("scroll", scroll); document.documentElement.removeEventListener("pointerleave", leave); };
  }, [x, y]);
  return <motion.div className={`view-cursor ${state}`} style={{ x: sx, y: sy }} aria-hidden="true"><span>Xem</span></motion.div>;
}
