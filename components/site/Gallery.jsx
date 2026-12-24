"use client";
import { useRef, useState } from "react";
import "@/styles/site/Gallery.css";
import { imgProps } from "@/lib/img";

// Photo grid + full-screen viewer. Native <dialog>: sits above the header, traps focus, closes on Esc.
export default function Gallery({ images, title }) {
  const [index, setIndex] = useState(null);
  const viewer = useRef(null);
  const startX = useRef(null);
  const go = (step) => setIndex((i) => (i + step + images.length) % images.length);
  const close = () => viewer.current.close();
  const many = images.length > 1;

  return (
    <>
      <div className="gl-grid">
        {images.map((src, i) => (
          <button type="button" key={i} aria-label={`Xem ảnh ${i + 1}`} onClick={() => { setIndex(i); viewer.current.showModal(); }}>
            <img {...imgProps(src, { width: 828, ratio: 0.75, sizes: "(max-width: 768px) 100vw, 33vw" })} alt={`${title} – ảnh ${i + 1}`} loading="lazy" />
          </button>
        ))}
      </div>

      <dialog
        ref={viewer}
        className="gl-viewer"
        aria-label={`Ảnh ${title}`}
        data-lenis-prevent
        onClose={() => setIndex(null)}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
      >
        {index !== null && <>
        <p aria-live="polite">{index + 1} / {images.length}</p>
        <button type="button" className="gl-close" aria-label="Đóng" onClick={close}>×</button>
        <div
          className="gl-stage"
          onClick={(e) => e.target === e.currentTarget && close()}
          onPointerDown={(e) => { startX.current = e.clientX; }}
          onPointerUp={(e) => {
            const dx = e.clientX - (startX.current ?? e.clientX);
            startX.current = null;
            if (many && Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          }}
        >
          <img key={index} {...imgProps(images[index], { width: 1920, sizes: "100vw" })} alt={`${title} – ảnh ${index + 1}`} draggable={false} />
        </div>
        {many && (
          <>
            <button type="button" className="gl-prev" aria-label="Ảnh trước" onClick={() => go(-1)}>‹</button>
            <button type="button" className="gl-next" aria-label="Ảnh sau" onClick={() => go(1)}>›</button>
            <div className="gl-thumbs">
              {images.map((src, i) => (
                <button type="button" key={i} aria-label={`Ảnh ${i + 1}`} aria-current={i === index} onClick={() => setIndex(i)}>
                  <img {...imgProps(src, { width: 128, sizes: "84px" })} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          </>
        )}
        </>}
      </dialog>
    </>
  );
}
