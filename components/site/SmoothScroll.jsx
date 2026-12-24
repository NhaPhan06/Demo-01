"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export default function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // `prevent`: the photo viewer locks the page by putting overflow-hidden on <body>
    const lenis = new Lenis({ autoRaf: true, stopInertiaOnNavigate: true, anchors: { offset: -60 }, prevent: () => document.body.classList.contains("overflow-hidden") });
    return () => lenis.destroy();
  }, []);
  return null;
}
