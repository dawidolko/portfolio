/*
 * Everything that leads from this site to Skribly: the mark, the menu entry, the band on the home page and the
 * transition that opens skribly.pl from the clicked place. The styles are in src/styles/skribly.css.
 */
import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const SKRIBLY = "https://skribly.pl/";
const WAIT = 760;
const SHAPES = [
  ["rect", "a", { x: 13, y: 13, width: 20, height: 20, rx: 2.5 }],
  ["rect", "i", { x: 37, y: 13, width: 14, height: 20, rx: 2 }],
  ["rect", "i", { x: 13, y: 37, width: 38, height: 7.5, rx: 2 }],
  ["rect", "i", { x: 13, y: 48, width: 19, height: 6, rx: 2 }],
  ["circle", "a", { cx: 38.5, cy: 51, r: 3 }],
  ["circle", "a", { cx: 47.5, cy: 51, r: 3 }],
];

export function SkriblyMark() {
  return (
    <svg className="skg-mark" viewBox="13 13 38 41" aria-hidden="true" focusable="false">
      {SHAPES.map(([Shape, className, box], index) => (
        <Shape key={index} className={className} {...box} />
      ))}
    </svg>
  );
}

export function SkriblyLink() {
  return (
    <a className="nav__link skg-link skg-open" href={SKRIBLY} data-skribly-gate="">
      <SkriblyMark />
      Skribly
    </a>
  );
}

function still() {
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.classList.contains("a11yp-motion")
  );
}

function openVeil(link, event) {
  const box = link.getBoundingClientRect();
  const veil = document.createElement("div");
  veil.className = "skg-veil";
  veil.setAttribute("role", "status");
  veil.style.setProperty("--skg-x", `${event.clientX || box.left + box.width / 2}px`);
  veil.style.setProperty("--skg-y", `${event.clientY || box.top + box.height / 2}px`);
  const inner = document.createElement("div");
  inner.className = "skg-veil__in";
  const mark = document.querySelector(".skg-link .skg-mark").cloneNode(true);
  [...mark.children].forEach((shape, index) => shape.style.setProperty("--i", index));
  const text = document.createElement("p");
  text.textContent = "Opening Skribly";
  inner.append(mark, text);
  veil.append(inner);
  document.body.append(veil);
}

/*
 * A plain click on a link marked data-skribly-gate lets the amber ground grow
 * from the clicked place and then follows the link. Modified clicks and
 * visitors who asked for less motion follow the link at once. Coming back with
 * the Back button restores the page as it was left, so the veil goes then.
 */
export function SkriblyGate() {
  useEffect(() => {
    const onClick = (event) => {
      const link = event.target.closest("a[data-skribly-gate]");
      if (!link || event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || still()) return;
      event.preventDefault();
      if (document.querySelector(".skg-veil")) return;
      openVeil(link, event);
      setTimeout(() => window.location.assign(link.href), WAIT);
    };
    const onShow = (event) => {
      const veil = document.querySelector(".skg-veil");
      if (event.persisted && veil) veil.remove();
    };
    document.addEventListener("click", onClick);
    window.addEventListener("pageshow", onShow);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("pageshow", onShow);
    };
  }, []);
  return null;
}

const FACTS = [
  ["58", "skills for", "coding agents"],
  ["275", "accessible React", "components"],
  ["5", "people", "building it"],
];

const PARTS = [
  { name: "Skribly Agent", note: "desktop app", href: "https://agent.skribly.pl/", colour: "#ffa559" },
  { name: "agent-skills", note: "skills catalogue", href: "https://skills.skribly.pl/", colour: "#b79bff" },
  { name: "Tracker", note: "issue tracker", href: "https://tracker.skribly.pl/", colour: "#7db7ff" },
  { name: "Skribly UI", note: "design system", href: "https://ui.skribly.pl/", colour: "#ff9df5" },
  { name: "Docs", note: "how it all works", href: "https://docs.skribly.pl/", colour: "#7fd8e8" },
];

const TILES = [
  ["3%", "14%", "5.5rem", "5.5rem", 1],
  ["38%", "88%", "9.5rem", "2.75rem", 2],
  ["48%", "7%", "3.75rem", "5.25rem", 3],
  ["91%", "18%", "7.5rem", "7.5rem", 2],
  ["94%", "72%", "4.5rem", "6.5rem", 3],
  ["64%", "4%", "8rem", "2.25rem", 1],
  ["11%", "84%", "4rem", "4rem", 3],
];

export function SkriblyBand() {
  const band = useRef(null);

  /*
   * The entrance runs once, and only for a band that is still below the
   * screen. Focus from the keyboard must never land on hidden links, so it
   * ends the wait as well.
   */
  useEffect(() => {
    const node = band.current;
    if (still() || node.getBoundingClientRect().top < window.innerHeight) return undefined;
    const enter = () => node.classList.remove("is-waiting");
    node.classList.add("is-waiting");
    const seen = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        enter();
        seen.disconnect();
      },
      { rootMargin: "0px 0px -22% 0px" },
    );
    seen.observe(node);
    node.addEventListener("focusin", enter, { once: true });
    return () => seen.disconnect();
  }, []);

  /* The blocks in the ground give way to a mouse, the near ones more than the far ones. */
  const onPointerMove = (event) => {
    if (event.pointerType !== "mouse" || still()) return;
    const box = band.current.getBoundingClientRect();
    band.current.style.setProperty("--skg-px", ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
    band.current.style.setProperty("--skg-py", ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
  };

  return (
    <section ref={band} className="skg-band" aria-labelledby="skribly-title" onPointerMove={onPointerMove}>
      <div className="skg-tiles" aria-hidden="true">
        {TILES.map(([l, t, w, h, z], index) => (
          <i key={index} style={{ "--l": l, "--t": t, "--w": w, "--h": h, "--z": z, "--n": index }} />
        ))}
      </div>
      <div className="skg-band__in wrap">
        <div>
          <p className="skg-band__lead">My largest project</p>
          <h2 className="skg-band__title skg-open" id="skribly-title" style={{ "--i": 1 }}><SkriblyMark />Skribly</h2>
          <p className="skg-band__text" style={{ "--i": 2 }}>
            Tools for people who work with AI coding agents, from a task to an approved commit. I build it with four
            friends: a desktop app, a set of skills, an issue tracker and the design system under all of them.
          </p>
          <dl className="skg-band__facts" style={{ "--i": 3 }}>
            {FACTS.map(([value, first, second]) => (
              <div key={first}><dt>{first}<br />{second}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <div className="skg-band__go" style={{ "--i": 4 }}>
            <a className="skg-enter skg-open" href={SKRIBLY} data-skribly-gate=""><SkriblyMark />Enter Skribly</a>
            <Link className="skg-more" to="/project/skribly">See how it is built</Link>
          </div>
        </div>
        <nav className="skg-post" aria-label="Live parts of Skribly">
          <span className="skg-post__top"><SkriblyMark /></span>
          <ul>
            {PARTS.map(({ name, note, href, colour }, index) => (
              <li key={name} style={{ "--n": index }}>
                <a className="skg-board skg-open" href={href} style={{ "--part": colour }}>
                  <SkriblyMark />
                  <strong>{name}</strong>
                  <small>{note}</small>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
