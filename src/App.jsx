import { lazy, Suspense, useEffect, useState } from "react";
import { portfolioData } from "./data/portfolioData";
import { getPostBySlug } from "./data/blogData";
import { getToolBySlug } from "./data/toolsData";
import { getServiceBySlug } from "./data/servicesData";
import { applyPageSeo, buildHomeJsonLd, DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "./utils/seo";
import { useTheme } from "./hooks/useTheme";
import AuditProvider from "./audit/AuditProvider";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import Services from "./components/Services";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import AITesting from "./components/AITesting";
import ToolsPreview from "./components/ToolsPreview";
import BlogPreview from "./components/BlogPreview";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import Credentials from "./components/Credentials";
import Result from "./components/Result";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const Blog = lazy(() => import("./components/Blog"));
const BlogPost = lazy(() => import("./components/BlogPost"));
const ToolsHub = lazy(() => import("./components/ToolsHub"));
const ToolPage = lazy(() => import("./components/ToolPage"));
const ServicePage = lazy(() => import("./components/ServicePage"));
const NotFound = lazy(() => import("./components/NotFound"));

// Path routing without a router: home, services, blog, tools, and 404.
function parseRoute(pathname = window.location.pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/" || path === "/index.html") return { name: "home" };
  if (path === "/blog") return { name: "blog" };
  if (path === "/tools") return { name: "tools" };

  const serviceSlug = path.slice(1);
  if (serviceSlug && !serviceSlug.includes("/") && getServiceBySlug(serviceSlug)) {
    return { name: "service", slug: serviceSlug };
  }

  const blogMatch = path.match(/^\/blog\/([^/]+)$/);
  if (blogMatch) {
    const slug = decodeURIComponent(blogMatch[1]);
    if (getPostBySlug(slug)) return { name: "post", slug };
  }

  const toolMatch = path.match(/^\/tools\/([^/]+)$/);
  if (toolMatch) {
    const slug = decodeURIComponent(toolMatch[1]);
    if (getToolBySlug(slug)) return { name: "tool", slug };
  }

  return { name: "notfound" };
}

function App() {
  const { theme, setTheme, isDark } = useTheme();
  const [route, setRoute] = useState(() =>
    typeof window === "undefined" ? { name: "home" } : parseRoute()
  );

  useEffect(() => {
    const sync = () => setRoute(parseRoute());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const isHome = route.name === "home";
  const isNotFound = route.name === "notfound";

  useEffect(() => {
    if (!isHome) return;
    applyPageSeo({
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
      path: "/",
      jsonLd: buildHomeJsonLd(portfolioData.personal),
    });
  }, [isHome]);

  const {
    personal,
    hero,
    stats,
    about,
    services,
    skills,
    experience,
    projects,
    aiTesting,
    process,
    testimonials,
    credentials,
    initiative,
  } = portfolioData;

  return (
    <AuditProvider enabled={isHome}>
      <div className={`app ${isDark ? "dark" : ""} ${isNotFound ? "is-not-found" : ""}`}>
        <a href={isNotFound ? "#not-found-title" : "#main-content"} className="skip-link">
          Skip to content
        </a>
        <Navbar
          isHome={isHome}
          isBlog={route.name === "blog" || route.name === "post"}
          isTools={route.name === "tools" || route.name === "tool"}
        />
        <main id="main-content">
          {isHome && (
            <>
              <Hero data={hero} personal={personal} portraitAlt={about.portraitAlt} />
              <Stats data={stats} />
              <About data={about} />
              <Services data={services} />
              <Skills data={skills} experience={experience} />
              <Experience data={experience} />
              <Projects data={projects} />
              <AITesting data={aiTesting} />
              <ToolsPreview />
              <BlogPreview />
              <Process data={process} />
              <Testimonials data={testimonials} />
              <Credentials data={credentials} initiative={initiative} />
              <Result personal={personal} />
              <Contact contactInfo={personal} />
            </>
          )}
          {!isHome && (
            <Suspense fallback={<div className="container" style={{ padding: "8rem 0" }}>Loading…</div>}>
              {route.name === "blog" && <Blog />}
              {route.name === "post" && <BlogPost slug={route.slug} />}
              {route.name === "tools" && <ToolsHub />}
              {route.name === "tool" && <ToolPage slug={route.slug} />}
              {route.name === "service" && <ServicePage slug={route.slug} />}
              {isNotFound && <NotFound />}
            </Suspense>
          )}
        </main>
        <Footer personal={personal} theme={theme} onSetTheme={setTheme} isHome={isHome} />
      </div>
    </AuditProvider>
  );
}

export default App;
