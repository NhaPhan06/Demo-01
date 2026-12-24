"use client";
import { useEffect, useRef, useState } from "react";

// Real screen sizes: the site uses vh units, so the iframe must have a realistic viewport height.
const DEVICES = { desktop: [1440, 1000], mobile: [390, 844] };

// The real public page in a scaled iframe beside the editor; `version` changes after each save to reload it.
export default function LivePreview({ path, version }) {
  const [device, setDevice] = useState("desktop");
  const boxRef = useRef(null);
  const [boxWidth, setBoxWidth] = useState(600);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setBoxWidth(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const [width, height] = DEVICES[device];
  const scale = Math.min(1, boxWidth / width);

  return (
    <div className="bg-white rounded-xl shadow-sm p-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-semibold">Xem trước <span className="font-normal text-zinc-500">(cập nhật sau khi Lưu · cuộn trong khung)</span></span>
        <div className="flex gap-1" role="group" aria-label="Thiết bị">
          {Object.keys(DEVICES).map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={device === d}
              onClick={() => setDevice(d)}
              className={`text-xs rounded px-2 py-1 border ${device === d ? "bg-teal-700 text-white border-teal-700" : "bg-white border-zinc-300"}`}
            >
              {d === "desktop" ? "Desktop" : "Mobile"}
            </button>
          ))}
        </div>
      </div>
      <div ref={boxRef} className="overflow-hidden rounded border bg-zinc-50 flex justify-center" style={{ height: height * scale }}>
        <iframe
          key={`${version}-${device}`}
          src={`${path}${path.includes("?") ? "&" : "?"}preview=${version}`}
          title="Xem trước trang"
          style={{ width, height, flexShrink: 0, transform: `scale(${scale})`, transformOrigin: "top center", border: 0, display: "block" }}
        />
      </div>
    </div>
  );
}
