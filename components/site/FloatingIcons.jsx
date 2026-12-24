import "@/styles/site/FloatingIcons.css";
import { safeUrl } from "@/lib/content";

export default function FloatingIcons({ site }) {
  return (
    <div className="floating-icons">
      {safeUrl(site.zaloUrl) && <a href={safeUrl(site.zaloUrl)} target="_blank" rel="noopener noreferrer" aria-label="Chat Zalo">
        <img src="/assets/img/icon/zalo.png" alt="" className="icon" width="50" height="50" loading="lazy" />
      </a>}
      {safeUrl(site.messengerUrl) && <a href={safeUrl(site.messengerUrl)} target="_blank" rel="noopener noreferrer" aria-label="Chat Messenger">
        <img src="/assets/img/icon/messenger.png" alt="" className="icon" width="50" height="50" loading="lazy" />
      </a>}
      <a href={`tel:${site.phone}`} aria-label={`Gọi ${site.phone}`}>
        <img src="/assets/img/icon/telephone.png" alt="" className="icon" width="50" height="50" loading="lazy" />
      </a>
    </div>
  );
}
