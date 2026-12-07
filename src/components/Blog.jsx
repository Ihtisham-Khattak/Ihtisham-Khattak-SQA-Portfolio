import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { blogPosts, formatPostDate } from "../data/blogData";
import { applyPageSeo, buildBlogIndexJsonLd } from "../utils/seo";
import { Reveal } from "./Reveal";
import "./Blog.css";

export const POSTS_PER_PAGE = 10;

function readPageParam() {
  const raw = Number(new URLSearchParams(window.location.search).get("page"));
  return Number.isInteger(raw) && raw >= 1 ? raw : 1;
}

function pageHref(page) {
  return page === 1 ? "/blog" : `/blog?page=${page}`;
}

// 1 … 4 5 6 … 12, always with the first, last and the pages around the current one.
function pageList(total, current) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = new Set([1, total, current - 1, current, current + 1]);
  const list = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const withGaps = [];
  list.forEach((p, i) => {
    if (i > 0 && p - list[i - 1] > 1) withGaps.push("gap");
    withGaps.push(p);
  });
  return withGaps;
}

function PostCard({ post, featured = false }) {
  return (
    <article className={`bezel post-card${featured ? " is-featured" : ""}`}>
      <a className="bezel-in post-card-in" href={`/blog/${post.slug}`}>
        <p className="post-card-meta">
          <span className="post-cat">{post.category}</span>
          <span className="post-dot" aria-hidden="true" />
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          <span className="post-dot" aria-hidden="true" />
          <span className="post-read">
            <Clock size={13} strokeWidth={1.8} aria-hidden="true" />
            {post.readTime} min
          </span>
        </p>

        <h3 className="post-card-title">{post.title}</h3>
        <p className="post-card-excerpt">{post.excerpt}</p>

        <span className="post-card-more">
          Read the note
          <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
        </span>
      </a>
    </article>
  );
}

function Pagination({ page, total, totalPosts }) {
  const first = (page - 1) * POSTS_PER_PAGE + 1;
  const last = Math.min(page * POSTS_PER_PAGE, totalPosts);
  const items = pageList(total, page);

  return (
    <nav className="pagination" aria-label="Blog pages">
      <p className="pagination-status" aria-live="polite">
        Showing <strong>{first}</strong>–<strong>{last}</strong> of {totalPosts} notes
      </p>

      <ul className="pagination-list">
        <li>
          {page > 1 ? (
            <a className="page-step" href={pageHref(page - 1)} rel="prev">
              <ArrowLeft size={15} strokeWidth={1.8} aria-hidden="true" />
              Newer
            </a>
          ) : (
            <span className="page-step is-disabled" aria-disabled="true">
              <ArrowLeft size={15} strokeWidth={1.8} aria-hidden="true" />
              Newer
            </span>
          )}
        </li>

        {items.map((item, index) =>
          item === "gap" ? (
            <li key={`gap-${index}`} className="page-gap" aria-hidden="true">
              …
            </li>
          ) : (
            <li key={item}>
              <a
                className={`page-num${item === page ? " is-current" : ""}`}
                href={pageHref(item)}
                aria-current={item === page ? "page" : undefined}
                aria-label={`Page ${item} of ${total}`}
              >
                {item}
              </a>
            </li>
          )
        )}

        <li>
          {page < total ? (
            <a className="page-step" href={pageHref(page + 1)} rel="next">
              Older
              <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </a>
          ) : (
            <span className="page-step is-disabled" aria-disabled="true">
              Older
              <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </span>
          )}
        </li>
      </ul>
    </nav>
  );
}

const Blog = () => {
  const categories = ["All", ...new Set(blogPosts.map((p) => p.category))];
  const [selectedCategory, setSelectedCategory] = useState("All");
  const filteredPosts =
    selectedCategory === "All"
      ? blogPosts
      : blogPosts.filter((p) => p.category === selectedCategory);
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const requested = readPageParam();
  const page = Math.min(Math.max(requested, 1), totalPages);
  const start = (page - 1) * POSTS_PER_PAGE;
  const posts = filteredPosts.slice(start, start + POSTS_PER_PAGE);

  useEffect(() => {
    const title =
      page > 1
        ? `Notes, page ${page} | Ihtisham Khattak`
        : "Technical Notes on QA, Test Automation & AI Testing | Ihtisham Khattak";
    applyPageSeo({
      title,
      description:
        "Field notes on Playwright, Cypress, API testing, AI/LLM quality assurance, security, and software testing strategy.",
      path: page > 1 ? `/blog?page=${page}` : "/blog",
      jsonLd: buildBlogIndexJsonLd(filteredPosts),
    });
  }, [page, filteredPosts]);

  // A hand-typed page=99 still shows the last page; make the address bar agree.
  useEffect(() => {
    if (requested === page) return;
    const url = new URL(window.location.href);
    if (page === 1) url.searchParams.delete("page");
    else url.searchParams.set("page", String(page));
    window.history.replaceState({}, "", url);
  }, [requested, page]);

  return (
    <div className="blog">
      <section className="blog-hero" aria-labelledby="blog-title">
        <div className="container">
          <Reveal className="blog-hero-inner">
            <p className="pill blog-pill">
              <span className="pill-dot" aria-hidden="true" />
              Notes from the test bench
            </p>

            <h1 id="blog-title" className="blog-title">
              What the suite <span className="tail">never caught.</span>
            </h1>

            <p className="blog-lead lead">
              Short, specific writing on finding defects before users do: automation that stays
              trustworthy, API contracts, LLM behaviour, and the unglamorous detection work in
              between.
            </p>

            <div className="blog-hero-foot">
              <span className="blog-count">
                {filteredPosts.length} notes · {totalPages} {totalPages === 1 ? "page" : "pages"}
              </span>
            </div>

            <div className="blog-filters" role="group" aria-label="Filter notes by category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`blog-filter-btn${selectedCategory === cat ? " is-active" : ""}`}
                  aria-pressed={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="blog-list" aria-label="All notes">
        <div className="container">
          {posts.length ? (
            <div className="post-grid">
              {posts.map((post, index) => (
                <Reveal
                  key={post.slug}
                  delay={index * 0.05}
                  className="post-grid-item"
                >
                  <PostCard post={post} featured={post.featured && page === 1} />
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="blog-empty">No notes on this page yet.</p>
          )}

          {totalPages > 1 && (
            <Pagination page={page} total={totalPages} totalPosts={filteredPosts.length} />
          )}
        </div>
      </section>
    </div>
  );
};

export default Blog;
