import { useEffect, useState } from "react";
import { portfolioData } from "./data/portfolioData";
import { getPostBySlug } from "./data/blogData";
import { useTheme } from "./hooks/useTheme";
import AuditProvider from "./audit/AuditProvider";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import AITesting from "./components/AITesting";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import Credentials from "./components/Credentials";
import Result from "./components/Result";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Blog from "./components/Blog";
import BlogPost from "./components/BlogPost";
import NotFound from "./components/NotFound";

// Path routing without a router: three real documents (home, the blog index,
// one blog post) and the in-app 404 for everything else.
function parseRoute(pathname = window.location.pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/" || path === "/index.html") return { name: "home" };
  if (path === "/blog") return { name: "blog" };

  const match = path.match(/^\/blog\/([^/]+)$/);
  if (match) {
    const slug = decodeURIComponent(match[1]);
    if (getPostBySlug(slug)) return { name: "post", slug };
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

  const {
    personal,
    hero,
    stats,
    about,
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
        <Navbar isHome={isHome} isBlog={route.name === "blog" || route.name === "post"} />
        <main id="main-content">
          {isHome && (
            <>
              <Hero data={hero} personal={personal} portraitAlt={about.portraitAlt} />
              <Stats data={stats} />
              <About data={about} />
              <Skills data={skills} experience={experience} />
              <Experience data={experience} />
              <Projects data={projects} />
              <AITesting data={aiTesting} />
              <Process data={process} />
              <Testimonials data={testimonials} />
              <Credentials data={credentials} initiative={initiative} />
              <Result personal={personal} />
              <Contact contactInfo={personal} />
            </>
          )}
          {route.name === "blog" && <Blog />}
          {route.name === "post" && <BlogPost slug={route.slug} />}
          {isNotFound && <NotFound />}
        </main>
        <Footer personal={personal} theme={theme} onSetTheme={setTheme} isHome={isHome} />
      </div>
    </AuditProvider>
  );
}

export default App;
