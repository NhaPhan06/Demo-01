// Editable page content: defaults (the original hard-coded site) + what the admin saved via /management.
// Every key here is editable in "Giao diện"; see lib/contentSchema.js for the editor form.

import { SAMPLE_SIGNATURE } from "./sampleSignature";

const lorem =
  "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ad consectetur ducimus vel nemo deserunt possimus inventore ipsum nostrum. Sapiente, facilis?";

export const CONTENT_DEFAULTS = {
  site: {
    companyName: "LAR Concept",
    seoDescription: "LAR Concept chuyên thiết kế và thi công các công trình kiến trúc, nội thất, cảnh quan.",
    phone: "0989781231",
    email: "support@larconcept.com",
    zaloUrl: "",
    messengerUrl: "",
    facebookUrl: "",
    instagramUrl: "",
    youtubeUrl: "",
    tiktokUrl: "",
    offices: [
      { title: "Văn phòng", address: "", email: "support@larconcept.com", phone: "" },
      { title: "Nhà máy", address: "", email: "support@larconcept.com", phone: "" },
    ],
    hours: "Thứ 2 – Thứ 7 · 08:30 – 17:30",
    serviceArea: "TP. Hồ Chí Minh & các tỉnh lân cận",
    mapEmbedUrl: "",
  },

  home: {
    seoTitle: "Thiết kế & thi công kiến trúc, nội thất",
    seoDescription: "",
    heroTitle: "Kiến tạo không gian mang dấu ấn độc bản",
    heroText: "Thiết kế và thi công nhà ở, nội thất, cảnh quan.",
    slides: [
      { image: "/assets/img/carousel/Carousel_1.jpg" },
      { image: "/assets/img/carousel/Carousel_2.jpg" },
      { image: "/assets/img/carousel/Carousel_3.jpg" },
    ],
    aboutTitle: "Chúng tôi không chỉ vẽ nên những bức tường, chúng tôi kiến tạo nhịp thở cho từng không gian sống.",
    aboutDescription:
      "LAR Concept thiết kế, thi công và sản xuất nội thất cho nhà ở. Gia chủ làm việc với một đầu mối trong suốt quá trình.",
    statsDescription: "",
    stats: [
      { value: "2344", label: "Khách Hàng", icon: "fas fa-handshake" },
      { value: "232", label: "Dự án thiết kế", icon: "fas fa-users" },
      { value: "131", label: "Dự án thi công", icon: "fas fa-chart-line" },
      { value: "4", label: "Năm kinh nghiệm", icon: "fas fa-tree" },
    ],
    cards: [
      { title: "Kiến Trúc", image: "/assets/img/type/architecture.jpg", link: "/thiet-ke/kien-truc" },
      { title: "Nội Thất", image: "/assets/img/type/interior.jpg", link: "/thiet-ke/noi-that" },
      { title: "Cảnh Quan", image: "/assets/img/type/landscape.jpg", link: "/thiet-ke/canh-quan" },
      { title: "Thi Công", image: "/assets/img/type/construction.jpg", link: "/thi-cong" },
      { title: "Sản Xuất", image: "/assets/img/type/production.jpg", link: "/nha-may" },
    ],
    youtubeVideo: "",
    processTitle: "Quy Trình Thiết Kế",
    processSteps: [
      { title: "Khảo sát và tư vấn", text: "Tìm hiểu nhu cầu, thói quen sinh hoạt, ngân sách và đo đạc hiện trạng.", image: "/assets/img/background/background1.jpg" },
      { title: "Thiết kế ý tưởng 2D/3D", text: "Đề xuất mặt bằng, phong cách và phối cảnh từng không gian.", image: "/assets/img/background/livingroom1.jpg" },
      { title: "Triển khai kỹ thuật", text: "Hoàn thiện bản vẽ thi công, vật liệu và dự toán chi tiết.", image: "/assets/img/production/thietke.jpg" },
      { title: "Thi công và bàn giao", text: "Sản xuất tại xưởng, giám sát công trình và nghiệm thu cùng gia chủ.", image: "/assets/img/background/project.jpg" },
    ],
    partners: [], // only real partners; the section hides while empty
    testimonials: [], // only real customer reviews; the section hides while empty
  },

  about: {
    seoDescription: "",
    introTitle: "Từ nét vẽ đầu tiên đến ngày bàn giao, chỉ một đội ngũ đi cùng bạn.",
    introText: "LAR Concept thiết kế, thi công và tự sản xuất nội thất, để ý tưởng trên bản vẽ và công trình bàn giao là một.",
    introImage: "/assets/img/production/thietke.jpg",
    introImage2: "/assets/img/craft/chan-ban.jpg",
    values: [
      { title: "Lắng nghe & Thấu cảm", text: "Mỗi bản vẽ bắt đầu từ cách gia đình bạn sống: ai dậy sớm, ai làm việc ở nhà, bữa tối diễn ra ở đâu." },
      { title: "Tinh tế trong Vật liệu", text: "Gỗ, đá, vải và sơn được chọn trên mẫu thật, dưới ánh sáng của chính căn nhà." },
      { title: "Minh bạch & Chuẩn xác", text: "Bản vẽ, vật liệu và dự toán được thống nhất trước khi thi công. Mọi thay đổi đều được báo trước." },
    ],
    leaderName: "Quang Trần",
    leaderTitle: "CEO & Designer",
    leaderImage: "/assets/img/avaters/avatar-quangtran.png",
    // DRAFT words for the CEO to approve or rewrite; the figures are samples.
    leaderQuote: "Một ngôi nhà đẹp không bắt đầu từ mặt tiền, mà từ cách người ta sống bên trong nó.",
    leaderSignature: SAMPLE_SIGNATURE.path,
    leaderSignatureBox: SAMPLE_SIGNATURE.box,
    leaderBio: "Tôi lập LAR Concept vì một điều đơn giản: bản vẽ chỉ có giá trị khi được làm ra đúng như nó được nghĩ. Trong cách làm thông thường, người thiết kế, đơn vị thi công và xưởng mộc là ba nơi khác nhau, và mỗi lần chuyển tay lại mất đi một chút ý tưởng ban đầu.\n\nVì vậy chúng tôi đặt bàn vẽ cạnh nhà máy. Kiến trúc sư có thể xuống xưởng chạm vào tấm gỗ trước khi chốt chi tiết, còn người thợ có thể nói ngay chỗ nào cần sửa. Gia chủ chỉ cần làm việc với một đội ngũ, từ buổi gặp đầu tiên đến ngày nhận nhà.",
    leaderStats: [
      { value: "12+", label: "Năm thực hành kiến trúc" },
      { value: "80+", label: "Công trình dấu ấn" },
      { value: "01", label: "Nhà máy sản xuất trực tiếp" },
    ],
    team: [], // only real people; the section hides while empty
  },

  production: {
    seoDescription: "",
    introTitle: "Từng chi tiết được làm tại xưởng của chúng tôi",
    introText: "Bản vẽ và người thợ ở cùng một nơi, nên điều kiến trúc sư nghĩ ra cũng là điều gia chủ nhận được.",
    materials: [
      { title: "Tay nghề", spec: "Độ chính xác CNC ±0,1 mm", image: "/assets/img/production/sanxuat.jpg" },
      { title: "Vân gỗ", spec: "Vân gỗ sồi tự nhiên", image: "/assets/img/craft/van-go.jpg" },
      { title: "Cốt ván", spec: "MDF lõi xanh chống ẩm, chuẩn E1", image: "/assets/img/craft/chan-ban.jpg" },
      { title: "Bề mặt", spec: "Sơn PU mịn lì", image: "/assets/img/craft/dau-giuong.jpg" },
    ],
    process: [
      { title: "Chọn phôi & Vật liệu", image: "/assets/img/craft/van-go.jpg", desc: "Kiểm tra độ ẩm, màu và chiều vân trước khi đưa vào cắt." },
      { title: "Gia công CNC chính xác", image: "/assets/img/production/sanxuat.jpg", desc: "Cắt, khoan và dán cạnh theo đúng kích thước trên bản vẽ kỹ thuật." },
      { title: "Xử lý bề mặt & Sơn phủ", image: "/assets/img/craft/dau-giuong.jpg", desc: "Chà nhám, lót và phủ nhiều lớp để bề mặt đều màu, mịn tay." },
      { title: "Lắp ráp thử nghiệm tại xưởng", image: "/assets/img/craft/chan-ban.jpg", desc: "Ráp thử toàn bộ, chỉnh khe hở và phụ kiện trước khi chở đến công trình." },
    ],
    specs: [
      { value: "1.500 m²", label: "Diện tích xưởng" },
      { value: "100%", label: "Chủ động tiến độ" },
      { value: "0%", label: "Phí trung gian" },
    ],
  },

  products: {
    seoDescription: "",
    introTitle: "Nội thất đặt chế tác",
    introText: "Mỗi món được làm tại xưởng theo kích thước, loại gỗ và chất liệu bọc bạn chọn.",
    items: [
      {
        slug: "ghe-an", type: "Ghế", name: "Ghế ăn lưng tròn", material: "Gỗ sồi tự nhiên & Vải bố",
        image: "/assets/img/san-pham/ghe-an.jpg", image2: "/assets/img/san-pham/ghe-an-2.jpg",
        kind: "ghế", width: "52", depth: "55", height: "84",
        description: "Lưng tựa tròn ôm lấy người ngồi, chân gỗ tiện đặc. Mặt ngồi bọc nệm dày cho những bữa ăn kéo dài.", cadUrl: "",
        options: [
          { group: "Gỗ", name: "Gỗ sồi tự nhiên", color: "#c08a55", image: "" },
          { group: "Gỗ", name: "Gỗ óc chó", color: "#5b3a29", image: "/assets/img/san-pham/ghe-an-oc-cho.png" },
          { group: "Gỗ", name: "Sơn đen mờ", color: "#262626", image: "/assets/img/san-pham/ghe-an-den.png" },
          { group: "Bọc", name: "Vải bố", color: "#e9e4da", image: "" },
          { group: "Bọc", name: "Da thật", color: "#a35f35", image: "/assets/img/san-pham/ghe-an-da.png" },
        ],
      },
      {
        slug: "ban-an", type: "Bàn", name: "Bàn ăn oval", material: "Mặt đá mài & Chân gỗ sồi",
        image: "/assets/img/san-pham/ban-an.jpg", image2: "/assets/img/san-pham/ban-an-2.jpg",
        kind: "bàn", width: "220", depth: "100", height: "75",
        description: "Mặt oval không góc cạnh, đi lại quanh bàn dễ dàng. Hai chân trụ lớn giữ mặt đá vững.", cadUrl: "",
        options: [
          { group: "Gỗ", name: "Gỗ sồi tự nhiên", color: "#c08a55", image: "" },
          { group: "Gỗ", name: "Gỗ óc chó", color: "#5b3a29", image: "" },
          { group: "Gỗ", name: "Sơn đen mờ", color: "#262626", image: "" },
        ],
      },
      {
        slug: "sofa", type: "Sofa", name: "Sofa khối liền", material: "Khung gỗ & Vải dệt nổi",
        image: "/assets/img/san-pham/sofa.jpg", image2: "/assets/img/san-pham/sofa-2.jpg",
        kind: "sofa", width: "280", depth: "98", height: "74",
        description: "Các khối ngồi sâu ghép liền, tay vịn bo tròn. Vỏ bọc tháo rời để giặt.", cadUrl: "",
        options: [
          { group: "Gỗ", name: "Gỗ sồi tự nhiên", color: "#c08a55", image: "" },
          { group: "Gỗ", name: "Gỗ óc chó", color: "#5b3a29", image: "" },
          { group: "Gỗ", name: "Sơn đen mờ", color: "#262626", image: "" },
          { group: "Bọc", name: "Vải bố", color: "#e9e4da", image: "" },
          { group: "Bọc", name: "Da thật", color: "#a35f35", image: "" },
        ],
      },
      {
        slug: "giuong", type: "Giường", name: "Giường bọc đầu mềm", material: "Khung gỗ sồi & Vải bố",
        image: "/assets/img/san-pham/giuong.jpg", image2: "/assets/img/san-pham/giuong-2.jpg",
        kind: "giường", width: "186", depth: "216", height: "100",
        description: "Đầu giường bọc nệm thoải mái khi tựa đọc sách, khung gỗ nâng nhẹ khỏi sàn.", cadUrl: "",
        options: [
          { group: "Gỗ", name: "Gỗ sồi tự nhiên", color: "#c08a55", image: "" },
          { group: "Gỗ", name: "Gỗ óc chó", color: "#5b3a29", image: "" },
          { group: "Gỗ", name: "Sơn đen mờ", color: "#262626", image: "" },
          { group: "Bọc", name: "Vải bố", color: "#e9e4da", image: "" },
          { group: "Bọc", name: "Da thật", color: "#a35f35", image: "" },
        ],
      },
      {
        slug: "ban-phan", type: "Bàn", name: "Bàn phấn bo góc", material: "Gỗ sồi tự nhiên",
        image: "/assets/img/san-pham/ban-phan.jpg", image2: "/assets/img/san-pham/ban-phan-2.jpg",
        kind: "tủ", width: "130", depth: "45", height: "76",
        description: "Góc bo tròn, ngăn kéo ẩn tay nắm, gắn liền với vách đầu giường.", cadUrl: "",
        options: [
          { group: "Gỗ", name: "Gỗ sồi tự nhiên", color: "#c08a55", image: "" },
          { group: "Gỗ", name: "Gỗ óc chó", color: "#5b3a29", image: "" },
          { group: "Gỗ", name: "Sơn đen mờ", color: "#262626", image: "" },
        ],
      },
      {
        slug: "ke-tivi", type: "Tủ & Kệ", name: "Kệ tivi thấp", material: "Gỗ sồi tự nhiên",
        image: "/assets/img/san-pham/ke-tivi.jpg", image2: "/assets/img/san-pham/ke-tivi-2.jpg",
        kind: "kệ", width: "320", depth: "40", height: "45",
        description: "Chạy dài sát tường, cánh mở nhấn không tay nắm, giấu gọn dây và thiết bị.", cadUrl: "",
        options: [
          { group: "Gỗ", name: "Gỗ sồi tự nhiên", color: "#c08a55", image: "" },
          { group: "Gỗ", name: "Gỗ óc chó", color: "#5b3a29", image: "" },
          { group: "Gỗ", name: "Sơn đen mờ", color: "#262626", image: "" },
        ],
      },
      {
        slug: "ban-tra", type: "Bàn", name: "Bàn trà mặt tròn", material: "Đá mài terrazzo",
        image: "/assets/img/san-pham/ban-tra.jpg", image2: "/assets/img/san-pham/ban-tra-2.jpg",
        kind: "bàn", width: "90", depth: "90", height: "38",
        description: "Mặt đá mài đặt trên ba chân trụ, dễ lau và chịu nhiệt tốt.", cadUrl: "",
        options: [],
      },
    ],
    // Shown wherever this picture appears in a project. x, y = position in % from the top left corner.
    hotspots: [
      { image: "/assets/img/background/background2.jpg", x: "78", y: "68", product: "sofa" },
      { image: "/assets/img/background/background2.jpg", x: "52", y: "80", product: "ban-tra" },
      { image: "/assets/img/background/background2.jpg", x: "34", y: "62", product: "ghe-an" },
    ],
  },

  contact: {
    seoDescription: "",
    formTitle: "Gửi tin nhắn cho chúng tôi",
    formIntro:
      "Chia sẻ sơ bộ về ngôi nhà hoặc dự án của bạn, đội ngũ LAR Concept sẽ liên hệ trao đổi trực tiếp.",
  },
};

export const CONTENT_PAGES = Object.keys(CONTENT_DEFAULTS);

// Saved values win; keys the admin never touched fall back to the defaults.
export function mergeContent(slug, saved) {
  const defaults = CONTENT_DEFAULTS[slug] ?? {};
  if (!saved || typeof saved !== "object" || Array.isArray(saved)) return defaults;
  const out = { ...defaults };
  for (const [key, value] of Object.entries(saved)) {
    if (value !== null && value !== undefined && value !== "") out[key] = value;
  }
  return out;
}

// Only http(s) or same-site paths reach src/href attributes.
export function safeUrl(url) {
  if (typeof url !== "string" || !url) return "";
  if (url.startsWith("/") && !url.startsWith("//")) return url;
  try {
    const u = new URL(url);
    return u.protocol === "https:" || u.protocol === "http:" ? url : "";
  } catch {
    return "";
  }
}

// Accepts a full YouTube URL or a bare video id; returns a safe embed URL or "".
export function youtubeEmbed(value) {
  if (!value) return "";
  const id = /^[\w-]{11}$/.test(value)
    ? value
    : (value.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/) || [])[1];
  return id ? `https://www.youtube.com/embed/${id}` : "";
}

// Google Maps "Embed a map" URL only; anything else would let the admin frame arbitrary sites.
export function mapsEmbed(url) {
  return typeof url === "string" && url.startsWith("https://www.google.com/maps/embed?") ? url : "";
}
