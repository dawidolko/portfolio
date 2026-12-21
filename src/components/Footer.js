import React from "react";
import { Link } from "react-router-dom";
import Blaze from "./Blaze";
import NewTab from "./NewTab";
import social from "./social";
import { SupportLinks } from "./Support";

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div className="footer__about">
            <h2 className="footer__who"><Blaze /> Dawid Olko</h2>
            <p>Fullstack / AI Developer from Rzeszów, Poland, working with React, Vue.js and TypeScript.</p>
          </div>
          <nav aria-label="Footer">
            <h2>This site</h2>
            <ul className="footer__links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/project">Projects</Link></li>
              <li><Link to="/resume">Resume</Link></li>
              <li><Link to="/blog">Blog</Link></li>
            </ul>
          </nav>
          <div>
            <h2>Other sites</h2>
            <ul className="footer__links">
              <li><NewTab href="https://dawidolko.pl/">dawidolko.pl</NewTab></li>
              <li><NewTab href="https://cv.dawidolko.pl/en/">CV</NewTab></li>
              <li><NewTab href="https://workstation.dawidolko.pl/">WorkStation</NewTab></li>
              <li><a href="https://skribly.pl/" data-skribly-gate="">Skribly</a></li>
            </ul>
          </div>
          <div>
            <h2>Find me on</h2>
            <ul className="footer__links">
              {social.map(({ name, href }) => (
                <li key={name}><NewTab href={href}>{name}</NewTab></li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Contact</h2>
            <p className="footer__links"><a href="mailto:contact@dawidolko.pl">contact@dawidolko.pl</a></p>
            <SupportLinks />
          </div>
        </div>
        <div className="footer__end footer__links">
          <p className="small">&copy; <span suppressHydrationWarning>{new Date().getFullYear()}</span> Dawid Olko. All rights reserved.</p>
          <Link to="/styleguide">Style guide</Link>
          <a href="#main-content">Back to top</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
