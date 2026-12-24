import { notFound, permanentRedirect } from "next/navigation";
import { getPostById } from "@/lib/api";
import { postPath } from "@/lib/categories";

// Old URL /mediadetail?id=<guid> → 301 to the new slug URL.
export default async function LegacyMediaDetail({ searchParams }) {
  const { id } = await searchParams;
  const post = id ? await getPostById(id) : null;
  if (!post) notFound();
  permanentRedirect(postPath(post));
}
