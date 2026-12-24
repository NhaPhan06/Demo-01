// Browser-side calls go through this app's /api proxy; the httpOnly session cookie is sent automatically.
export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function request(method, path, body) {
  const isForm = body instanceof FormData;
  const res = await fetch(`/api${path}`, {
    method,
    credentials: "same-origin",
    headers: body && !isForm ? { "Content-Type": "application/json" } : undefined,
    body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
  });
  if (res.status === 401 && typeof window !== "undefined" && !path.startsWith("/auth/login")) {
    window.location.href = "/management/login";
    throw new ApiError("Phiên đăng nhập đã hết hạn", 401);
  }
  const json = await res.json().catch(() => null);
  if (res.status === 429) throw new ApiError("Thử lại quá nhiều lần, vui lòng đợi 1 phút", 429);
  if (!res.ok || (json && json.resultStatus && json.resultStatus !== "Success")) {
    const message = json?.messages?.[0] || Object.values(json?.errors ?? {})[0]?.[0] || "Có lỗi xảy ra";
    throw new ApiError(message, res.status);
  }
  return json?.data;
}

export const api = {
  get: (p) => request("GET", p),
  post: (p, b) => request("POST", p, b),
  put: (p, b) => request("PUT", p, b),
  del: (p) => request("DELETE", p),
};

export async function uploadImage(file) {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) throw new ApiError("Chỉ chấp nhận JPG, PNG, WEBP");
  if (file.size > 10 * 1024 * 1024) throw new ApiError("Ảnh tối đa 10MB");
  const form = new FormData();
  form.append("file", file);
  return api.post("/uploads", form);
}

// Refresh the cached public pages after an admin change.
export const revalidate = (tags) =>
  fetch("/api/revalidate", {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tags }),
  }).catch(() => {});
