// DEMO ONLY: sample data standing in for the real API.
const cat = (categoryId, parentId, name, slug, sortOrder) => ({ categoryId, parentId, name, slug, level: 1, sortOrder, postCount: 1 });
const cats = [cat("p", null, "Project", "project", 0), cat("n", null, "Post", "post", 0), cat("a", "p", "Thiết Kế", "thiet-ke", 1), cat("b", "p", "Thi Công Trọn Gói", "thi-cong", 2),
  cat("a1", "a", "Kiến Trúc", "kien-truc", 1), cat("a2", "a", "Nội Thất", "noi-that", 2), cat("a3", "a", "Cảnh Quan", "canh-quan", 3)];
const I = "/assets/img/";
// SAMPLE projects: names, areas, places and years are made up around the pictures. `tags` = every category it belongs to.
const mk = (kind, i, title, tags, images, more) => {
  const cs = tags.map((t) => cats.find((x) => x.categoryId === t));
  return { postId: kind + i, slug: `${kind === "project" ? "du-an" : "tin"}-mau-${i}`, kind, title, tags, images: I + images[0], gallery: images.map((x) => I + x), createDate: "2026-12-24T00:00:00", categoryId: tags[0], categoryName: cs.map((c) => c.name).join(", "), categorySlug: cs[0].slug, ...more };
};
const project = (i, title, tags, area, location, year, images, text) => mk("project", i, title, tags, images, { area, location, year, excerpt: text, description: `<p>${text}</p>` });
const projects = [
  project(1, "Nhà vườn mái ngói", ["a1", "a3"], "240m²", "Đồng Nai", "2025", ["type/landscape.jpg", "type/interior.jpg"], "Mái ngói đỏ uốn cong đặt trên khối tường trắng, sân trước trồng cây che nắng cho tầng trệt."),
  project(2, "Căn hộ vòm cong", ["a2", "b"], "118m²", "TP. Hồ Chí Minh", "2025", ["background/livingroom1.jpg", "background/livingroom3.jpg"], "Vòm lớn ôm lấy phòng khách và mở ra khung kính nhìn thành phố. Gỗ sẫm, da nâu và đá giữ không gian trầm và ấm."),
  project(3, "Hiên nhà gạch nung", ["a3", "a1"], "165m²", "Bình Dương", "2024", ["type/interior.jpg", "type/production.jpg"], "Lối vào đi qua giàn gỗ và mảng gạch nung, cây xanh hai bên làm dịu nắng trước khi vào nhà."),
  project(4, "Căn hộ Studio tông kem", ["a2", "b"], "42m²", "TP. Hồ Chí Minh", "2026", ["background/background3.jpg", "background/background2.jpg"], "Giường, bàn phấn và tủ nằm trên cùng một mảng tường, bo góc mềm để căn hộ nhỏ đi lại dễ dàng."),
  project(5, "Căn hộ sàn gỗ xương cá", ["a2", "b"], "95m²", "TP. Hồ Chí Minh", "2026", ["background/background1.jpg", "background/background2.jpg", "background/livingroom2.jpg"], "Bếp, bàn ăn và phòng khách thông nhau trên nền gỗ xương cá. Bàn oval mặt đá là điểm gặp nhau của cả nhà."),
  project(6, "Bếp đảo đá đen", ["a2"], "36m²", "TP. Hồ Chí Minh", "2024", ["type/architecture.jpg", "background/contact.jpg"], "Đảo bếp đá vân đen với hàng ghế quầy, tủ kịch trần giấu toàn bộ thiết bị."),
  project(7, "Sân hiên gỗ ngoài trời", ["a3", "b"], "58m²", "Đồng Nai", "2025", ["background/noithatngoaitroi.jpg"], "Sàn gỗ nâng ngang nền nhà, bàn ghế gỗ đặc bọc nệm chống nước cho những buổi chiều ngoài vườn."),
  project(8, "Nhà phố Á Đông", ["a2", "a1"], "180m²", "TP. Hồ Chí Minh", "2024", ["carousel/Carousel_1.jpg", "background/about.jpg"], "Vách gỗ chạm và cột sẫm màu chia phòng khách với phòng thờ mà vẫn giữ tầm nhìn xuyên suốt."),
];
const post = (i, title, date, image, excerpt, description) => mk("post", i, title, ["n"], [image], { createDate: `${date}T00:00:00`, excerpt, description });
const news = [
  post(1, "Gỗ tự nhiên, MDF hay MFC: chọn gì cho từng món nội thất?", "2026-12-24", "craft/van-go.jpg", "Không có loại gỗ tốt nhất cho cả căn nhà. Mỗi món cần một loại phù hợp với cách bạn dùng nó.", `
<p>Không có loại gỗ tốt nhất cho cả căn nhà. Mỗi món nội thất chịu lực, chịu ẩm và được chạm vào theo cách khác nhau, nên thường một căn nhà sẽ dùng nhiều loại cùng lúc.</p>
<h2>Gỗ tự nhiên</h2><p>Sồi, óc chó, tần bì bền, đánh nhám làm mới được và càng dùng càng đẹp. Đổi lại, gỗ co giãn theo độ ẩm và giá cao hơn. Nên dùng cho bàn ăn, ghế, chân giường, tay vịn: những chỗ chịu lực hoặc tay chạm vào hằng ngày.</p>
<h2>MDF</h2><p>Bề mặt phẳng, ít cong vênh, hợp với cánh tủ sơn hoặc phủ veneer. Loại lõi xanh chống ẩm tốt hơn loại thường, nhưng chống ẩm không có nghĩa là ngâm nước được. Tủ dưới bồn rửa vẫn cần chân cao và cạnh dán kín.</p>
<h2>MFC</h2><p>Ván dăm phủ melamine, giá dễ chịu, nhiều màu, chống trầy khá. Hợp với thùng tủ, kệ và phần bên trong ít thấy.</p>
<h2>Ba câu nên hỏi xưởng</h2><ul><li>Ván đạt chuẩn phát thải nào, có giấy chứng nhận không? E1 là mức phổ biến cho nội thất trong nhà.</li><li>Cạnh ván được dán bằng gì và có kín cả mặt dưới không?</li><li>Bản lề, ray trượt của hãng nào và bảo hành bao lâu?</li></ul>`),
  post(2, "Chuẩn bị gì trước buổi gặp kiến trúc sư đầu tiên?", "2026-12-17", "production/thietke.jpg", "Bạn không cần biết vẽ. Năm thông tin dưới đây giúp buổi gặp đầu tiên đi thẳng vào ngôi nhà của bạn.", `
<p>Bạn không cần biết vẽ hay biết tên phong cách. Năm thông tin dưới đây giúp buổi gặp đầu tiên đi thẳng vào ngôi nhà của bạn.</p>
<h2>1. Ai sẽ sống trong nhà</h2><p>Số người, độ tuổi, có người lớn tuổi hay thú cưng không, vài năm tới có thay đổi gì không.</p>
<h2>2. Một ngày bình thường</h2><p>Ai dậy sớm, ai nấu ăn, ai làm việc ở nhà. Thói quen quyết định mặt bằng nhiều hơn phong cách.</p>
<h2>3. Giấy tờ và hiện trạng</h2><p>Sổ hồng hoặc bản vẽ căn hộ, ảnh chụp từng phòng, hướng nắng và những chỗ đang thấm hay nứt.</p>
<h2>4. Ngân sách</h2><p>Nói một khoảng thật. Kiến trúc sư sẽ biết nên dồn tiền vào đâu, thay vì vẽ một phương án đẹp rồi phải cắt bớt.</p>
<h2>5. Ảnh bạn thích và không thích</h2><p>Mỗi bên khoảng mười tấm là đủ. Những tấm không thích thường nói được nhiều hơn.</p>`),
  post(3, "Những kích thước nội thất nên nhớ khi bố trí nhà", "2026-12-10", "background/background1.jpg", "Vài con số giúp bạn biết món đồ có vừa phòng không, trước khi đặt mua hoặc đặt đóng.", `
<p>Các con số dưới đây là mức thường dùng. Nhà có người cao, thấp hoặc dùng xe lăn thì nên điều chỉnh theo người sử dụng.</p>
<h2>Lối đi</h2><ul><li>Lối đi chính: từ 90 cm.</li><li>Quanh giường: từ 60 cm mỗi bên.</li><li>Giữa sofa và bàn trà: 40 đến 45 cm.</li></ul>
<h2>Bàn ăn</h2><ul><li>Mặt bàn cao khoảng 75 cm, mặt ghế khoảng 45 cm.</li><li>Mỗi người cần chừng 60 cm chiều ngang.</li><li>Chừa khoảng 90 cm từ mép bàn đến tường để kéo ghế.</li></ul>
<h2>Bếp</h2><ul><li>Mặt bếp cao 80 đến 90 cm, tùy chiều cao người nấu chính.</li><li>Mặt bếp sâu khoảng 60 cm.</li><li>Giữa hai dãy tủ đối diện: từ 100 cm.</li></ul>
<h2>Tủ áo</h2><p>Sâu khoảng 60 cm để treo áo không bị cấn cánh. Phòng hẹp nên dùng cửa trượt.</p>
<p>Mẹo nhỏ: dùng băng keo giấy dán kích thước món đồ lên sàn và đi lại thử một ngày trước khi chốt.</p>`),
];
const all = [...projects, ...news];

// Returns null for anything the sample data does not have.
export function sample(p, q) {
  let d = null;
  if (p === "/categories") d = cats;
  else if (p === "/posts/featured/project") d = projects.slice(0, 4);
  else if (p === "/posts/featured/post") d = news;
  else if (p === "/posts/sitemap") d = [];
  else if (p.startsWith("/posts/slug/")) {
    const x = all.find((y) => y.slug === p.slice(12));
    if (x) d = { ...x, images: x.gallery, breadcrumbs: [{ name: x.categoryName, slug: x.categorySlug }] };
  } else if (p === "/posts") {
    const c = cats.find((x) => x.categoryId === q.get("categoryId") || x.slug === q.get("categorySlug"));
    const items = all.filter((x) => (!q.get("kind") || x.kind === q.get("kind")) && (!c || x.tags.some((t) => t === c.categoryId || cats.find((y) => y.categoryId === t).parentId === c.categoryId)));
    d = { items, totalCount: items.length, totalPages: 1, pageNumber: 1 };
  }
  return d;
}
