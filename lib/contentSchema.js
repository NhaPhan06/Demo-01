// Form definition for each editable page in /management/giao-dien/<slug>.
// Field types: text, textarea, image, url, list (repeatable group of `fields`).
// Keys must match CONTENT_DEFAULTS in lib/content.js.

const seo = { key: "seoDescription", type: "textarea", label: "Mô tả SEO (meta description, ~150 ký tự)", max: 320 };

export const CONTENT_SCHEMA = {
  home: {
    title: "Trang chủ",
    paths: ["/"],
    fields: [
      { key: "seoTitle", type: "text", label: "Tiêu đề SEO (sau tên công ty)" },
      seo,
      { key: "heroTitle", type: "text", label: "Banner – câu slogan" },
      { key: "heroText", type: "text", label: "Banner – dòng mô tả" },
      { key: "slides", type: "list", label: "Ảnh banner chạy", itemLabel: "Ảnh", fields: [{ key: "image", type: "image", label: "Ảnh" }] },
      { key: "aboutTitle", type: "text", label: "Về chúng tôi – tiêu đề" },
      { key: "aboutDescription", type: "textarea", label: "Về chúng tôi – nội dung" },
      { key: "statsDescription", type: "textarea", label: "Đoạn văn cạnh số liệu" },
      {
        key: "stats", type: "list", label: "Số liệu", itemLabel: "Số liệu",
        fields: [
          { key: "value", type: "text", label: "Con số" },
          { key: "label", type: "text", label: "Nhãn" },
          { key: "icon", type: "text", label: "Icon (Font Awesome, vd: fas fa-users)" },
        ],
      },
      {
        key: "cards", type: "list", label: "Thẻ lĩnh vực", itemLabel: "Thẻ",
        fields: [
          { key: "title", type: "text", label: "Tên" },
          { key: "image", type: "image", label: "Ảnh" },
          { key: "link", type: "url", label: "Đường dẫn (vd: /thiet-ke/noi-that)" },
        ],
      },
      { key: "youtubeVideo", type: "url", label: "Video YouTube (link hoặc ID)" },
      { key: "processTitle", type: "text", label: "Quy trình – tiêu đề" },
      {
        key: "processSteps", type: "list", label: "Quy trình – các bước", itemLabel: "Bước",
        fields: [
          { key: "title", type: "text", label: "Tên bước" },
          { key: "text", type: "textarea", label: "Mô tả" },
          { key: "image", type: "image", label: "Ảnh" },
        ],
      },
      {
        key: "partners", type: "list", label: "Logo đối tác", itemLabel: "Đối tác",
        fields: [{ key: "logo", type: "image", label: "Logo" }, { key: "alt", type: "text", label: "Tên đối tác" }],
      },
      {
        key: "testimonials", type: "list", label: "Nhận xét khách hàng", itemLabel: "Nhận xét",
        fields: [
          { key: "name", type: "text", label: "Tên" },
          { key: "position", type: "text", label: "Chức vụ" },
          { key: "image", type: "image", label: "Ảnh đại diện" },
          { key: "comment", type: "textarea", label: "Nội dung" },
        ],
      },
    ],
  },

  about: {
    title: "Giới thiệu",
    paths: ["/gioi-thieu"],
    fields: [
      seo,
      { key: "introTitle", type: "textarea", label: "Tuyên ngôn (câu lớn)" },
      { key: "introText", type: "textarea", label: "Đoạn giới thiệu ngắn" },
      { key: "introImage", type: "image", label: "Ảnh lớn" },
      { key: "introImage2", type: "image", label: "Ảnh nhỏ chồng lên" },
      {
        key: "values", type: "list", label: "Giá trị cốt lõi", itemLabel: "Giá trị",
        fields: [{ key: "title", type: "text", label: "Tên" }, { key: "text", type: "textarea", label: "Mô tả" }],
      },
      { key: "leaderName", type: "text", label: "CEO – tên" },
      { key: "leaderTitle", type: "text", label: "CEO – chức danh" },
      { key: "leaderImage", type: "image", label: "CEO – ảnh chân dung (dọc, tự chuyển đen trắng)" },
      { key: "leaderQuote", type: "textarea", label: "CEO – câu trích dẫn" },
      { key: "leaderSignature", type: "textarea", label: "CEO – chữ ký: nội dung d=\"...\" trong file SVG" },
      { key: "leaderSignatureBox", type: "text", label: "CEO – chữ ký: viewBox trong file SVG" },
      { key: "leaderBio", type: "textarea", label: "CEO – câu chuyện (100-120 chữ)" },
      {
        key: "leaderStats", type: "list", label: "CEO – cột mốc", itemLabel: "Cột mốc",
        fields: [{ key: "value", type: "text", label: "Con số" }, { key: "label", type: "text", label: "Nhãn" }],
      },
      {
        key: "team", type: "list", label: "Đội ngũ", itemLabel: "Thành viên",
        fields: [
          { key: "name", type: "text", label: "Tên" },
          { key: "position", type: "text", label: "Chức vụ" },
          { key: "image", type: "image", label: "Ảnh" },
          { key: "description", type: "textarea", label: "Giới thiệu" },
        ],
      },
    ],
  },

  production: {
    title: "Nhà máy",
    paths: ["/nha-may"],
    fields: [
      seo,
      { key: "introTitle", type: "textarea", label: "Câu mở đầu" },
      { key: "introText", type: "textarea", label: "Đoạn mở đầu" },
      {
        key: "materials", type: "list", label: "Vật liệu & chi tiết", itemLabel: "Ảnh",
        fields: [
          { key: "title", type: "text", label: "Tên" },
          { key: "spec", type: "text", label: "Thông số (hiện khi rê chuột)" },
          { key: "image", type: "image", label: "Ảnh cận cảnh" },
        ],
      },
      {
        key: "process", type: "list", label: "Quy trình sản xuất", itemLabel: "Bước",
        fields: [
          { key: "title", type: "text", label: "Tên bước" },
          { key: "image", type: "image", label: "Ảnh" },
          { key: "desc", type: "textarea", label: "Mô tả" },
        ],
      },
      {
        key: "specs", type: "list", label: "Số liệu xưởng", itemLabel: "Số liệu",
        fields: [{ key: "value", type: "text", label: "Con số" }, { key: "label", type: "text", label: "Nhãn" }],
      },
    ],
  },

  products: {
    title: "Sản phẩm",
    paths: ["/san-pham"],
    fields: [
      seo,
      { key: "introTitle", type: "text", label: "Tiêu đề trang" },
      { key: "introText", type: "textarea", label: "Lời dẫn" },
      {
        key: "items", type: "list", label: "Sản phẩm", itemLabel: "Sản phẩm",
        fields: [
          { key: "slug", type: "text", label: "Đường dẫn (vd: ghe-an, không dấu, không trùng)" },
          { key: "name", type: "text", label: "Tên" },
          { key: "type", type: "text", label: "Loại để lọc: Bàn, Ghế, Sofa, Tủ & Kệ..." },
          { key: "material", type: "text", label: "Chất liệu chính (vd: Gỗ sồi & Da bò)" },
          { key: "image", type: "image", label: "Ảnh tổng thể (vuông)" },
          { key: "image2", type: "image", label: "Ảnh cận chất liệu hoặc trong phòng (hiện khi rê chuột)" },
          { key: "description", type: "textarea", label: "Mô tả" },
          { key: "kind", type: "text", label: "Hình bản vẽ: ghế, bàn, sofa, giường, tủ hoặc kệ" },
          { key: "width", type: "text", label: "Rộng (cm)" },
          { key: "depth", type: "text", label: "Sâu (cm)" },
          { key: "height", type: "text", label: "Cao (cm)" },
          { key: "cadUrl", type: "url", label: "Link file 3D / CAD (để trống thì khách gửi yêu cầu)" },
          {
            key: "options", type: "list", label: "Mẫu vật liệu", itemLabel: "Mẫu",
            fields: [
              { key: "group", type: "text", label: "Nhóm: Gỗ hoặc Bọc" },
              { key: "name", type: "text", label: "Tên" },
              { key: "color", type: "text", label: "Mã màu (vd: #5b3a29)" },
              { key: "image", type: "image", label: "Ảnh sản phẩm với vật liệu này (cùng góc chụp)" },
            ],
          },
        ],
      },
      {
        key: "hotspots", type: "list", label: "Chấm sản phẩm trên ảnh dự án", itemLabel: "Chấm",
        fields: [
          { key: "image", type: "image", label: "Ảnh dự án" },
          { key: "x", type: "text", label: "Vị trí ngang, % từ trái" },
          { key: "y", type: "text", label: "Vị trí dọc, % từ trên" },
          { key: "product", type: "text", label: "Đường dẫn sản phẩm (vd: ghe-an)" },
        ],
      },
    ],
  },

  contact: {
    title: "Liên hệ",
    paths: ["/lien-he"],
    fields: [
      seo,
      { key: "formTitle", type: "text", label: "Tiêu đề form" },
      { key: "formIntro", type: "textarea", label: "Lời dẫn form" },
    ],
  },

  site: {
    title: "Thông tin chung",
    paths: ["/"],
    // Footer, floating buttons, contact page and structured data all read from here.
    fields: [
      { key: "companyName", type: "text", label: "Tên công ty" },
      { key: "seoDescription", type: "textarea", label: "Mô tả SEO mặc định", max: 320 },
      { key: "phone", type: "text", label: "Số điện thoại (nút gọi)" },
      { key: "email", type: "text", label: "Email" },
      { key: "hours", type: "textarea", label: "Giờ làm việc" },
      { key: "serviceArea", type: "text", label: "Khu vực hoạt động" },
      { key: "zaloUrl", type: "url", label: "Link Zalo" },
      { key: "messengerUrl", type: "url", label: "Link Messenger" },
      { key: "facebookUrl", type: "url", label: "Facebook" },
      { key: "instagramUrl", type: "url", label: "Instagram" },
      { key: "youtubeUrl", type: "url", label: "YouTube" },
      { key: "tiktokUrl", type: "url", label: "TikTok" },
      {
        key: "offices", type: "list", label: "Văn phòng / Nhà máy (footer)", itemLabel: "Địa điểm",
        fields: [
          { key: "title", type: "text", label: "Tên" },
          { key: "address", type: "text", label: "Địa chỉ" },
          { key: "email", type: "text", label: "Email" },
          { key: "phone", type: "text", label: "Điện thoại" },
        ],
      },
      { key: "mapEmbedUrl", type: "url", label: "Google Maps – link nhúng (https://www.google.com/maps/embed?...)" },
    ],
  },
};
