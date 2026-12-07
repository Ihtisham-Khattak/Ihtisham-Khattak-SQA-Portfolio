import { useEffect } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock, PenLine } from "lucide-react";
import { blogPosts, formatPostDate, getPostBySlug } from "../data/blogData";
import { portfolioData } from "../data/portfolioData";
import { applyPageSeo, buildBlogPostJsonLd } from "../utils/seo";
import { Reveal } from "./Reveal";
import "./BlogPost.css";

function slugifyHeading(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const CATEGORY_LINKS = {
  "Software Quality Assurance": {
    service: { slug: "software-quality-assurance", label: "Software QA Services" },
    tool: { slug: "bug-report-generator", label: "Bug Report Generator" },
  },
  "Test Automation": {
    service: { slug: "test-automation", label: "Playwright & Cypress Automation" },
    tool: { slug: "qa-coverage-calculator", label: "QA Coverage Calculator" },
  },
  "API Testing": {
    service: { slug: "api-performance-testing", label: "API & Performance Testing" },
    tool: { slug: "api-testing-checklist", label: "API & OWASP Checklist" },
  },
  "AI and LLM Testing": {
    service: { slug: "ai-testing", label: "AI & LLM Testing Services" },
    tool: { slug: "ai-testing-checklist", label: "AI Testing Checklist" },
  },
  "Agentic AI and MCP Testing": {
    service: { slug: "ai-testing", label: "AI & Agentic QA Services" },
    tool: { slug: "ai-testing-checklist", label: "AI Testing Checklist" },
  },
  "Application Security Testing": {
    service: { slug: "security-testing", label: "Application Security Testing" },
    tool: { slug: "api-testing-checklist", label: "API & OWASP Checklist" },
  },
  "Performance Testing": {
    service: { slug: "api-performance-testing", label: "k6 & JMeter Performance Testing" },
    tool: { slug: "qa-coverage-calculator", label: "QA Coverage Calculator" },
  },
  "DevOps and CI/CD": {
    service: { slug: "test-automation", label: "CI/CD Test Automation" },
    tool: { slug: "qa-coverage-calculator", label: "QA Coverage Calculator" },
  },
};

function Block({ block }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 id={slugifyHeading(block.text)} className="post-h2">
          {block.text}
        </h2>
      );
    case "list":
      return block.ordered ? (
        <ol className="post-list is-ordered">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      ) : (
        <ul className="post-list">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote className="post-quote">
          <p>{block.text}</p>
          {block.cite && <cite>{block.cite}</cite>}
        </blockquote>
      );
    case "code":
      return (
        <pre className="post-code">
          <code>{block.code}</code>
        </pre>
      );
    default:
      return <p className="post-p">{block.text}</p>;
  }
}

function PostLink({ post, direction }) {
  if (!post) return null;
  const newer = direction === "newer";
  return (
    <a className="post-nav-link" href={`/blog/${post.slug}`}>
      <span className="post-nav-dir">
        {newer ? (
          <ArrowLeft size={14} strokeWidth={1.8} aria-hidden="true" />
        ) : null}
        {newer ? "Newer note" : "Older note"}
        {newer ? null : <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />}
      </span>
      <span className="post-nav-title">{post.title}</span>
      <span className="post-nav-meta">
        {post.category} · {formatPostDate(post.date)}
      </span>
    </a>
  );
}

const BlogPost = ({ slug }) => {
  const post = getPostBySlug(slug);
  const index = post ? blogPosts.findIndex((p) => p.slug === post.slug) : -1;
  const newer = index > 0 ? blogPosts[index - 1] : null;
  const older = index >= 0 ? blogPosts[index + 1] ?? null : null;

  const related = post
    ? blogPosts
        .filter((p) => p.slug !== post.slug)
        .map((p) => ({
          post: p,
          score:
            (p.category === post.category ? 2 : 0) +
            (p.tags || []).filter((t) => (post.tags || []).includes(t)).length,
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, 2)
        .map((item) => item.post)
    : [];

  useEffect(() => {
    if (!post) return undefined;
    applyPageSeo({
      title: `${post.title} | Ihtisham Khattak`,
      description: post.excerpt,
      path: `/blog/${post.slug}`,
      type: "article",
      jsonLd: buildBlogPostJsonLd(post, portfolioData.personal),
    });
    window.scrollTo({ top: 0, behavior: "auto" });
    return undefined;
  }, [post]);

  if (!post) return null;
  const ctxLinks = CATEGORY_LINKS[post.category] || CATEGORY_LINKS["Software Quality Assurance"];

  return (
    <article className="post">
      <header className="post-hero">
        <div className="container post-hero-inner">
          <Reveal>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span aria-hidden="true">/</span>
              <a href="/blog">Blog</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{post.title}</span>
            </nav>
            <a href="/blog" className="post-back">
              <ArrowLeft size={15} strokeWidth={1.8} aria-hidden="true" />
              All notes
            </a>

            <p className="post-meta">
              <span className="post-cat">{post.category}</span>
              <span className="post-sep" aria-hidden="true">
                /
              </span>
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              <span className="post-sep" aria-hidden="true">
                /
              </span>
              <span className="post-read">
                <Clock size={13} strokeWidth={1.8} aria-hidden="true" />
                {post.readTime} min read
              </span>
            </p>

            <h1 className="post-title">{post.title}</h1>
            <p className="post-excerpt">{post.excerpt}</p>

            <p className="post-byline">
              <PenLine size={14} strokeWidth={1.8} aria-hidden="true" />
              Written by Ihtisham Khattak, Senior QA Engineer
            </p>
          </Reveal>
        </div>
      </header>

      <div className="container post-layout">
        <Reveal as="div" className="post-body">
          {post.body.map((block, i) => (
            <Block key={`${block.type}-${i}`} block={block} />
          ))}

          <ul className="chips post-tags" aria-label="Filed under">
            {post.tags.map((tag) => (
              <li key={tag} className="tag">
                {tag}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal as="aside" className="post-aside" delay={0.06} aria-label="About this note">
          <div className="bezel">
            <div className="bezel-in post-aside-in">
              <p className="label-caps">In this note</p>
              <ul className="post-toc">
                {post.body
                  .filter((block) => block.type === "h2")
                  .map((block) => (
                    <li key={block.text}>
                      <a href={`#${slugifyHeading(block.text)}`}>{block.text}</a>
                    </li>
                  ))}
                <li>
                  <a href="#takeaways-title">Takeaways</a>
                </li>
              </ul>

              <p className="post-aside-text">
                Testing something that talks back, or a suite that no longer tells you the truth?
                That is the conversation I like.
              </p>

              <a className="btn btn-primary btn-sm post-aside-cta" href={`/${ctxLinks.service.slug}`}>
                <span className="btn-label">
                  {ctxLinks.service.label}
                  <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </span>
              </a>
              <a className="link-accent post-aside-tools" href={`/tools/${ctxLinks.tool.slug}`}>
                Try {ctxLinks.tool.label}
                <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="container">
        <section className="post-takeaways" aria-labelledby="takeaways-title">
          <h2 id="takeaways-title" className="post-takeaways-title">
            Takeaways
          </h2>
          <ul className="post-list is-takeaway">
            {post.takeaways.map((takeaway) => (
              <li key={takeaway}>{takeaway}</li>
            ))}
          </ul>
        </section>

        {related.length > 0 && (
          <section className="post-related" aria-labelledby="related-title">
            <h2 id="related-title" className="post-related-title">
              Related notes
            </h2>
            <div className="post-related-grid">
              {related.map((item) => (
                <a key={item.slug} className="bezel post-related-card" href={`/blog/${item.slug}`}>
                  <div className="bezel-in post-related-in">
                    <span className="post-cat">{item.category}</span>
                    <h3>{item.title}</h3>
                    <p>{item.excerpt}</p>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

        <nav className="post-nav" aria-label="More notes">
          <PostLink post={older} direction="older" />
          <PostLink post={newer} direction="newer" />
        </nav>

        <a href="/blog" className="link-accent post-nav-all">
          <ArrowLeft size={15} strokeWidth={1.8} aria-hidden="true" />
          Back to all notes
        </a>
      </div>
    </article>
  );
};

export default BlogPost;
