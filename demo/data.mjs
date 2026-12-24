// DEMO ONLY: sample data standing in for the real API.
const cat = (categoryId, parentId, name, slug, sortOrder) => ({ categoryId, parentId, name, slug, level: 1, sortOrder, postCount: 1 });
const cats = [cat("p", null, "Project", "project", 0), cat("n", null, "Post", "post", 0), cat("a", "p", "Thiết Kế", "thiet-ke", 1), cat("b", "p", "Thi Công Trọn Gói", "thi-cong", 2),
  cat("a1", "a", "Kiến Trúc", "kien-truc", 1), cat("a2", "a", "Nội Thất", "noi-that", 2), cat("a3", "a", "Cảnh Quan", "canh-quan", 3)];
const I = "/assets/img/";
const text = "<p>Nội dung mẫu. Phần này sẽ mô tả nhu cầu của gia chủ, giải pháp mặt bằng, vật liệu và ánh sáng của công trình.</p>";
const mk = (kind, i, title, img, categoryId, area, location) => {
  const c = cats.find((x) => x.categoryId === categoryId);
  return { postId: kind + i, slug: `${kind === "project" ? "du-an" : "tin"}-mau-${i}`, kind, title, area, location, excerpt: "Nội dung mẫu.", description: text, createDate: "2026-12-24T00:00:00", categoryId, categoryName: c.name, categorySlug: c.slug, images: I + img, isFavourite: true };
};
const projects = [
  mk("project", 1, "Nhà vườn mái ngói", "type/landscape.jpg", "a1", "240m²", "Địa điểm mẫu"),
  mk("project", 2, "Căn hộ vòm cong", "background/livingroom1.jpg", "a2", "118m²", "Địa điểm mẫu"),
  mk("project", 3, "Hiên nhà gạch nung", "type/interior.jpg", "a3", "165m²", "Địa điểm mẫu"),
  mk("project", 4, "Phòng ngủ tông kem", "background/background3.jpg", "b", "42m²", "Địa điểm mẫu"),
];
const news = [mk("post", 1, "Bài viết mẫu 1", "background/noithattrungtinh.jpg", "n"), mk("post", 2, "Bài viết mẫu 2", "background/contact.jpg", "n"), mk("post", 3, "Bài viết mẫu 3", "background/livingroom2.jpg", "n")];
const all = [...projects, ...news];

// Returns null for anything the sample data does not have.
export function sample(p, q) {
  let d = null;
  if (p === "/categories") d = cats;
  else if (p === "/posts/featured/project") d = projects;
  else if (p === "/posts/featured/post") d = news;
  else if (p === "/posts/sitemap") d = [];
  else if (p.startsWith("/posts/slug/")) {
    const x = all.find((y) => y.slug === p.slice(12));
    if (x) d = { ...x, images: [x.images, I + "background/background2.jpg", I + "background/project.jpg"], breadcrumbs: [{ name: x.categoryName, slug: x.categorySlug }] };
  } else if (p === "/posts") {
    const c = cats.find((x) => x.categoryId === q.get("categoryId") || x.slug === q.get("categorySlug"));
    const items = all.filter((x) => (!q.get("kind") || x.kind === q.get("kind")) && (!c || x.categoryId === c.categoryId || cats.find((y) => y.categoryId === x.categoryId).parentId === c.categoryId));
    d = { items, totalCount: items.length, totalPages: 1, pageNumber: 1 };
  }
  return d;
}
