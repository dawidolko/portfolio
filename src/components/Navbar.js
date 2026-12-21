import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Blaze from "./Blaze";
import NewTab from "./NewTab";
import { SkriblyLink } from "./Skribly";
import { SupportEntry, SupportOptions } from "./Support";
import ThemeSwitch from "./ThemeSwitch";

const PAGES = [
  ["/", "Home"],
  ["/about", "About"],
  ["/project", "Projects"],
  ["/resume", "Resume"],
  ["/blog", "Blog"],
];

/* A project page belongs to Projects, so the mark stays there. */
function currentFor(to, path) {
  if (path === to) return "page";
  return to === "/project" && path.startsWith("/project/") ? "true" : undefined;
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const burger = useRef(null);
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, "") || "/";

  useEffect(() => setOpen(false), [pathname]);

  /*
   * The phone menu covers the page, so the page behind it takes no focus and
   * does not scroll. Growing past the phone width closes the menu.
   */
  useEffect(() => {
    if (!open) return undefined;
    const covered = [document.getElementById("main-content"), document.querySelector(".footer")];
    const wide = window.matchMedia("(min-width: 1120px)");
    const close = () => setOpen(false);
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      close();
      burger.current.focus();
    };
    document.documentElement.classList.add("menu-open");
    covered.forEach((node) => node.setAttribute("inert", ""));
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      document.documentElement.classList.remove("menu-open");
      covered.forEach((node) => node.removeAttribute("inert"));
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <nav className={`nav${open ? " is-open" : ""}`} aria-label="Primary">
      <div className="nav__in wrap">
        <Link className="brand" to="/">
          <Blaze />
          Dawid Olko
        </Link>
        <ThemeSwitch className="nav__bar-only" />
        <button
          ref={burger}
          type="button"
          className="icon-btn burger nav__bar-only"
          aria-expanded={open}
          aria-controls="menu"
          aria-label="Menu"
          onClick={() => setOpen(!open)}>
          <i aria-hidden="true" />
          <i aria-hidden="true" />
          <i aria-hidden="true" />
        </button>
        <ul className="nav__list" id="menu">
          {PAGES.map(([to, label]) => (
            <li key={to}>
              <Link
                className="nav__link"
                to={to}
                aria-current={currentFor(to, path)}
                onClick={() => setOpen(false)}>
                <Blaze />
                {label}
              </Link>
            </li>
          ))}
          <li>
            <NewTab className="nav__link" href="https://workstation.dawidolko.pl/">WorkStation</NewTab>
          </li>
          <li>
            <NewTab className="nav__link" href="https://cv.dawidolko.pl/en/">CV</NewTab>
          </li>
          <li className="nav__menu-only"><SupportOptions /></li>
          <li className="nav__wide-only nav__tools">
            <SupportEntry />
            <ThemeSwitch />
          </li>
          <li><SkriblyLink /></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
