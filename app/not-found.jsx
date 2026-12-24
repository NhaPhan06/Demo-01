import Link from "next/link";
import Background from "@/components/site/Background";

export const metadata = { title: "Không tìm thấy trang", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="text-center" style={{ paddingBottom: "15vh" }}>
      <Background pagename="404" />
      <p style={{ margin: "10vh 20px 24px" }}>Trang bạn tìm không tồn tại hoặc đã được di chuyển.</p>
      <Link href="/" className="boxed-btn">Về trang chủ</Link>
    </main>
  );
}
