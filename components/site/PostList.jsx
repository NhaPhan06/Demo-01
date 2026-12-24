import Link from "next/link";
import "@/styles/site/PostList.css";
import { bgUrl } from "@/lib/img";

const formatDate = (d) => new Date(d).toLocaleDateString("vi-VN", { day: "numeric", month: "numeric", year: "numeric" });

export default function PostList({ posts = [] }) {
  return (
    <div className="post-list">
      <div className="latest-news">
        <div className="container">
          <div className="row group-news mr-6 ml-6 justify-self-center">
            {posts.map((post) => {
              const href = `/tin-tuc/${post.slug}`;
              return (
                <article className="col-lg-4 col-md-6" key={post.postId}>
                  <div className="single-latest-news">
                    <Link href={href} aria-label={post.title} tabIndex={-1}>
                      <div className="latest-news-bg news-bg" style={{ backgroundImage: post.images ? `url(${bgUrl(post.images, 640)})` : undefined, borderRadius: 0 }} />
                    </Link>
                    <div className="news-text-box">
                      <h3 style={{ textAlign: "center" }}>
                        <Link href={href}>{post.title.length > 50 ? post.title.slice(0, 50) + "..." : post.title}</Link>
                      </h3>
                      <p className="blog-meta">
                        <span className="author"><i className="fas fa-globe" aria-hidden="true"></i> Admin</span>
                        <span className="date">
                          <i className="fas fa-calendar" aria-hidden="true"></i>{" "}
                          <time dateTime={post.createDate}>{formatDate(post.createDate)}</time>
                        </span>
                      </p>
                      <Link href={href} className="read-more-btn" aria-label={`Đọc tiếp: ${post.title}`}>
                        Đọc tiếp <i className="fas fa-angle-right" aria-hidden="true"></i>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
