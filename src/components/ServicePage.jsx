import { useEffect } from "react";
import { ArrowLeft, ArrowUpRight, Check, Wrench } from "lucide-react";
import { getServiceBySlug, servicesData } from "../data/servicesData";
import { portfolioData } from "../data/portfolioData";
import { getPostBySlug } from "../data/blogData";
import { getToolBySlug } from "../data/toolsData";
import { applyPageSeo, buildServiceJsonLd } from "../utils/seo";
import { trackEvent } from "../utils/analytics";
import { Reveal } from "./Reveal";
import "./ServicePage.css";

const ServicePage = ({ slug }) => {
  const service = getServiceBySlug(slug);

  useEffect(() => {
    if (!service) return;
    applyPageSeo({
      title: service.metaTitle,
      description: service.metaDescription,
      path: `/${service.slug}`,
      jsonLd: buildServiceJsonLd(service, portfolioData.personal),
    });
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [service]);

  if (!service) return null;

  const relatedProjects = portfolioData.projects.filter((p) =>
    service.projectIds.includes(p.id)
  );
  const relatedArticles = service.articleSlugs
    .map((s) => getPostBySlug(s))
    .filter(Boolean);
  const relatedTools = service.toolSlugs
    .map((s) => getToolBySlug(s))
    .filter(Boolean);

  return (
    <article className="service-page">
      <div className="container">
        <Reveal>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <a href="/#services">Services</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{service.shortTitle}</span>
          </nav>

          <p className="pill service-pill">
            <span className="pill-dot" aria-hidden="true" />
            {service.serviceType}
          </p>

          <h1 className="service-page-title">{service.title}</h1>
          <p className="service-page-lead lead">{service.valueProposition}</p>

          <div className="service-hero-ctas">
            <a
              href="/#contact"
              className="btn btn-primary"
              onClick={() => trackEvent("service_cta_click", { service: service.slug, label: service.ctaLabel })}
            >
              {service.ctaLabel}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a href="/tools" className="btn btn-ghost">
              Try Free QA Tools
            </a>
          </div>
        </Reveal>

        <div className="service-context-grid">
          <div className="bezel">
            <div className="bezel-in service-box">
              <p className="label-caps">Who this is for</p>
              <p>{service.targetAudience}</p>
            </div>
          </div>
          <div className="bezel">
            <div className="bezel-in service-box">
              <p className="label-caps">The problem solved</p>
              <p>{service.visitorProblem}</p>
            </div>
          </div>
        </div>

        <section className="service-section" aria-labelledby="overview-heading">
          <h2 id="overview-heading">Service Overview &amp; Capabilities</h2>
          <p className="service-overview-text">{service.description}</p>
          <div className="service-two-col">
            <div className="bezel">
              <div className="bezel-in service-box">
                <h3>Core Capabilities</h3>
                <ul className="service-check-list">
                  {service.capabilities.map((cap) => (
                    <li key={cap}>
                      <Check size={16} strokeWidth={2.2} aria-hidden="true" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="bezel">
              <div className="bezel-in service-box">
                <h3>Deliverables &amp; Tooling</h3>
                <ul className="service-check-list">
                  {service.deliverables.map((del) => (
                    <li key={del}>
                      <Check size={16} strokeWidth={2.2} aria-hidden="true" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
                <ul className="chips service-tools-chips" aria-label="Tools and technologies">
                  {service.tools.map((tool) => (
                    <li key={tool} className="tag">
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="service-section" aria-labelledby="methodology-heading">
          <h2 id="methodology-heading">Testing Methodology</h2>
          <div className="service-method-grid">
            {service.methodology.map((item) => (
              <div key={item.step} className="bezel">
                <div className="bezel-in service-box">
                  <h3>{item.step}</h3>
                  <p>{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {(relatedProjects.length > 0 || relatedTools.length > 0 || relatedArticles.length > 0) && (
          <section className="service-section" aria-labelledby="proof-heading">
            <h2 id="proof-heading">Related Work, Tools &amp; Technical Notes</h2>
            <div className="service-links-grid">
              {relatedProjects.map((proj) => (
                <a key={proj.id} href={`/#${proj.id}`} className="bezel service-link-card">
                  <div className="bezel-in service-box">
                    <span className="label-caps">Project · {proj.category}</span>
                    <h3>{proj.title}</h3>
                    <p>{proj.description}</p>
                  </div>
                </a>
              ))}
              {relatedTools.map((tool) => (
                <a key={tool.slug} href={`/tools/${tool.slug}`} className="bezel service-link-card">
                  <div className="bezel-in service-box">
                    <span className="label-caps">
                      <Wrench size={12} aria-hidden="true" /> Free Tool
                    </span>
                    <h3>{tool.shortTitle}</h3>
                    <p>{tool.description}</p>
                  </div>
                </a>
              ))}
              {relatedArticles.map((post) => (
                <a key={post.slug} href={`/blog/${post.slug}`} className="bezel service-link-card">
                  <div className="bezel-in service-box">
                    <span className="label-caps">Article · {post.category}</span>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

        <section className="service-section" aria-labelledby="faq-heading">
          <h2 id="faq-heading">Frequently Asked Questions</h2>
          <div className="service-faq-list">
            {service.faqs.map((faq) => (
              <div key={faq.question} className="bezel">
                <div className="bezel-in service-box">
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="bezel service-final-cta">
          <div className="bezel-in service-final-cta-in">
            <div>
              <h2>Ready to improve release reliability?</h2>
              <p>Let&apos;s discuss your application, test gaps, and timeline.</p>
            </div>
            <a href="/#contact" className="btn btn-primary">
              {service.ctaLabel}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav className="service-other-nav" aria-label="Other QA services">
          <a href="/" className="link-accent">
            <ArrowLeft size={14} aria-hidden="true" />
            Back to Home
          </a>
          {servicesData
            .filter((s) => s.slug !== service.slug)
            .map((s) => (
              <a key={s.slug} href={`/${s.slug}`} className="link-accent">
                {s.shortTitle}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
        </nav>
      </div>
    </article>
  );
};

export default ServicePage;
