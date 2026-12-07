import assert from "node:assert/strict";
import test from "node:test";
import {
  createRobotsTxt,
  createSitemapXml,
  getIndexablePosts,
  normalizeSiteUrl,
  renderRouteHtml,
} from "./generate-seo-files.js";

test("normalizes the production origin and rejects non-origin URLs", () => {
  assert.equal(normalizeSiteUrl("https://ihtisham.site/"), "https://ihtisham.site");
  assert.throws(() => normalizeSiteUrl("http://ihtisham.site"), /HTTPS origin/);
  assert.throws(() => normalizeSiteUrl("https://ihtisham.site/blog"), /HTTPS origin/);
});

test("selects only published, indexable posts and removes duplicate slugs", () => {
  const posts = getIndexablePosts([
    { slug: "published" },
    { slug: "draft", status: "draft" },
    { slug: "deleted", deleted: true },
    { slug: "private", published: false },
    { slug: "noindex", noindex: true },
    { slug: "duplicate" },
    { slug: "duplicate" },
    { slug: "not-a-route/slash" },
  ]);

  assert.deepEqual(posts.map(({ slug }) => slug), ["published", "duplicate"]);
});

test("creates canonical, unique sitemap URLs and omits unavailable last-modified metadata", () => {
  const xml = createSitemapXml(
    [
      { slug: "published" },
      { slug: "draft", status: "draft" },
      { slug: "updated", lastModified: "2026-11-30" },
      { slug: "impossible-date", lastModified: "2026-02-31" },
      { slug: "invalid-date", lastModified: "not-a-date" },
    ],
    "https://ihtisham.site"
  );

  assert.equal((xml.match(/<loc>/g) ?? []).length, 6);
  assert.match(xml, /<loc>https:\/\/ihtisham\.site\/blog\/published<\/loc>/);
  assert.doesNotMatch(xml, /\/blog\/draft/);
  assert.match(xml, /<lastmod>2026-11-30<\/lastmod>/);
  assert.equal((xml.match(/<lastmod>/g) ?? []).length, 1);
});

test("keeps the homepage and blog listing when the post collection is empty", () => {
  const xml = createSitemapXml([], "https://ihtisham.site");

  assert.equal((xml.match(/<loc>/g) ?? []).length, 2);
  assert.match(xml, /<loc>https:\/\/ihtisham\.site\/<\/loc>/);
  assert.match(xml, /<loc>https:\/\/ihtisham\.site\/blog<\/loc>/);
});

test("adds one production sitemap directive without removing existing robots rules", () => {
  const robots = createRobotsTxt(
    "User-agent: *\nAllow: /\nSitemap: https://old.example/sitemap.xml\n",
    "https://ihtisham.site"
  );

  assert.match(robots, /User-agent: \*\nAllow: \//);
  assert.equal((robots.match(/^Sitemap:/gm) ?? []).length, 1);
  assert.match(robots, /Sitemap: https:\/\/ihtisham\.site\/sitemap\.xml/);
});

test("includes tools hub and tool pages when tools are provided", () => {
  const xml = createSitemapXml([], "https://ihtisham.site", [
    { slug: "qa-coverage-calculator" },
    { slug: "ai-testing-checklist" },
  ]);

  assert.equal((xml.match(/<loc>/g) ?? []).length, 5);
  assert.match(xml, /<loc>https:\/\/ihtisham\.site\/tools<\/loc>/);
  assert.match(xml, /<loc>https:\/\/ihtisham\.site\/tools\/qa-coverage-calculator<\/loc>/);
});

test("renders route-specific SEO tags and JSON-LD into static HTML shells", () => {
  const template = `<!doctype html><html><head><title>Default</title><meta name="description" content="Default" /><link rel="canonical" href="https://ihtisham.site/" /><meta property="og:type" content="website" /><meta property="og:url" content="https://ihtisham.site/" /><meta property="og:title" content="Default" /><meta property="og:description" content="Default" /><meta name="twitter:title" content="Default" /><meta name="twitter:description" content="Default" /><script id="seo-jsonld" type="application/ld+json">{}</script></head><body></body></html>`;
  const rendered = renderRouteHtml(template, {
    origin: "https://ihtisham.site",
    path: "/blog/test-post",
    type: "article",
    title: "Test Post | Ihtisham Khattak",
    description: "Post summary",
    jsonLd: { "@type": "BlogPosting", headline: "Test Post" },
  });

  assert.match(rendered, /<title>Test Post \| Ihtisham Khattak<\/title>/);
  assert.match(rendered, /<link rel="canonical" href="https:\/\/ihtisham\.site\/blog\/test-post" \/>/);
  assert.match(rendered, /<meta property="og:type" content="article" \/>/);
  assert.match(rendered, /"@type":"BlogPosting"/);
});
