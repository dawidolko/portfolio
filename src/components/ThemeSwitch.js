import React, { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "./icons";

const KEY = "theme";
const CHANGED = "themechange";
const GROUND = { day: "#e7edef", night: "#0d2330" };
const current = () => (document.documentElement.getAttribute("data-theme") === "night" ? "night" : "day");

/*
 * scripts/theme-boot.js sets the theme before the first paint, from the saved
 * choice or from the system. This button only changes it. The bar shows the
 * button in two places, one per screen width, so both listen for the change.
 */
function ThemeSwitch({ className = "" }) {
  const [night, setNight] = useState(false);

  useEffect(() => {
    const read = () => setNight(current() === "night");
    read();
    window.addEventListener(CHANGED, read);
    return () => window.removeEventListener(CHANGED, read);
  }, []);

  const change = () => {
    const theme = current() === "night" ? "day" : "night";
    const apply = () => {
      document.documentElement.setAttribute("data-theme", theme);
      document.querySelector('meta[name="theme-color"]').setAttribute("content", GROUND[theme]);
      flushSync(() => window.dispatchEvent(new Event(CHANGED)));
    };
    try {
      localStorage.setItem(KEY, theme);
    } catch {
      /* A blocked store only means the choice lasts for this page. */
    }
    const still =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.classList.contains("a11yp-motion");
    if (document.startViewTransition && !still) document.startViewTransition(apply);
    else apply();
  };

  return (
    <button type="button" className={`icon-btn ${className}`} aria-pressed={night} aria-label="Night theme" title={night ? "Switch to day" : "Switch to night"} onClick={change}>
      <span className="theme__moon"><Moon /></span>
      <span className="theme__sun"><Sun /></span>
    </button>
  );
}

export default ThemeSwitch;
