import Link from "next/link";
import "@/styles/site/PostList.css";
import { imgProps } from "@/lib/img";

const formatDate = (d) => new Date(d).toLocaleDateString("vi-VN", { day: "numeric", month: "numeric", year: "numeric" });

export default function PostList({ posts = [] }) {
  return (
    <div className="nl-grid">
      {posts.map((post) => (
        <Link key={post.postId} href={`/tin-tuc/${post.slug}`}>
          <span>{post.images && <img {...imgProps(post.images, { width: 828, ratio: 0.625, sizes: "(max-width: 768px) 100vw, 33vw" })} alt={post.title} loading="lazy" />}</span>
          <time dateTime={post.createDate}>{formatDate(post.createDate)}</time>
          <h3>{post.title}</h3>
          <p>{post.excerpt}</p>
        </Link>
      ))}
    </div>
  );
}
