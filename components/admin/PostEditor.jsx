"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api, revalidate, uploadImage } from "@/lib/clientApi";
import RichText from "./RichText";
import { btn, Field, inputCls, Notice, PageHeader, TextInput, useNotice } from "./ui";

const KIND = {
  project: { root: "Project", title: "dự án", list: "/management/du-an", publicBase: "/du-an" },
  post: { root: "Post", title: "tin tức", list: "/management/tin-tuc", publicBase: "/tin-tuc" },
};

// Flatten the category tree under the kind's root into indented <option>s.
function categoryOptions(all, rootName) {
  const root = all.find((c) => !c.parentId && c.name === rootName);
  if (!root) return [];
  const out = [];
  const walk = (parentId, depth) =>
    all.filter((c) => c.parentId === parentId).sort((a, b) => a.sortOrder - b.sortOrder).forEach((c) => {
      out.push({ id: c.categoryId, label: `${"— ".repeat(depth)}${c.name}` });
      walk(c.categoryId, depth + 1);
    });
  walk(root.categoryId, 0);
  return out;
}

export default function PostEditor({ kind, id }) {
  const meta = KIND[kind];
  const router = useRouter();
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(id ? null : { title: "", slug: "", metaDescription: "", description: "", categoryId: "", images: [] });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [notice, show] = useNotice();
  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  useEffect(() => {
    api.get("/categories").then(setCategories).catch((e) => show(e.message, true));
    if (id)
      api.get(`/posts/${id}`)
        .then((p) => setForm({ title: p.title, slug: p.slug, metaDescription: p.metaDescription ?? "", description: p.description, categoryId: p.categoryId, images: p.images }))
        .catch((e) => show(e.message, true));
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!form) return <p>Đang tải...</p>;
  const options = categoryOptions(categories, meta.root);

  const addImages = async (e) => {
    const files = [...(e.target.files ?? [])];
    e.target.value = "";
    setUploading(true);
    try {
      for (const file of files) {
        const url = await uploadImage(file);
        setForm((f) => ({ ...f, images: [...f.images, url] }));
      }
    } catch (err) {
      show(err.message, true);
    } finally {
      setUploading(false);
    }
  };

  const moveImage = (i, d) => {
    const images = [...form.images];
    [images[i], images[i + d]] = [images[i + d], images[i]];
    set("images")(images);
  };

  const save = async (e) => {
    e.preventDefault();
    if (!form.categoryId) return show("Chọn danh mục", true);
    if (!form.description || form.description === "<p><br></p>") return show("Nhập nội dung", true);
    setSaving(true);
    try {
      // Quill 2.0.3 getSemanticHTML turns every space into &nbsp;, which stops text from wrapping on phones.
      const description = form.description.replaceAll("&nbsp;", " ");
      const body = { ...form, description, slug: form.slug || null, metaDescription: form.metaDescription || null };
      const saved = id ? await api.put(`/posts/${id}`, body) : await api.post("/posts", body);
      await revalidate(["posts"]);
      show("Đã lưu");
      if (!id) router.replace(`${meta.list}/${saved.postId}`);
      else setForm((f) => ({ ...f, slug: saved.slug }));
    } catch (err) {
      show(err.message, true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={save} className="max-w-5xl">
      <PageHeader title={id ? `Sửa ${meta.title}` : `Thêm ${meta.title}`}>
        <button type="button" className={btn.ghost} onClick={() => router.push(meta.list)}>‹ Danh sách</button>
        {id && form.slug && <a href={`${meta.publicBase}/${form.slug}`} target="_blank" className={btn.ghost}>Xem ↗</a>}
        <button type="submit" className={btn.primary} disabled={saving || uploading}>{saving ? "Đang lưu..." : "Lưu"}</button>
      </PageHeader>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5 bg-white rounded-xl shadow-sm p-6">
          <TextInput label="Tiêu đề *" value={form.title} onChange={set("title")} required max={255} />
          <Field label="Nội dung *">
            <RichText value={form.description} onChange={set("description")} onError={(m) => show(m, true)} />
          </Field>
        </div>

        <div className="space-y-5">
          <div className="bg-white rounded-xl shadow-sm p-6 space-y-4">
            <Field label="Danh mục *">
              {(fid) => (
                <select id={fid} className={inputCls} value={form.categoryId} onChange={(e) => set("categoryId")(e.target.value)} required>
                  <option value="">— Chọn danh mục —</option>
                  {options.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
                </select>
              )}
            </Field>
            <TextInput label="Đường dẫn (slug)" value={form.slug} onChange={set("slug")} hint="Để trống để tạo tự động từ tiêu đề. Đổi slug sẽ đổi URL." max={255} />
            <TextInput label="Mô tả SEO" value={form.metaDescription} onChange={set("metaDescription")} multiline max={320} hint="Hiện trên Google; để trống sẽ lấy đoạn đầu nội dung." />
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 space-y-3">
            <p className="text-sm font-medium text-zinc-700 m-0">Ảnh ({form.images.length}) – ảnh đầu tiên là ảnh đại diện</p>
            <ul className="grid grid-cols-2 gap-2 list-none p-0 m-0">
              {form.images.map((url, i) => (
                <li key={url} className="relative group border rounded overflow-hidden">
                  <img src={url} alt="" className="w-full h-24 object-cover" />
                  <div className="absolute inset-x-0 bottom-0 flex justify-between bg-black/60 text-white text-xs">
                    <button type="button" className="px-2 py-1 disabled:opacity-30" disabled={i === 0} onClick={() => moveImage(i, -1)} aria-label="Đưa lên trước">‹</button>
                    <button type="button" className="px-2 py-1" onClick={() => set("images")(form.images.filter((u) => u !== url))}>Xóa</button>
                    <button type="button" className="px-2 py-1 disabled:opacity-30" disabled={i === form.images.length - 1} onClick={() => moveImage(i, 1)} aria-label="Đưa xuống sau">›</button>
                  </div>
                </li>
              ))}
            </ul>
            <label className={`${btn.ghost} cursor-pointer`}>
              {uploading ? "Đang tải..." : "+ Tải ảnh lên"}
              <input type="file" multiple accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={addImages} disabled={uploading} />
            </label>
          </div>
        </div>
      </div>
      <Notice notice={notice} />
    </form>
  );
}
