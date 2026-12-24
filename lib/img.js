import { getImageProps } from "next/image";

const OPTIMIZABLE = /^(\/(?!\/)|https:\/\/firebasestorage\.googleapis\.com\/)/;

// Responsive WebP through Next's image optimizer, returned as plain <img> attributes so the
// original markup and CSS stay untouched. Unknown hosts are served as-is.
export function imgProps(src, { width = 1200, ratio = 0.66, sizes = "100vw", quality = 75 } = {}) {
  if (!src || !OPTIMIZABLE.test(src) || src.endsWith(".svg")) return { src };
  const { props } = getImageProps({ src, alt: "", width, height: Math.round(width * ratio), sizes, quality });
  return { src: props.src, srcSet: props.srcSet, sizes: props.sizes };
}

// Same, for CSS background-image (no srcset): one optimized URL at the given width,
// which must be one of Next's default deviceSizes.
const WIDTHS = [640, 750, 828, 1080, 1200, 1920, 2048, 3840];
export function bgUrl(src, width = 1080) {
  if (!src || !OPTIMIZABLE.test(src) || src.endsWith(".svg")) return src;
  const w = WIDTHS.find((x) => x >= width) ?? 3840;
  return `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=75`;
}

// 32px version, stretched by CSS as a soft placeholder while the real picture downloads.
export const blurBg = (src) =>
  src && OPTIMIZABLE.test(src) && !src.endsWith(".svg") ? { backgroundImage: `url(/_next/image?url=${encodeURIComponent(src)}&w=32&q=75)` } : undefined;
