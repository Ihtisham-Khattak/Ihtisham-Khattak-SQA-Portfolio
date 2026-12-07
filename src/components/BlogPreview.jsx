import { ArrowUpRight, Clock } from "lucide-react";
import Chapter, { SecTitle } from "./Chapter";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";
import { blogPosts, formatPostDate } from "../data/blogData";
import "./BlogPreview.css";

const BlogPreview = () => {
  const latest = blogPosts.slice(0, 3);

  return (
    <Chapter id="articles" labelledBy="articles-title">
      <Reveal className="sec-head has-aside">
        <SecTitle id="articles-title" lead="Notes from the" tail="test bench." />
        <p className="sec-aside">
          Field notes on Playwright, API contracts, AI/LLM evaluation, and defects that slip past
          green suites.
        </p>
      </Reveal>

      <RevealGroup as="ul" className="articles-preview-grid">
        {latest.map((post) => (
          <RevealItem as="li" key={post.slug} className="bezel article-preview-card">
            <a className="bezel-in article-preview-in" href={`/blog/${post.slug}`}>
              <p className="article-preview-meta">
                <span className="post-cat">{post.category}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                <span aria-hidden="true">·</span>
                <span className="article-preview-read">
                  <Clock size={13} strokeWidth={1.8} aria-hidden="true" />
                  {post.readTime} min
                </span>
              </p>
              <h3 className="article-preview-title">{post.title}</h3>
              <p className="article-preview-excerpt">{post.excerpt}</p>
              <span className="article-preview-more">
                Read the note
                <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
              </span>
            </a>
          </RevealItem>
        ))}
      </RevealGroup>

      <Reveal className="articles-preview-foot" delay={0.08}>
        <a href="/blog" className="btn btn-ghost">
          Read all {blogPosts.length} technical notes
          <ArrowUpRight size={16} strokeWidth={1.7} aria-hidden="true" />
        </a>
      </Reveal>
    </Chapter>
  );
};

export default BlogPreview;
