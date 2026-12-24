"use client";
import { use, useEffect, useState } from "react";
import { notFound } from "next/navigation";
import ContentEditor from "@/components/admin/ContentEditor";
import { CONTENT_SCHEMA } from "@/lib/contentSchema";

export default function ContentPage({ params }) {
  const { slug } = use(params);
  const [saved, setSaved] = useState(undefined);
  if (!CONTENT_SCHEMA[slug]) notFound();

  // A page never saved yet is a 404 from the API: start from defaults.
  useEffect(() => {
    fetch(`/api/pages/${slug}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => setSaved(j?.data?.content ?? null))
      .catch(() => setSaved(null));
  }, [slug]);

  if (saved === undefined) return <p>Đang tải...</p>;
  return <ContentEditor key={slug} slug={slug} saved={saved} />;
}
