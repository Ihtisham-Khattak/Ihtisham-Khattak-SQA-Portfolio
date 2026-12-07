export const SITE_URL = "https://ihtisham.site";
export const DEFAULT_TITLE =
  "Ihtisham Khattak — Software Quality Assurance Engineer | Test Automation | AI & LLM Testing";
export const DEFAULT_DESCRIPTION =
  "I help engineering teams improve software reliability through test automation (Playwright, Cypress), API & k6 performance testing, AI/LLM evaluation, and OWASP security-focused quality assurance.";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/brand/social/og-card-1200x630.png`;

function upsertMeta(selector, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    Object.entries(attrs).forEach(([k, v]) => {
      if (k !== "content") el.setAttribute(k, v);
    });
    document.head.appendChild(el);
  }
  if (attrs.content !== undefined) {
    el.setAttribute("content", attrs.content);
  }
  return el;
}

function upsertCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

function upsertJsonLd(data) {
  const existing = document.getElementById("seo-jsonld");
  if (!data) {
    existing?.remove();
    return;
  }
  const script = existing || document.createElement("script");
  script.id = "seo-jsonld";
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(data);
  if (!existing) document.head.appendChild(script);
}

export function applyPageSeo({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  path = "/",
  type = "website",
  robots = "index, follow",
  image = DEFAULT_OG_IMAGE,
  jsonLd = null,
}) {
  const canonicalUrl = new URL(path, SITE_URL).href;

  document.title = title;
  upsertCanonical(canonicalUrl);

  upsertMeta('meta[name="description"]', { name: "description", content: description });
  upsertMeta('meta[name="robots"]', { name: "robots", content: robots });

  upsertMeta('meta[property="og:type"]', { property: "og:type", content: type });
  upsertMeta('meta[property="og:title"]', { property: "og:title", content: title });
  upsertMeta('meta[property="og:description"]', { property: "og:description", content: description });
  upsertMeta('meta[property="og:url"]', { property: "og:url", content: canonicalUrl });
  upsertMeta('meta[property="og:image"]', { property: "og:image", content: image });

  upsertMeta('meta[name="twitter:card"]', { name: "twitter:card", content: "summary_large_image" });
  upsertMeta('meta[name="twitter:title"]', { name: "twitter:title", content: title });
  upsertMeta('meta[name="twitter:description"]', { name: "twitter:description", content: description });
  upsertMeta('meta[name="twitter:image"]', { name: "twitter:image", content: image });

  upsertJsonLd(jsonLd);
}

export function buildHomeJsonLd(personal) {
  const personId = `${SITE_URL}/#person`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "Ihtisham Khattak",
        description: DEFAULT_DESCRIPTION,
        publisher: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: personal.name,
        jobTitle: "Senior Software Quality Assurance Engineer & AI Testing Specialist",
        url: `${SITE_URL}/`,
        email: `mailto:${personal.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Islamabad",
          addressCountry: "PK",
        },
        sameAs: [personal.social.linkedin, personal.social.github],
        knowsAbout: [
          "Software Quality Assurance",
          "Playwright",
          "Cypress",
          "API Testing",
          "AI and LLM Testing",
          "RAG Evaluation",
          "Prompt Injection Testing",
          "OWASP API Security",
          "k6 Performance Testing",
          "CI/CD Test Automation",
          "Agile Project Management",
        ],
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profile`,
        url: `${SITE_URL}/`,
        name: DEFAULT_TITLE,
        mainEntity: { "@id": personId },
      },
    ],
  };
}

export function buildBlogIndexJsonLd(posts) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/blog#page`,
        url: `${SITE_URL}/blog`,
        name: "Technical Notes on QA, Test Automation & AI Testing | Ihtisham Khattak",
        description:
          "Practical engineering notes on Playwright, Cypress, API testing, AI/LLM evaluation, security, and software quality strategy.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: posts.slice(0, 10).map((post, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: `${SITE_URL}/blog/${post.slug}`,
            name: post.title,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
        ],
      },
    ],
  };
}

export function buildBlogPostJsonLd(post, personal) {
  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        mainEntityOfPage: url,
        headline: post.title,
        description: post.excerpt,
        datePublished: post.date,
        dateModified: post.lastModified || post.date,
        image: DEFAULT_OG_IMAGE,
        articleSection: post.category,
        keywords: (post.tags || []).join(", "),
        author: {
          "@type": "Person",
          name: personal.name,
          url: `${SITE_URL}/`,
        },
        publisher: {
          "@type": "Person",
          name: personal.name,
          url: `${SITE_URL}/`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };
}

export function buildToolsIndexJsonLd(tools) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        url: `${SITE_URL}/tools`,
        name: "Free QA & AI Testing Tools | Ihtisham Khattak",
        description:
          "Free interactive calculators and checklist generators for QA coverage, AI/LLM testing, and API & OWASP security testing.",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: tools.map((tool, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: `${SITE_URL}/tools/${tool.slug}`,
            name: tool.title,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Free Tools", item: `${SITE_URL}/tools` },
        ],
      },
    ],
  };
}

export function buildToolJsonLd(tool) {
  const url = `${SITE_URL}/tools/${tool.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: tool.title,
        description: tool.description,
        url,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Any",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        author: {
          "@type": "Person",
          name: "Ihtisham Khattak",
          url: `${SITE_URL}/`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Free Tools", item: `${SITE_URL}/tools` },
          { "@type": "ListItem", position: 3, name: tool.title, item: url },
        ],
      },
    ],
  };
}

export function buildServiceJsonLd(service, personal) {
  const url = `${SITE_URL}/${service.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        description: service.metaDescription,
        url,
        serviceType: service.serviceType,
        provider: {
          "@type": "Person",
          name: personal.name,
          url: `${SITE_URL}/`,
        },
        audience: {
          "@type": "Audience",
          audienceType: service.targetAudience,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: service.shortTitle, item: url },
        ],
      },
    ],
  };
}
