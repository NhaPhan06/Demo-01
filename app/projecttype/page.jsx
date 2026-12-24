import { permanentRedirect } from "next/navigation";

// Old URL /projecttype?id=<type> → new category URL (permanent, without the old query string).
const OLD_TYPES = {
  architecture: "/thiet-ke/kien-truc",
  interior: "/thiet-ke/noi-that",
  landscape: "/thiet-ke/canh-quan",
  build: "/thi-cong/xay-dung",
  repair: "/thi-cong/sua-chua",
};

export default async function LegacyProjectType({ searchParams }) {
  const { id } = await searchParams;
  permanentRedirect(OLD_TYPES[id] ?? "/thiet-ke");
}
