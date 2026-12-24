"use client";
import { useCallback, useEffect, useState } from "react";
import { api, revalidate } from "@/lib/clientApi";
import { categoryPath } from "@/lib/categories";
import { btn, ImageInput, Notice, PageHeader, TextInput, useNotice } from "./ui";

const ROOT_LABEL = { Project: "Dự án (menu Thiết kế / Thi công…)", Post: "Tin tức" };
const EMPTY = { name: "", slug: "", description: "", imageUrl: "", icon: "", sortOrder: 0 };

function CategoryForm({ initial, parentName, onCancel, onSave }) {
  const [form, setForm] = useState(initial);
  const [busy, setBusy] = useState(false);
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));
  return (
    <form
      className="bg-zinc-50 border border-zinc-200 rounded-lg p-4 space-y-3 my-2"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        await onSave(form).finally(() => setBusy(false));
      }}
    >
      {parentName && <p className="text-xs text-zinc-500 m-0">Danh mục con của: <b>{parentName}</b></p>}
      <div className="grid md:grid-cols-2 gap-3">
        <TextInput label="Tên *" value={form.name} onChange={set("name")} required max={255} />
        <TextInput label="Slug (URL)" value={form.slug ?? ""} onChange={set("slug")} hint="Để trống để tạo từ tên" max={255} />
        <TextInput label="Icon (Font Awesome)" value={form.icon ?? ""} onChange={set("icon")} hint="vd: fas fa-couch" max={100} />
        <TextInput label="Thứ tự" type="number" value={String(form.sortOrder ?? 0)} onChange={(v) => set("sortOrder")(Number(v) || 0)} />
      </div>
      <TextInput label="Mô tả (hiện trên trang danh mục và Google)" value={form.description ?? ""} onChange={set("description")} multiline max={2000} />
      <ImageInput label="Ảnh danh mục (chia sẻ mạng xã hội)" value={form.imageUrl ?? ""} onChange={set("imageUrl")} />
      <div className="flex gap-2">
        <button type="submit" className={btn.primary} disabled={busy}>{busy ? "Đang lưu..." : "Lưu"}</button>
        <button type="button" className={btn.ghost} onClick={onCancel}>Hủy</button>
      </div>
    </form>
  );
}

export default function CategoryManager() {
  const [all, setAll] = useState(null);
  const [editing, setEditing] = useState(null); // { mode: "add"|"edit", id }
  const [notice, show] = useNotice();

  const load = useCallback(() => api.get("/categories").then(setAll).catch((e) => show(e.message, true)), []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { load(); }, [load]);

  const done = async (message) => {
    await revalidate(["categories", "posts"]);
    setEditing(null);
    show(message);
    load();
  };
  const run = async (fn, message) => {
    try {
      await fn();
      await done(message);
    } catch (err) {
      show(err.message, true);
    }
  };

  if (!all) return <p>Đang tải...</p>;
  const children = (id) => all.filter((c) => c.parentId === id).sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name, "vi"));

  const renderNode = (c, depth) => {
    const isEditing = editing?.id === c.categoryId;
    const isRoot = !c.parentId;
    const url = !isRoot && all.find((r) => !r.parentId && r.name === "Project") && depth <= 2 ? categoryPath(all, c) : null;
    return (
      <li key={c.categoryId} className="list-none">
        <div className="flex flex-wrap items-center gap-2 py-2 border-b border-zinc-100" style={{ paddingLeft: depth * 20 }}>
          {c.icon && <i className={c.icon} aria-hidden="true" />}
          <span className={isRoot ? "font-bold" : "font-medium"}>{isRoot ? ROOT_LABEL[c.name] ?? c.name : c.name}</span>
          {!isRoot && <span className="text-xs text-zinc-400">/{c.slug} · {c.postCount} bài</span>}
          <span className="flex-1" />
          {url && <a href={url} target="_blank" className={btn.ghost}>Xem</a>}
          <button type="button" className={btn.ghost} onClick={() => setEditing({ mode: "add", id: c.categoryId })}>+ Con</button>
          {!isRoot && (
            <>
              <button type="button" className={btn.ghost} onClick={() => setEditing({ mode: "edit", id: c.categoryId })}>Sửa</button>
              <button
                type="button"
                className={btn.danger}
                onClick={() => confirm(`Xóa danh mục "${c.name}"?`) && run(() => api.del(`/categories/${c.categoryId}`), "Đã xóa")}
              >
                Xóa
              </button>
            </>
          )}
        </div>
        {isEditing && editing.mode === "edit" && (
          <CategoryForm
            initial={{ ...EMPTY, ...c }}
            onCancel={() => setEditing(null)}
            onSave={(f) => run(() => api.put(`/categories/${c.categoryId}`, f), "Đã cập nhật")}
          />
        )}
        {isEditing && editing.mode === "add" && (
          <CategoryForm
            initial={EMPTY}
            parentName={c.name}
            onCancel={() => setEditing(null)}
            onSave={(f) => run(() => api.post("/categories", { ...f, parentId: c.categoryId }), "Đã thêm danh mục")}
          />
        )}
        <ul className="p-0 m-0">{children(c.categoryId).map((child) => renderNode(child, depth + 1))}</ul>
      </li>
    );
  };

  return (
    <div className="max-w-4xl">
      <PageHeader title="Danh mục" />
      <p className="text-sm text-zinc-600">
        Danh mục cấp 1 dưới <b>Dự án</b> hiện thành menu (vd: Thiết Kế, Thi Công); cấp 2 là menu con (vd: Nội Thất); cấp 3 là bộ lọc trên trang danh mục.
      </p>
      <ul className="bg-white rounded-xl shadow-sm p-4 m-0">{children(null).map((root) => renderNode(root, 0))}</ul>
      <Notice notice={notice} />
    </div>
  );
}
