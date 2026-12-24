"use client";
import { useState } from "react";
import { api } from "@/lib/clientApi";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api.post("/auth/login", { email, password });
      window.location.href = "/management/du-an"; // full load so middleware sees the new cookie
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#051922] px-4">
      <form onSubmit={submit} className="w-full max-w-sm bg-white rounded-xl shadow-xl p-8 space-y-4">
        <img src="/assets/img/logo/lar-nav-color.png" alt="LAR Concept" className="h-12 mx-auto" />
        <h1 className="text-xl font-bold text-center" style={{ fontSize: "1.25rem", margin: 0 }}>Đăng nhập quản trị</h1>
        {error && <p role="alert" className="text-sm text-red-600 bg-red-50 rounded p-2 m-0">{error}</p>}
        <label className="block text-sm font-medium">
          Email
          <input type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-600" />
        </label>
        <label className="block text-sm font-medium">
          Mật khẩu
          <input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-600" />
        </label>
        <button type="submit" disabled={busy} className="w-full bg-teal-700 hover:bg-teal-800 disabled:opacity-60 text-white font-semibold rounded-md py-2">
          {busy ? "Đang đăng nhập..." : "Đăng nhập"}
        </button>
      </form>
    </main>
  );
}
