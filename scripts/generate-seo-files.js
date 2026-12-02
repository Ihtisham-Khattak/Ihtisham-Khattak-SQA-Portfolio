import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import process from "node:process";
import { loadEnv } from "vite";
import { blogPosts } from "../src/data/blogData.js";

const NON_PUBLISHED_STATUSES = new Set(["draft", "deleted", "private", "unpublished"]);
const SITEMAP_NAMESPACE = "http://www.sitemaps.org/schemas/sitemap/0.9";

export function normalizeSiteUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error("SITE_URL must be an absolute production URL.");
  }

  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error("SITE_URL must be an HTTPS origin without credentials, path, query, or hash.");
  }

  return url.origin;
}

export function getIndexablePosts(posts) {
  if (!Array.isArray(posts)) return [];

  const seenSlugs = new Set();
  return posts.filter((post) => {
    if (!post || typeof post.slug !== "string") return false;
    const slug = post.slug.trim();
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(slug) || seenSlugs.has(slug)) return false;

    const status = typeof post.status === "string" ? post.status.toLowerCase() : null;
    if (
      post.published === false ||
      post.draft === true ||
      post.deleted === true ||
      post.deletedAt ||
      post.noindex === true ||
      post.indexable === false ||
      (status !== null && (status !== "published" || NON_PUBLISHED_STATUSES.has(status)))
    ) {
      return false;
    }

    seenSlugs.add(slug);
    return true;
  });
}

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function validLastModified(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  const normalized = value.trim();
  const match =
    /^(\d{4})-(\d{2})-(\d{2})(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-](?:0\d|1\d|2[0-3]):[0-5]\d))?$/i.exec(
      normalized
    );
  if (!match) return null;

  const [, yearText, monthText, dayText] = match;
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  const leapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const daysInMonth = [31, leapYear ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (month < 1 || month > 12 || day < 1 || day > daysInMonth[month - 1]) return null;
  if (!normalized.includes("T")) return normalized;

  const timestamp = Date.parse(normalized);
  return Number.isNaN(timestamp) ? null : new Date(timestamp).toISOString();
}

export function createSitemapXml(posts, siteUrl) {
  const origin = normalizeSiteUrl(siteUrl);
  const entries = [
    { path: "/" },
    { path: "/blog" },
    ...getIndexablePosts(posts).map((post) => ({
      path: `/blog/${encodeURIComponent(post.slug.trim())}`,
      lastModified: validLastModified(post.lastModified),
    })),
  ];
  const seenUrls = new Set();
  const uniqueEntries = entries.filter(({ path }) => {
    const loc = new URL(path, origin).href;
    if (seenUrls.has(loc)) return false;
    seenUrls.add(loc);
    return true;
  });
  const urls = uniqueEntries
    .map(({ path, lastModified }) => {
      const loc = escapeXml(new URL(path, origin).href);
      const lastmod = lastModified ? `\n    <lastmod>${escapeXml(lastModified)}</lastmod>` : "";
      return `  <url>\n    <loc>${loc}</loc>${lastmod}\n  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="${SITEMAP_NAMESPACE}">\n${urls}\n</urlset>\n`;
}

export function createRobotsTxt(existingRobots, siteUrl) {
  const origin = normalizeSiteUrl(siteUrl);
  const rules = existingRobots
    .split(/\r?\n/)
    .filter((line) => !/^\s*Sitemap\s*:/i.test(line))
    .join("\n")
    .trimEnd();
  return `${rules}\nSitemap: ${new URL("/sitemap.xml", origin).href}\n`;
}

export async function generateSeoFiles() {
  const env = loadEnv("production", process.cwd(), "");
  const siteUrl = normalizeSiteUrl(process.env.SITE_URL || env.SITE_URL);
  const robotsPath = resolve("public/robots.txt");
  const [existingRobots] = await Promise.all([readFile(robotsPath, "utf8")]);

  await Promise.all([
    writeFile(resolve("dist/sitemap.xml"), createSitemapXml(blogPosts, siteUrl), "utf8"),
    writeFile(resolve("dist/robots.txt"), createRobotsTxt(existingRobots, siteUrl), "utf8"),
  ]);
  console.log(`Generated sitemap.xml and robots.txt for ${siteUrl}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  await generateSeoFiles();
}
