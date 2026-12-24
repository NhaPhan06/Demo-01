"use client";
import { useId, useState } from "react";
import { uploadImage } from "@/lib/clientApi";

export const inputCls = "w-full border border-zinc-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-600";
export const btn = {
  primary: "inline-flex items-center gap-1 bg-teal-700 hover:bg-teal-800 disabled:opacity-60 text-white text-sm font-semibold rounded-md px-4 py-2",
  ghost: "inline-flex items-center gap-1 border border-zinc-300 bg-white hover:bg-zinc-50 text-sm rounded-md px-3 py-1.5",
  danger: "inline-flex items-center gap-1 border border-red-300 text-red-700 bg-white hover:bg-red-50 text-sm rounded-md px-3 py-1.5",
};

export function PageHeader({ title, children }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
      <h1 className="m-0" style={{ fontSize: "1.5rem", fontWeight: 700, color: "#051922" }}>{title}</h1>
      <div className="flex gap-2">{children}</div>
    </div>
  );
}

export function Field({ label, hint, children }) {
  const id = useId();
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-sm font-medium text-zinc-700">{label}</label>
      {typeof children === "function" ? children(id) : children}
      {hint && <p className="text-xs text-zinc-500 m-0">{hint}</p>}
    </div>
  );
}

export function TextInput({ label, value, onChange, multiline, max, hint, ...rest }) {
  const counter = max ? `${(value ?? "").length}/${max}` : null;
  return (
    <Field label={label} hint={[hint, counter].filter(Boolean).join(" · ") || undefined}>
      {(id) =>
        multiline ? (
          <textarea id={id} rows={4} className={inputCls} value={value ?? ""} maxLength={max} onChange={(e) => onChange(e.target.value)} {...rest} />
        ) : (
          <input id={id} className={inputCls} value={value ?? ""} maxLength={max} onChange={(e) => onChange(e.target.value)} {...rest} />
        )
      }
    </Field>
  );
}

// Upload to the API (validated server-side) or paste an existing URL.
export function ImageInput({ label, value, onChange }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const pick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      onChange(await uploadImage(file));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <Field label={label}>
      {(id) => (
        <div className="flex gap-3 items-start">
          <div className="w-24 h-16 shrink-0 rounded border bg-zinc-50 overflow-hidden">
            {value && <img src={value} alt="" className="w-full h-full object-cover" />}
          </div>
          <div className="flex-1 space-y-1">
            <input id={id} className={inputCls} value={value ?? ""} placeholder="/uploads/... hoặc https://..." onChange={(e) => onChange(e.target.value)} />
            <label className={`${btn.ghost} cursor-pointer`}>
              {busy ? "Đang tải..." : "Tải ảnh lên"}
              <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={pick} disabled={busy} />
            </label>
            {error && <p role="alert" className="text-xs text-red-600 m-0">{error}</p>}
          </div>
        </div>
      )}
    </Field>
  );
}

export function Notice({ notice }) {
  if (!notice) return null;
  return (
    <div role="status" className={`fixed bottom-4 right-4 z-50 rounded-md px-4 py-3 text-sm shadow-lg ${notice.error ? "bg-red-600 text-white" : "bg-teal-700 text-white"}`}>
      {notice.text}
    </div>
  );
}

export function useNotice() {
  const [notice, setNotice] = useState(null);
  const show = (text, error = false) => {
    setNotice({ text, error });
    setTimeout(() => setNotice(null), 3500);
  };
  return [notice, show];
}
