"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate, motion, MotionConfig, useInView, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import "@/styles/site/HomeNew.css";
import PostList from "./PostList";
import ViewCursor from "./ViewCursor";
import YouTubeFacade from "./YouTubeFacade";
import { safeUrl, youtubeEmbed } from "@/lib/content";
import { Lines, Reveal, two } from "./Motion";
import { blurBg, imgProps } from "@/lib/img";

const SLIDE_MS = 6000;
function Hero({ content }) {
  const slides = content.slides.map((s) => safeUrl(s.image)).filter(Boolean);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const still = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", still ? "0%" : "22%"]);

  useEffect(() => {
    if (paused || still || slides.length < 2) return;
    const id = setInterval(() => setActive((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => clearInterval(id);
  }, [paused, still, slides.length]);

  return (
    <section className="hx-hero" ref={ref}>
      <motion.div className="hx-hero-media" style={{ y }}>
        {slides.map((src, i) => (
          <img key={src} {...imgProps(src, { width: 1920, sizes: "100vw" })} alt="" className={i === active ? "on" : ""} loading={i ? "lazy" : "eager"} />
        ))}
      </motion.div>
      <div className="hx-hero-text">
        <h1>{content.heroTitle}</h1>
        <p>{content.heroText}</p>
        <a className="hx-btn" href="#du-an-noi-bat">Khám phá dự án</a>
      </div>
      <a className="hx-down" href="#ve-chung-toi">Cuộn xuống<i aria-hidden="true" /></a>
      {slides.length > 1 && (
        // Moving pictures need a way to stop (WCAG 2.2.2); the counter doubles as that switch.
        <button type="button" className="hx-count" onClick={() => setPaused(!paused)} aria-label={paused ? "Chạy ảnh" : "Dừng ảnh"} title={paused ? "Chạy ảnh" : "Dừng ảnh"}>{two(active + 1)} / {two(slides.length)}</button>
      )}
    </section>
  );
}

// The real figure is in the HTML; it counts up once when scrolled to.
function Count({ value }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true });
  const still = useReducedMotion();
  const end = Number(value) || 0;
  const text = (v) => `${Math.round(v).toLocaleString("vi-VN")}+`;
  useEffect(() => {
    if (!seen || still) return;
    const run = animate(0, end, { duration: 2, ease: "easeOut", onUpdate: (v) => { ref.current.textContent = text(v); } });
    return () => run.stop();
  }, [seen, still, end]);
  return <dd ref={ref}>{text(end)}</dd>;
}

// Desktop: the active row's picture fills the section. Phones: each row carries its own picture (CSS).
function Services({ cards }) {
  const [active, setActive] = useState(0);
  return (
    <section className="hx-services" aria-label="Lĩnh vực">
      <ul>
        {cards.map((c, i) => (
          <li key={i} className={i === active ? "on" : ""}>
            <Link href={safeUrl(c.link) || "/"} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)}>
              <img {...imgProps(safeUrl(c.image), { width: 1920, sizes: "100vw" })} alt="" loading="lazy" />
              <small>{two(i + 1)}</small> <span>{c.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Project({ project }) {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], still ? ["0%", "0%"] : ["-7%", "7%"]);
  return (
    <Link href={`/du-an/${project.slug}`} className="hx-project" ref={ref} data-view>
      <span className="hx-project-frame" style={blurBg(project.images)}>
        <motion.span className="hx-project-move" style={{ y }}>
          <img {...imgProps(project.images || "/assets/img/background/project.jpg", { width: 1200, sizes: "(max-width: 800px) 100vw, 60vw" })} alt={project.title} loading="lazy" />
        </motion.span>
      </span>
      <h3>{project.title}</h3>
      <p>{[project.area, project.location].filter(Boolean).join(" · ") || project.categoryName}</p>
    </Link>
  );
}

// The bar follows the scroll until a step is clicked; scrolling on takes over again.
function Process({ title, steps }) {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 55%", "end 85%"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(steps.length - 1, Math.floor(v * steps.length))));
  return (
    <section className="hx-process" ref={ref}>
      <Reveal><h2>{title}</h2></Reveal>
      <div className="hx-process-media" aria-hidden="true">
        {steps.map((s, i) => (
          <img key={i} {...imgProps(safeUrl(s.image), { width: 1920, sizes: "100vw" })} alt="" className={i === active ? "on" : ""} loading="lazy" />
        ))}
      </div>
      <ul style={{ "--n": steps.length, "--p": (active + 1) / steps.length }}>
        {steps.map((s, i) => (
          <li key={i} className={i <= active ? "on" : ""} aria-current={i === active ? "step" : undefined}>
            <button type="button" onClick={() => setActive(i)}><b>{two(i + 1)}</b> {s.title}</button>
            <p>{s.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

// Data comes from the server page (SSR) so the projects and news are in the initial HTML.
export default function HomeView({ content, companyName, projectData, postData }) {
  const video = youtubeEmbed(content.youtubeVideo);
  return (
    <MotionConfig reducedMotion="user"><div className="hx">
      <Hero content={content} />

      <section className="hx-about" id="ve-chung-toi">
        <Lines>{content.aboutTitle}</Lines>
        <Reveal>
          <p>{content.aboutDescription}</p>
          <Link className="hx-link" href="/gioi-thieu">Về chúng tôi</Link>
        </Reveal>
        <dl>
          {content.stats.map((s, i) => (
            <div key={i}>
              <dt>{s.label}</dt>
              <Count value={s.value} />
            </div>
          ))}
        </dl>
        {content.statsDescription && <p className="hx-about-note">{content.statsDescription}</p>}
      </section>

      <Services cards={content.cards} />

      <section className="hx-projects" id="du-an-noi-bat">
        <Reveal className="hx-head"><h2>Dự án nổi bật</h2><Link className="hx-link" href="/du-an">Xem tất cả dự án</Link></Reveal>
        {projectData.length > 0 ? (
          <div className="hx-grid">{projectData.map((p) => <Project key={p.postId} project={p} />)}</div>
        ) : (
          <p>Đang cập nhật dự án.</p>
        )}
        {video && <div className="hx-video"><YouTubeFacade embedUrl={video} title={`Video giới thiệu ${companyName}`} /></div>}
      </section>

      {content.processSteps.length > 0 && <Process title={content.processTitle} steps={content.processSteps} />}

      {content.testimonials.length > 0 && (
        <section className="hx-section">
          <h2>Khách hàng nói gì</h2>
          <div className="hx-quotes">
            {content.testimonials.map((t, i) => (
              <figure key={i}><blockquote>{t.comment}</blockquote><figcaption>{t.name}{t.position && `, ${t.position}`}</figcaption></figure>
            ))}
          </div>
        </section>
      )}

      {content.partners.length > 0 && (
        <section className="hx-section">
          <h2>Đối tác</h2>
          <div className="hx-partners">{content.partners.map((p, i) => <img key={i} src={safeUrl(p.logo)} alt={p.alt || "Đối tác"} loading="lazy" />)}</div>
        </section>
      )}

      {postData.length > 0 && (
        <section className="hx-section hx-news">
          <Reveal><h2>Tin tức</h2></Reveal>
          <PostList posts={postData.slice(0, 3)} />
        </section>
      )}
      <ViewCursor />
    </div></MotionConfig>
  );
}
