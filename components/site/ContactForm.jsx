"use client";
import { useState } from "react";
import { mailReady, sendMail } from "@/lib/sendMail";

const EMPTY = { name: "", phone: "", email: "", address: "", message: "" };

// Same EmailJS flow as before (the old code read REACT_APP_* vars, which Vite never exposes, so it never sent).
export default function ContactForm({ fallbackPhone }) {
  const [formData, setFormData] = useState(EMPTY);
  const [status, setStatus] = useState({ message: "", isError: false });
  const [sending, setSending] = useState(false);

  const onChange = (e) => setFormData((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!mailReady) {
      setStatus({ message: `Form tạm thời chưa hoạt động. Vui lòng gọi ${fallbackPhone}.`, isError: true });
      return;
    }
    setSending(true);
    setStatus({ message: "Đang gửi...", isError: false });
    try {
      await sendMail({ from_name: formData.name, from_email: formData.email, phone: formData.phone, address: formData.address, message: formData.message });
      setStatus({ message: "Cảm ơn bạn! Chúng tôi đã nhận được tin nhắn của bạn.", isError: false });
      setFormData(EMPTY);
    } catch {
      setStatus({ message: "Có lỗi xảy ra. Vui lòng thử lại sau.", isError: true });
    } finally {
      setSending(false);
    }
  };

  const field = (name, label, props = {}) => (
    <div className="form-group">
      <label htmlFor={`contact-${name}`}>{label}</label>
      <input id={`contact-${name}`} name={name} value={formData[name]} onChange={onChange} maxLength={200} {...props} />
    </div>
  );

  return (
    <>
      {status.message && (
        <div className={`alert ${status.isError ? "alert-danger" : "alert-success"}`} role="status" aria-live="polite">
          {status.message}
        </div>
      )}
      <div className="contact-form">
        <form onSubmit={onSubmit}>
          <div className="form-row">
            {field("name", "Họ và tên *", { type: "text", placeholder: "Nguyễn Văn A", required: true, autoComplete: "name" })}
            {field("phone", "Số điện thoại *", { type: "tel", placeholder: "09XXXXXXXX", required: true, pattern: "[0-9+ ]{8,15}", autoComplete: "tel" })}
          </div>
          <div className="form-row">
            {field("email", "Email *", { type: "email", placeholder: "abc@gmail.com", required: true, autoComplete: "email" })}
            {field("address", "Địa chỉ", { type: "text", placeholder: "Địa chỉ nhà / Tòa nhà / Căn hộ...", autoComplete: "street-address" })}
          </div>
          <div className="form-group full-width">
            <label htmlFor="contact-message">Nội dung tin nhắn</label>
            <textarea id="contact-message" name="message" value={formData.message} onChange={onChange} required maxLength={2000}></textarea>
          </div>
          <button type="submit" className="submit-button" disabled={sending}>Gửi tin nhắn</button>
        </form>
      </div>
    </>
  );
}
