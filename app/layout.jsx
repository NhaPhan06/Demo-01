// Original site CSS, bundled in the order the old index.html loaded it (then the app CSS, as Vite did),
// so the cascade — and the look — is unchanged. Dropped: owl/magnific/meanmenu/animate (no class used),
// local Font Awesome 5 (its webfonts were missing → 404s), lightbox2 + jQuery/Popper/Bootstrap JS (unused).
import "@/styles/legacy/1-fontawesome-6.css";
import "@/styles/legacy/2-bootstrap-4.4.1.css";
import "@/styles/legacy/3-main.css";
import "@/styles/legacy/4-responsive.css";
import "@/styles/legacy/5-w3.css";
import "@/styles/legacy/6-bootstrap-4.0.0.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "@/styles/index.css";
import "@/styles/headings.css";
import "@/styles/safari-compat.css";
import "@/styles/theme.css";
import { Be_Vietnam_Pro, Cormorant_Garamond } from "next/font/google";
import { getContent, SITE_URL } from "@/lib/api";

const serif = Cormorant_Garamond({ subsets: ["vietnamese", "latin"], weight: ["500", "600"], variable: "--serif" });
const sans = Be_Vietnam_Pro({ subsets: ["vietnamese", "latin"], weight: ["400", "600"], variable: "--sans" });

export async function generateMetadata() {
  const site = await getContent("site");
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: site.companyName, template: `%s | ${site.companyName}` },
    description: site.seoDescription,
    applicationName: site.companyName,
    openGraph: {
      type: "website",
      locale: "vi_VN",
      siteName: site.companyName,
      images: ["/assets/img/logo/lar-og.jpg"],
    },
    icons: { icon: "/assets/img/logo/lar-icon.png" },
    formatDetection: { telephone: false },
  };
}

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#181818" };

export default function RootLayout({ children }) {
  return (
    <html lang="vi" className={`${serif.variable} ${sans.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
