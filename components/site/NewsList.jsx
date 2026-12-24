"use client";
import { useState } from "react";
import PostList from "./PostList";
import { api } from "@/lib/clientApi";

// First page is server-rendered. "More News" is a real link to ?trang=N (crawlable);
// with JS it appends the next page in place, like the original button.
export default function NewsList({ initial, pageSize }) {
  const [posts, setPosts] = useState(initial.items);
  const [page, setPage] = useState(initial.pageNumber);
  const [loading, setLoading] = useState(false);
  const hasMore = page < initial.totalPages;

  const loadMore = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await api.get(`/posts?kind=post&pageNumber=${page + 1}&pageSize=${pageSize}`);
      setPosts((p) => [...p, ...data.items]);
      setPage(data.pageNumber);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PostList posts={posts} />
      {hasMore && (
        <div className="col-lg-12 text-center" style={{ marginBottom: 50 }}>
          <a href={`/tin-tuc?trang=${page + 1}`} className="button" onClick={loadMore} aria-disabled={loading}>
            More News
          </a>
        </div>
      )}
    </>
  );
}
