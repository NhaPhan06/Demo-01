"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { api } from "@/lib/clientApi";
import { CONTENT_SCHEMA } from "@/lib/contentSchema";

const sections = [
  { title: "Nội dung", links: [["/management/du-an", "Dự án"], ["/management/tin-tuc", "Tin tức"], ["/management/danh-muc", "Danh mục"]] },
  { title: "Giao diện", links: Object.entries(CONTENT_SCHEMA).map(([slug, s]) => [`/management/giao-dien/${slug}`, s.title]) },
];

export default function Sidebar() {
  const pathname = usePathname();
  const logout = async () => {
    await api.post("/auth/logout").catch(() => {});
    window.location.href = "/management/login";
  };
  return (
    <aside className="w-56 shrink-0 bg-[#051922] text-white h-screen sticky top-0 overflow-y-auto p-4 flex flex-col gap-6">
      <Link href="/" target="_blank" className="block">
        <img src="/assets/img/logo/lar-nav.png" alt="LAR Concept" className="h-10" />
      </Link>
      <nav className="flex-1 space-y-6" aria-label="Quản trị">
        {sections.map((s) => (
          <div key={s.title}>
            <p className="text-xs uppercase tracking-wider text-zinc-400 mb-2" style={{ fontFamily: "inherit" }}>{s.title}</p>
            <ul className="space-y-1 list-none p-0 m-0">
              {s.links.map(([href, label]) => {
                const active = pathname === href || pathname.startsWith(href + "/");
                return (
                  <li key={href}>
                    <Link href={href} className={`block rounded px-3 py-2 text-sm no-underline ${active ? "bg-teal-700 text-white" : "text-zinc-200 hover:bg-white/10 hover:text-white"}`}>
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      <div className="space-y-2">
        <Link href="/" target="_blank" className="block text-sm text-zinc-300 hover:text-white">Xem website ↗</Link>
        <button type="button" onClick={logout} className="w-full text-left text-sm text-zinc-300 hover:text-white">Đăng xuất</button>
      </div>
    </aside>
  );
}
