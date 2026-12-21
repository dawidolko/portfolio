import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Case, Row, Tile } from "../components/ProjectRow";
import { matching } from "../components/projectUtils";
import cards from "../data/project-cards.json";
import highlights from "../data/highlights.json";

const TECHNOLOGIES = ["React", "Vue.js", "TypeScript", "Next.js", "Laravel", "PHP", "Python", "Node.js", "Java", "SQL", "Docker", "Tailwind CSS", "Local LLM"];

const bySlug = (slug) => cards.find((item) => item.slug === slug);
const cases = Object.keys(highlights.cases);
const tiles = Object.keys(highlights.tiles);
const rest = cards.filter(({ slug }) => !highlights.cases[slug] && !highlights.tiles[slug]);

function Projects() {
  const [params, setParams] = useSearchParams();
  /*
   * The served page always lists everything, so the address can only filter it
   * after the first render.
   */
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const asked = ready ? params.get("stack") : null;
  const found = asked ? matching(cards, asked) : cards;
  const chips = asked && !TECHNOLOGIES.includes(asked) ? [...TECHNOLOGIES, asked] : TECHNOLOGIES;
  const choose = (name) => setParams(name && name !== asked ? { stack: name } : {}, { replace: true });

  return (
    <div className="wrap page">
      <div className="page-head">
        <h1>Projects</h1>
        <p className="lead">
          {cards.length} projects I have worked on since 2023, from full-stack shops and machine learning studies to
          small tools that run in a browser tab.
        </p>
      </div>

      <div className="filter" role="group" aria-labelledby="filter-label">
        <p className="filter__label" id="filter-label">Show projects built with</p>
        <div className="filter__list">
          <button type="button" className="chip" aria-pressed={!asked} onClick={() => choose(null)}>
            Everything <span>{cards.length}</span>
          </button>
          {chips.map((name) => (
            <button key={name} type="button" className="chip" aria-pressed={asked === name} onClick={() => choose(name)}>
              {name} <span>{matching(cards, name).length}</span>
            </button>
          ))}
        </div>
        <p className="sr" role="status">{asked ? `${found.length} projects built with ${asked}` : ""}</p>
      </div>

      {asked ? (
        <section className="group" aria-labelledby="found">
          <h2 id="found">{found.length ? `Built with ${asked}` : `Nothing here lists ${asked}`}</h2>
          <div className="tiles">
            {found.map((project) => <Tile key={project.slug} project={project} />)}
          </div>
        </section>
      ) : (
        <>
          <section className="group" aria-labelledby="group-main">
            <h2 className="sr" id="group-main">Main projects</h2>
            <div className="cases">
              {cases.map((slug, index) => (
                <Case key={slug} project={bySlug(slug)} text={highlights.cases[slug]} eager={index === 0} />
              ))}
            </div>
          </section>
          <section className="group" aria-labelledby="group-apps">
            <h2 id="group-apps">Shops, tools and sites</h2>
            <div className="tiles">
              {tiles.map((slug) => <Tile key={slug} project={bySlug(slug)} text={highlights.tiles[slug]} />)}
            </div>
          </section>
          <section className="group" aria-labelledby="group-rest">
            <h2 id="group-rest">All the others</h2>
            <div className="lines">
              {rest.map((project) => <Row key={project.slug} project={project} />)}
            </div>
          </section>
        </>
      )}
    </div>
  );
}

export default Projects;
