"use client";
import { useState } from "react";
import { mailReady, sendMail } from "@/lib/sendMail";

// Native <dialog>: focus trap, Esc and backdrop come with the platform.
export default function QuoteDrawer({ ref, product, choice, topic, phone, onClose }) {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form));
    if (!mailReady) return setStatus(`Form chưa kết nối email. Vui lòng gọi ${phone}.`);
    setSending(true);
    try {
      await sendMail({ from_name: f.name || "Khách xem sản phẩm", from_email: "", phone: f.phone, address: "", message: `${topic}: ${product} (${choice}). Kích thước: ${f.size || "chưa ghi"}. ${f.note}` });
      form.reset();
      setStatus("Đã gửi. Chúng tôi sẽ gọi lại cho bạn.");
    } catch {
      setStatus(`Chưa gửi được. Bạn thử lại hoặc gọi ${phone}.`);
    } finally {
      setSending(false);
    }
  };

  return (
    <dialog ref={ref} className="pr-drawer" aria-labelledby="quote-title" data-lenis-prevent onClose={() => { setStatus(""); onClose(); }} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
      {topic && <form onSubmit={submit}>
        <button type="button" className="pr-close" aria-label="Đóng" onClick={(e) => e.currentTarget.closest("dialog").close()}>×</button>
        <h2 id="quote-title">{topic}</h2>
        <p>{product}<br />{choice}</p>
        <label>Số điện thoại<input name="phone" type="tel" required pattern="[0-9+ ]{8,15}" title="8 đến 15 chữ số" autoComplete="tel" /></label>
        <label>Kích thước mong muốn<input name="size" maxLength={100} placeholder="Rộng × Sâu × Cao (cm)" /></label>
        <label>Họ tên (không bắt buộc)<input name="name" maxLength={100} autoComplete="name" /></label>
        <label>Ghi chú<textarea name="note" rows={3} maxLength={1000} /></label>
        <button className="hx-btn" disabled={sending}>{sending ? "Đang gửi..." : "Gửi yêu cầu"}</button>
        <p role="status">{status}</p>
      </form>}
    </dialog>
  );
}
