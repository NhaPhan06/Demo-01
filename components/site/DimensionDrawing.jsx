// Front and side elevation at true proportions, coloured with the chosen materials.
// Each part: [material, x, y, width, height, corner radius], as fractions of the view.
const legs = (y, w = 0.08) => [["wood", 0.05, y, w, 1 - y], ["wood", 0.95 - w, y, w, 1 - y]];
const SHAPES = {
  "ghế": {
    front: [...legs(0.58), ["cover", 0.14, 0, 0.72, 0.5, 0.3], ["wood", 0.03, 0.6, 0.94, 0.05], ["cover", 0, 0.51, 1, 0.09, 0.05]],
    side: [["wood", 0.03, 0.3, 0.08, 0.7], ["wood", 0.86, 0.58, 0.08, 0.42], ["cover", 0, 0, 0.16, 0.5, 0.08], ["wood", 0.03, 0.6, 0.94, 0.05], ["cover", 0.04, 0.51, 0.96, 0.09, 0.05]],
  },
  "bàn": { front: [["wood", 0.14, 0.06, 0.18, 0.94], ["wood", 0.68, 0.06, 0.18, 0.94], ["cover", 0, 0, 1, 0.07, 0.02]], side: [["wood", 0.24, 0.06, 0.52, 0.94], ["cover", 0, 0, 1, 0.07, 0.02]] },
  "sofa": {
    front: [...legs(0.9, 0.03), ["cover", 0.1, 0, 0.8, 0.6, 0.06], ["cover", 0.1, 0.48, 0.4, 0.44, 0.03], ["cover", 0.5, 0.48, 0.4, 0.44, 0.03], ["cover", 0, 0.24, 0.12, 0.7, 0.05], ["cover", 0.88, 0.24, 0.12, 0.7, 0.05]],
    side: [...legs(0.9, 0.05), ["cover", 0, 0, 0.32, 0.94, 0.08], ["cover", 0, 0.24, 1, 0.7, 0.08]],
  },
  "giường": {
    front: [...legs(0.8, 0.04), ["cover", 0, 0, 1, 0.7, 0.1], ["cover", 0.03, 0.42, 0.94, 0.3, 0.06], ["wood", 0, 0.7, 1, 0.14, 0.02]],
    side: [...legs(0.8, 0.04), ["cover", 0, 0, 0.07, 0.84, 0.03], ["cover", 0.05, 0.42, 0.95, 0.3, 0.05], ["wood", 0, 0.7, 1, 0.14, 0.02]],
  },
  "kệ": { front: [0, 0.25, 0.5, 0.75].map((x) => ["wood", x, 0, 0.25, 1]), side: [["wood", 0, 0, 1, 1]] },
  "tủ": { front: [...legs(0.3, 0.05), ["wood", 0, 0, 0.5, 0.3], ["wood", 0.5, 0, 0.5, 0.3]], side: [...legs(0.3, 0.1), ["wood", 0, 0, 1, 0.3]] },
};

export default function DimensionDrawing({ kind, width, depth, height, wood, cover }) {
  const [w, d, h] = [width, depth, height].map((v) => parseFloat(String(v).replace(",", ".")));
  const shape = SHAPES[String(kind).trim().toLowerCase()];
  if (!shape || !(w > 0 && d > 0 && h > 0)) return null;
  // everything around the furniture scales with it, so text looks the same for a stool and a bed
  const u = (w + d) / 100, pad = 13 * u, gap = 14 * u;
  const total = w + d + gap + pad * 1.6;
  const view = (parts, x, vw) => parts.map(([m, px, py, pw, ph, r = 0], i) => (
    <rect key={i} x={x + px * vw} y={py * h} width={pw * vw} height={ph * h} rx={r * Math.min(vw, h)} fill={m === "wood" ? wood : cover} />
  ));
  const across = (x, len, text) => (
    <g>
      <path d={`M${x} ${h + 6 * u}h${len}M${x} ${h + 4 * u}v${4 * u}M${x + len} ${h + 4 * u}v${4 * u}`} />
      <text x={x + len / 2} y={h + 12.5 * u} textAnchor="middle">{text}</text>
    </g>
  );
  return (
    <figure className="pr-drawing">
      <svg viewBox={`${-pad} ${-2 * u} ${total} ${h + 18 * u}`} role="img" aria-label={`Rộng ${w} cm, sâu ${d} cm, cao ${h} cm`} style={{ "--u": u }}>
        {view(shape.front, 0, w)}
        {view(shape.side, w + gap, d)}
        <path d={`M${-5 * u} 0v${h}M${-7 * u} 0h${4 * u}M${-7 * u} ${h}h${4 * u}`} />
        <text x={-8 * u} y={h / 2} textAnchor="middle" transform={`rotate(-90 ${-8 * u} ${h / 2})`}>{h}</text>
        {across(0, w, w)}
        {across(w + gap, d, d)}
      </svg>
      <figcaption>Rộng {w} × Sâu {d} × Cao {h} cm. Nhận làm theo kích thước riêng.</figcaption>
    </figure>
  );
}
