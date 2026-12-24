"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { api, revalidate } from "@/lib/clientApi";
import { btn, inputCls, Notice, PageHeader, useNotice } from "./ui";

const LABEL = { project: { title: "Dự án", base: "/management/du-an", publicBase: "/du-an" }, post: { title: "Tin tức", base: "/management/tin-tuc", publicBase: "/tin-tuc" } };

export default function PostsTable({ kind }) {
  const meta = LABEL[kind];
  const [data, setData] = useState(null);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [notice, show] = useNotice();

  const load = useCallback(async () => {
    const q = new URLSearchParams({ kind, pageNumber: page, pageSize: 20 });
    if (query) q.set("title", query);
    try {
      setData(await api.get(`/posts?${q}`));
    } catch (err) {
      show(err.message, true);
    }
  }, [kind, page, query]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { load(); }, [load]);

  const act = async (fn, message) => {
    try {
      await fn();
      await revalidate(["posts"]);
      show(message);
      load();
    } catch (err) {
      show(err.message, true);
    }
  };

  return (
    <div>
      <PageHeader title={meta.title}>
        <Link href={`${meta.base}/moi`} className={btn.primary}>+ Thêm {meta.title.toLowerCase()}</Link>
      </PageHeader>

      <form className="flex gap-2 mb-4 max-w-md" onSubmit={(e) => { e.preventDefault(); setPage(1); setQuery(search.trim()); }}>
        <input className={inputCls} placeholder="Tìm theo tiêu đề..." value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Tìm theo tiêu đề" />
        <button className={btn.ghost} type="submit">Tìm</button>
      </form>

      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-zinc-50 text-left text-zinc-600">
            <tr>
              <th className="p-3 w-20">Ảnh</th>
              <th className="p-3">Tiêu đề</th>
              <th className="p-3">Danh mục</th>
              <th className="p-3">Ngày tạo</th>
              <th className="p-3 text-center">Nổi bật</th>
              <th className="p-3 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {!data && <tr><td colSpan={6} className="p-6 text-center text-zinc-500">Đang tải...</td></tr>}
            {data?.items.length === 0 && <tr><td colSpan={6} className="p-6 text-center text-zinc-500">Chưa có dữ liệu.</td></tr>}
            {data?.items.map((p) => (
              <tr key={p.postId} className="border-t border-zinc-100 align-middle">
                <td className="p-3">{p.images ? <img src={p.images} alt="" className="w-16 h-12 object-cover rounded" /> : <div className="w-16 h-12 bg-zinc-100 rounded" />}</td>
                <td className="p-3 font-medium">
                  <Link href={`${meta.base}/${p.postId}`} className="text-zinc-900 hover:text-teal-700">{p.title}</Link>
                  <div className="text-xs text-zinc-400">/{p.slug}</div>
                </td>
                <td className="p-3">{p.categoryName}</td>
                <td className="p-3 whitespace-nowrap">{new Date(p.createDate).toLocaleDateString("vi-VN")}</td>
                <td className="p-3 text-center">
                  <button
                    type="button"
                    aria-pressed={p.isFavourite}
                    aria-label={p.isFavourite ? "Bỏ nổi bật" : "Đánh dấu nổi bật (tối đa 3, hiện ở trang chủ)"}
                    title="Hiện ở trang chủ (tối đa 3)"
                    className={`text-xl ${p.isFavourite ? "text-amber-500" : "text-zinc-300 hover:text-amber-400"}`}
                    onClick={() => act(() => api.put(`/posts/${p.postId}/favourite`), p.isFavourite ? "Đã bỏ nổi bật" : "Đã đánh dấu nổi bật")}
                  >
                    ★
                  </button>
                </td>
                <td className="p-3">
                  <div className="flex gap-2 justify-end">
                    <a href={`${meta.publicBase}/${p.slug}`} target="_blank" className={btn.ghost}>Xem</a>
                    <Link href={`${meta.base}/${p.postId}`} className={btn.ghost}>Sửa</Link>
                    <button
                      type="button"
                      className={btn.danger}
                      onClick={() => confirm(`Xóa "${p.title}"? Ảnh đã tải lên cũng sẽ bị xóa.`) && act(() => api.del(`/posts/${p.postId}`), "Đã xóa")}
                    >
                      Xóa
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {data && data.totalPages > 1 && (
        <nav className="flex items-center gap-2 mt-4" aria-label="Phân trang">
          <button type="button" className={btn.ghost} disabled={!data.hasPrevious} onClick={() => setPage(page - 1)}>‹ Trước</button>
          <span className="text-sm">Trang {data.pageNumber}/{data.totalPages}</span>
          <button type="button" className={btn.ghost} disabled={!data.hasNext} onClick={() => setPage(page + 1)}>Sau ›</button>
        </nav>
      )}
      <Notice notice={notice} />
    </div>
  );
}
