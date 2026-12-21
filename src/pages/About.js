import React from "react";
import { Link } from "react-router-dom";
import portrait from "../assets/avatar.webp";
import morskieOko from "../assets/morskie-oko-2026.webp";
import Contributions from "../components/Contributions";
import { matching } from "../components/projectUtils";
import cards from "../data/project-cards.json";

const SKILLS = [
  ["Languages", ["JavaScript", "TypeScript", "PHP", "Python", "Java", "C/C++", "SQL"]],
  ["Interfaces", ["React", "Vue.js", "Next.js", "Sass", "Tailwind CSS", "Bootstrap"]],
  ["Servers and delivery", ["Node.js", "Laravel", "Django", "Docker", "Git"]],
  ["Tools I use", ["macOS", "Chrome", "VS Code", "IntelliJ", "PyCharm"]],
];

function Skill({ name }) {
  const count = matching(cards, name).length;
  return (
    <li>
      {name}
      {count > 0 && (
        <Link to={`/project?stack=${encodeURIComponent(name)}`}>
          {count} {count === 1 ? "project" : "projects"}<span className="sr"> with {name}</span>
        </Link>
      )}
    </li>
  );
}

function About() {
  return (
    <>
      <div className="wrap page-head">
        <div className="about__grid">
          <div>
            <h1>About me</h1>
            <p className="lead">
              Hi, I'm Dawid Olko from Rzeszów, Poland, a Fullstack / AI Developer working across Laravel, Django, React
              and Vue.js, from the database up to the interface.
            </p>
            <p>I studied Computer Science at the University of Rzeszów.</p>
            <h2>Outside of coding</h2>
            <p>These keep me creative and inspired:</p>
            <ul className="marks">
              <li>Travelling and exploring new places</li>
              <li>Sports and mountain hiking</li>
              <li>Photography and content creation</li>
            </ul>
            <h2>Say hello</h2>
            <p>Feel free to contact me: <a className="link" href="mailto:contact@dawidolko.pl">contact@dawidolko.pl</a></p>
          </div>
          <div className="about__photo">
            <img src={portrait} alt="Portrait of Dawid Olko in a grey jacket" width="560" height="560" fetchpriority="high" />
          </div>
        </div>
      </div>

      <section className="section section--tint" aria-labelledby="skills-title">
        <div className="wrap">
          <div className="section__head">
            <h2 id="skills-title">What I work with</h2>
            <p className="soft">The numbers lead to the projects on this site that list each technology.</p>
          </div>
          <div className="skills">
            {SKILLS.map(([group, names]) => (
              <section key={group}>
                <h3>{group}</h3>
                <ul>{names.map((name) => <Skill key={name} name={name} />)}</ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="trail-title">
        <div className="wrap about__grid trail">
          <figure className="about__photo">
            <img
              src={morskieOko}
              alt="Dawid Olko standing on a boulder at the shore of Morskie Oko in the Tatra Mountains"
              width="675"
              height="900"
              loading="lazy"
              decoding="async"
            />
            <figcaption>Morskie Oko, Tatra Mountains, 02.08.2026</figcaption>
          </figure>
          <div>
            <h2 id="trail-title" style={{ fontSize: "var(--t-h2)", marginTop: 0, marginBottom: "var(--s-3)" }}>The stripes on this site</h2>
            <p className="lead">
              In the Polish mountains a trail is marked with a coloured stripe between two white ones, painted on trees
              and rocks.
            </p>
            <p>
              I borrowed the mark for this site: it shows which page you are on. The red trail leads by day. Switch to
              the night theme and you walk the yellow one.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="days-title">
        <div className="wrap">
          <h2 id="days-title">Days I code</h2>
          <Contributions username="dawidolko" />
        </div>
      </section>
    </>
  );
}

export default About;
