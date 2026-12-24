import { NextResponse } from "next/server";
import { sample } from "@/demo/data.mjs";
import { DEMO } from "@/lib/demo.mjs";

// Only reached in demo mode: with a backend, the /api rewrite in next.config.mjs answers first.
export async function GET(request, { params }) {
  const { path } = await params;
  const data = DEMO ? sample(`/${path.join("/")}`, request.nextUrl.searchParams) : null;
  return NextResponse.json({ data, resultStatus: data ? "Success" : "NotFound", messages: [] }, { status: data ? 200 : 404 });
}
