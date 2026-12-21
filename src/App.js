import React, { lazy, Suspense } from "react";
import { BrowserRouter as Router, matchRoutes, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PageMeta from "./components/PageMeta";
import ScrollToTop from "./components/ScrollToTop";
import { SkriblyGate } from "./components/Skribly";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/chrome.css";
import "./styles/pages.css";
import "./styles/skribly.css";

/*
 * A page that is already loaded renders without Suspense. Hydration needs that:
 * the served HTML has no Suspense markers, and ReactDOM.hydrate gives up on the
 * whole subtree when it meets a boundary it cannot match, which would throw the
 * prerendered page away and repaint it.
 */
function page(load) {
  let Loaded = null;
  const preload = () =>
    load().then((module) => {
      Loaded = module.default;
      return module;
    });
  const Lazy = lazy(preload);
  function Page() {
    if (Loaded) return <Loaded />;
    return (
      <Suspense fallback={<div />}>
        <Lazy />
      </Suspense>
    );
  }
  Page.preload = preload;
  return Page;
}

const pages = [
  { path: "/", Page: page(() => import("./pages/Home")) },
  { path: "/project", Page: page(() => import("./pages/Projects")) },
  { path: "/project/:slug", Page: page(() => import("./pages/ProjectDetail")) },
  { path: "/about", Page: page(() => import("./pages/About")) },
  { path: "/resume", Page: page(() => import("./pages/Resume")) },
  { path: "/blog", Page: page(() => import("./pages/Blog")) },
  { path: "/styleguide", Page: page(() => import("./pages/Styleguide")) },
  { path: "*", Page: page(() => import("./pages/NotFound")) },
];

export function preloadPage(pathname) {
  return matchRoutes(pages, pathname)[0].route.Page.preload();
}

function App() {
  return (
    <Router>
      <a
        className="skip"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          const main = document.getElementById("main-content");
          main.focus();
          main.scrollIntoView({ block: "start" });
        }}>
        Skip to main content
      </a>
      <header className="site-header">
        <Navbar />
      </header>
      <ScrollToTop />
      <PageMeta />
      <SkriblyGate />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          {pages.map(({ path, Page }) => (
            <Route key={path} path={path} element={<Page />} />
          ))}
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
