import "@/styles/site/Footer.css";
import { mapsEmbed, safeUrl } from "@/lib/content";

const socials = [
  ["facebookUrl", "Facebook"],
  ["instagramUrl", "Instagram"],
  ["youtubeUrl", "YouTube"],
  ["tiktokUrl", "TikTok"],
];

export default function Footer({ site }) {
  const map = mapsEmbed(site.mapEmbedUrl);
  const links = socials.filter(([key]) => safeUrl(site[key]));
  return (
    <footer className="site-footer">
      <div className="site-footer-info">
        <div>
          <h2>Liên hệ</h2>
          <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
        {site.offices.map((office, i) => (
          <address key={i}>
            <h2>{office.title}</h2>
            <span>{office.address || "Đang cập nhật địa chỉ"}</span>
            {office.phone && office.phone !== site.phone && <a href={`tel:${office.phone.replace(/\s/g, "")}`}>{office.phone}</a>}
            {office.email && office.email !== site.email && <a href={`mailto:${office.email}`}>{office.email}</a>}
          </address>
        ))}
        {links.length > 0 && (
          <div>
            <h2>Theo dõi</h2>
            {links.map(([key, label]) => <a key={key} href={safeUrl(site[key])} target="_blank" rel="noopener noreferrer">{label}</a>)}
          </div>
        )}
        {map && <iframe src={map} title={`Bản đồ ${site.companyName}`} height="220" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />}
      </div>
      {/* textLength makes the name span the full width whatever the font */}
      <svg viewBox="0 0 1000 128" aria-hidden="true"><text x="0" y="118" textLength="1000" lengthAdjust="spacing">LARCONCEPT</text></svg>
    </footer>
  );
}
