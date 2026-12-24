import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

const API = process.env.API_INTERNAL_URL || "http://localhost:5044";
const ALLOWED = /^(posts|categories|page:[a-z0-9-]{1,50})$/;

// Only a logged-in admin may purge the cache: the session cookie is checked by the API.
export async function POST(request) {
  const cookie = request.headers.get("cookie") ?? "";
  const me = await fetch(`${API}/api/auth/me`, { headers: { cookie }, cache: "no-store" }).catch(() => null);
  if (!me?.ok) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const tags = Array.isArray(body?.tags) ? body.tags.filter((t) => typeof t === "string" && ALLOWED.test(t)) : [];
  // expire: 0 → the next request renders fresh data (the admin preview reloads right after saving).
  tags.forEach((t) => revalidateTag(t, { expire: 0 }));
  return NextResponse.json({ revalidated: tags });
}
