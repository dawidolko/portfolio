/*
 * The two ways to support the work, in the places they appear: the heart in the bar with its panel, the phone menu
 * and the footer with the install button. public/pwa.js owns the install state on <html data-pwa>, so the button
 * stays static here and the stylesheet decides when it shows.
 */
import React, { useEffect, useRef, useState } from "react";
import { AiFillGithub } from "react-icons/ai";
import { Cup, Download, Heart } from "./icons";
import NewTab from "./NewTab";

const GITHUB = "https://github.com/sponsors/dawidolko";
const COFFEE = "https://buycoffee.to/dawidolko";
const LEAD = "Like it? Support development";

export function SupportOptions() {
  return (
    <div className="support__options">
      <NewTab className="support__option" href={GITHUB}>
        <AiFillGithub aria-hidden="true" />
        <span><strong>GitHub Sponsors</strong><small>monthly or one-time</small></span>
      </NewTab>
      <NewTab className="support__option" href={COFFEE}>
        <Cup />
        <span><strong>Buy Coffee</strong><small>one-time tip in PLN</small></span>
      </NewTab>
    </div>
  );
}

/* Opens on click, tap or Enter. Escape, a click elsewhere or focus moving on closes it. */
export function SupportEntry() {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const button = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onClick = (event) => {
      if (!root.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [open]);

  return (
    <div
      className="support"
      ref={root}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        setOpen(false);
        button.current.focus();
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !root.current.contains(event.relatedTarget)) setOpen(false);
      }}>
      <button ref={button} type="button" className="icon-btn" aria-expanded={open} aria-controls="support-panel" aria-label="Support" title="Support" onClick={() => setOpen(!open)}>
        <Heart />
      </button>
      <div className="support__panel" id="support-panel" hidden={!open}>
        <p className="support__lead">{LEAD}</p>
        <SupportOptions />
      </div>
    </div>
  );
}

export function SupportLinks() {
  return (
    <section className="give" aria-label="Support the work">
      <p className="give__lead">{LEAD}</p>
      <div className="give__actions">
        <NewTab className="btn btn--quiet" href={GITHUB}>
          <AiFillGithub aria-hidden="true" />
          GitHub Sponsors
        </NewTab>
        <NewTab className="btn btn--quiet" href={COFFEE}>
          <Cup />
          Buy Coffee
        </NewTab>
        <button type="button" className="btn give__install" data-pwa-install="" aria-controls="install-hint">
          <Download />
          Install app
        </button>
      </div>
      <p className="give__hint small" id="install-hint" data-pwa-hint="" hidden>
        On iPhone or iPad, tap Share, then Add to Home Screen.
      </p>
    </section>
  );
}
