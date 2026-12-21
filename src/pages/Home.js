import React from "react";
import { Link } from "react-router-dom";
import portrait from "../assets/avatar.webp";
import solina480 from "../assets/home/solina-480.webp";
import solina800 from "../assets/home/solina-800.webp";
import solina1200 from "../assets/home/solina-1200.webp";
import { Case } from "../components/ProjectRow";
import { Signpost } from "../components/Sign";
import { SkriblyBand } from "../components/Skribly";
import social from "../components/social";
import NewTab from "../components/NewTab";
import cards from "../data/project-cards.json";
import highlights from "../data/highlights.json";

const SELECTED = ["smartrecommender", "neobank", "zbudujkompa", "bitrecruit"];

const SIGNS = [
  { to: "/project", name: "Projects", note: `${cards.length} so far` },
  { to: "/about", name: "About", note: "skills and tools" },
  { to: "/resume", name: "Resume", note: "read it or take the PDF" },
  { to: "/blog", name: "Blog", note: "9 photo stories" },
];

function Home() {
  return (
    <>
      <div className="hero">
        <div className="hero__grid wrap">
          <div className="hero__words">
            <h1>Dawid Olko</h1>
            <p className="lead">
              <strong>Fullstack / AI Developer</strong> from Rzeszów, Poland. I build web applications with Laravel,
              Django, React and Vue.js, from the database up to the interface.
            </p>
          </div>
          <figure className="hero__photo">
            <img
              src={solina800}
              srcSet={`${solina480} 480w, ${solina800} 800w, ${solina1200} 1200w`}
              sizes="(min-width: 1376px) 510px, (min-width: 900px) 38vw, 92vw"
              alt="Dawid Olko in glasses and a black polo shirt by Lake Solina, with wooded hills behind"
              width="800"
              height="1000"
              fetchpriority="high"
            />
            <figcaption>Lake Solina, summer 2026</figcaption>
          </figure>
          <Signpost label="Start here" items={SIGNS} />
        </div>
      </div>

      <section className="section section--tint intro" aria-labelledby="intro-title">
        <div className="intro__grid wrap">
          <img className="intro__photo" src={portrait} alt="Portrait of Dawid Olko in a grey jacket" width="560" height="560" loading="lazy" decoding="async" />
          <div className="intro__text">
            <h2 id="intro-title">Let me introduce myself</h2>
            <p className="lead">
              I love turning ideas into websites and applications that look good and work well.
            </p>
            <p>
              I am proficient in JavaScript, TypeScript, React, Vue.js and PHP, and I enjoy working on both sides of an
              application, the frontend and the backend. What interests me most is building web applications, UI and UX
              design, and pages that are pleasant to use and easy to find in a search engine.
            </p>
            <p>
              Whenever I can, I reach for React and Vue.js, with modern frameworks like Next.js and Laravel around them.
            </p>
            <p><Link className="link" to="/about">More about me</Link></p>
          </div>
        </div>
      </section>

      <SkriblyBand />

      <section className="section" aria-labelledby="work-title">
        <div className="wrap">
          <div className="section__head">
            <h2 id="work-title">Selected projects</h2>
            <Link className="btn btn--quiet" to="/project">See all {cards.length} projects</Link>
          </div>
          <div className="cases">
            {SELECTED.map((slug) => (
              <Case key={slug} project={cards.find((item) => item.slug === slug)} text={highlights.cases[slug]} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="contact-title">
        <div className="contact__grid wrap">
          <div>
            <h2 id="contact-title">Feel free to connect with me</h2>
            <p style={{ marginTop: "var(--s-3)" }}>
              <a className="contact__mail" href="mailto:contact@dawidolko.pl">contact@dawidolko.pl</a>
            </p>
          </div>
          <div>
            <ul className="social">
              {social.map(({ name, href, Icon }) => (
                <li key={name}>
                  <NewTab href={href}><Icon aria-hidden="true" /> {name}</NewTab>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
