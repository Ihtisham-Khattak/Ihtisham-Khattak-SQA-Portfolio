import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import process from "node:process";
import { loadEnv } from "vite";
import { blogPosts } from "../src/data/blogData.js";
import { toolsData } from "../src/data/toolsData.js";
import { servicesData } from "../src/data/servicesData.js";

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

function escapeHtmlAttr(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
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

export function createSitemapXml(posts, siteUrl, tools = [], services = []) {
  const origin = normalizeSiteUrl(siteUrl);
  const validTools = Array.isArray(tools)
    ? tools.filter((tool) => tool && typeof tool.slug === "string" && tool.slug.trim())
    : [];
  const validServices = Array.isArray(services)
    ? services.filter((s) => s && typeof s.slug === "string" && s.slug.trim())
    : [];
  const entries = [
    { path: "/" },
    ...validServices.map((s) => ({ path: `/${encodeURIComponent(s.slug.trim())}` })),
    { path: "/blog" },
    ...(validTools.length > 0 ? [{ path: "/tools" }] : []),
    ...validTools.map((tool) => ({ path: `/tools/${encodeURIComponent(tool.slug.trim())}` })),
    ...getIndexablePosts(posts).map((post) => ({
      path: `/blog/${encodeURIComponent(post.slug.trim())}`,
      lastModified: validLastModified(post.lastModified) || validLastModified(post.date),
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

export function renderRouteHtml(templateHtml, { title, description, path, type = "website", jsonLd, origin }) {
  const canonicalUrl = new URL(path, origin).href;
  const safeTitle = escapeHtmlAttr(title);
  const safeDesc = escapeHtmlAttr(description);
  const safeUrl = escapeHtmlAttr(canonicalUrl);

  let html = templateHtml
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${safeUrl}" />`
    )
    .replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:type" content="${escapeHtmlAttr(type)}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${safeUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );

  if (jsonLd) {
    const ldScript = `<script id="seo-jsonld" type="application/ld+json">${JSON.stringify(jsonLd)}</script>`;
    if (/<script\s+id="seo-jsonld"[^>]*>[\s\S]*?<\/script>/i.test(html)) {
      html = html.replace(/<script\s+id="seo-jsonld"[^>]*>[\s\S]*?<\/script>/i, ldScript);
    } else {
      html = html.replace("</head>", `${ldScript}\n</head>`);
    }
  }

  return html;
}

async function writeRouteHtml(distDir, routePath, html) {
  const clean = routePath.replace(/^\/+|\/+$/g, "");
  if (!clean) return;
  const targetDir = resolve(distDir, clean);
  await mkdir(targetDir, { recursive: true });
  await writeFile(resolve(targetDir, "index.html"), html, "utf8");
}

export async function generateSeoFiles() {
  const env = loadEnv("production", process.cwd(), "");
  const siteUrl = normalizeSiteUrl(process.env.SITE_URL || env.SITE_URL);
  const robotsPath = resolve("public/robots.txt");
  const distIndexPath = resolve("dist/index.html");
  const [existingRobots, templateHtml] = await Promise.all([
    readFile(robotsPath, "utf8"),
    readFile(distIndexPath, "utf8"),
  ]);

  const indexablePosts = getIndexablePosts(blogPosts);

  const routeWrites = [
    writeRouteHtml(
      "dist",
      "/blog",
      renderRouteHtml(templateHtml, {
        origin: siteUrl,
        path: "/blog",
        title: "Technical Notes on QA, Test Automation & AI Testing | Ihtisham Khattak",
        description:
          "Field notes on Playwright, Cypress, API testing, AI/LLM quality assurance, security, and software testing strategy.",
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          url: `${siteUrl}/blog`,
          name: "Technical Notes on QA, Test Automation & AI Testing | Ihtisham Khattak",
        },
      })
    ),
    writeRouteHtml(
      "dist",
      "/tools",
      renderRouteHtml(templateHtml, {
        origin: siteUrl,
        path: "/tools",
        title: "Free QA & AI Testing Tools | Ihtisham Khattak",
        description:
          "Free interactive calculators and checklist generators for QA coverage, AI/LLM testing, and API & OWASP security testing.",
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          url: `${siteUrl}/tools`,
          name: "Free QA & AI Testing Tools | Ihtisham Khattak",
        },
      })
    ),
    ...servicesData.map((service) =>
      writeRouteHtml(
        "dist",
        `/${service.slug}`,
        renderRouteHtml(templateHtml, {
          origin: siteUrl,
          path: `/${service.slug}`,
          title: service.metaTitle,
          description: service.metaDescription,
          jsonLd: {
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Service",
                name: service.title,
                description: service.metaDescription,
                url: `${siteUrl}/${service.slug}`,
                serviceType: service.serviceType,
                provider: { "@type": "Person", name: "Ihtisham Khattak", url: `${siteUrl}/` },
              },
              {
                "@type": "FAQPage",
                mainEntity: service.faqs.map((faq) => ({
                  "@type": "Question",
                  name: faq.question,
                  acceptedAnswer: { "@type": "Answer", text: faq.answer },
                })),
              },
            ],
          },
        })
      )
    ),
    ...toolsData.map((tool) =>
      writeRouteHtml(
        "dist",
        `/tools/${tool.slug}`,
        renderRouteHtml(templateHtml, {
          origin: siteUrl,
          path: `/tools/${tool.slug}`,
          title: `${tool.title} | Ihtisham Khattak`,
          description: tool.description,
          jsonLd: {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: tool.title,
            description: tool.description,
            url: `${siteUrl}/tools/${tool.slug}`,
            applicationCategory: "DeveloperApplication",
            operatingSystem: "Any",
          },
        })
      )
    ),
    ...indexablePosts.map((post) =>
      writeRouteHtml(
        "dist",
        `/blog/${post.slug}`,
        renderRouteHtml(templateHtml, {
          origin: siteUrl,
          path: `/blog/${post.slug}`,
          type: "article",
          title: `${post.title} | Ihtisham Khattak`,
          description: post.excerpt,
          jsonLd: {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
            headline: post.title,
            description: post.excerpt,
            datePublished: post.date,
            dateModified: post.lastModified || post.date,
            author: { "@type": "Person", name: "Ihtisham Khattak", url: `${siteUrl}/` },
          },
        })
      )
    ),
  ];

  await Promise.all([
    writeFile(
      resolve("dist/sitemap.xml"),
      createSitemapXml(blogPosts, siteUrl, toolsData, servicesData),
      "utf8"
    ),
    writeFile(resolve("dist/robots.txt"), createRobotsTxt(existingRobots, siteUrl), "utf8"),
    ...routeWrites,
  ]);
  console.log(
    `Generated sitemap.xml, robots.txt, and ${routeWrites.length} static SEO route shells for ${siteUrl}`
  );
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  await generateSeoFiles();
}
