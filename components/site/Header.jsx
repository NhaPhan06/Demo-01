"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "@/styles/site/Header.css";

// NavLink equivalent: adds "active" like react-router did, so Header.css keeps working.
function NavItem({ href, children, onClick }) {
  const pathname = usePathname();
  const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link href={href} onClick={onClick} className={active ? "active" : undefined} aria-current={active ? "page" : undefined}>
      {children}
    </Link>
  );
}

const LINKS = [["/gioi-thieu", "Giới thiệu"], ["/du-an", "Dự án"], ["/san-pham", "Sản phẩm"], ["/nha-may", "Nhà máy"], ["/tin-tuc", "Tin tức"], ["/lien-he", "Liên hệ"]];

export default function Header({ projectLinks, site }) {
  const [isSticky, setIsSticky] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsSticky(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => setIsMenuOpen(false), [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e) => e.key === "Escape" && setIsMenuOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  const close = () => setIsMenuOpen(false);

  return (
    <header className={`header ${isSticky ? "sticky-header" : ""} ${isMenuOpen ? "menu-open" : ""}`}>
      <div className="wrapper">
        <Link href="/" aria-label="LAR Concept - Trang chủ">
          <img className="logo-nav" src="/assets/img/logo/lar-nav-color.png" alt="LAR Concept" />
        </Link>

        <nav id="main-nav" className={`main-nav ${isMenuOpen ? "active" : ""}`} aria-label="Menu chính" data-lenis-prevent>
          <ul>
            {LINKS.map(([href, label]) => (
              <li key={href}>
                <NavItem href={href} onClick={close}>{label}</NavItem>
                {href === "/du-an" && projectLinks.length > 0 && (
                  <ul>
                    {projectLinks.map(([path, name]) => <li key={path}><NavItem href={path} onClick={close}>{name}</NavItem></li>)}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          {isMenuOpen && <address>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
            {site.offices.filter((o) => o.address).map((o, i) => <p key={i}><b>{o.title}</b> {o.address}</p>)}
          </address>}
        </nav>

        <button
          type="button"
          className={`menu-toggle ${isMenuOpen ? "open" : ""}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Đóng menu" : "Mở menu"}
          aria-expanded={isMenuOpen}
          aria-controls="main-nav"
        >
          <span className="hamburger" />
        </button>
      </div>
    </header>
  );
}
