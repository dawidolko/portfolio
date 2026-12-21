/*
 * One project in the three sizes the site uses: Case (a large row with the
 * screenshot and what the project shows), Tile (a picture with a short text)
 * and Row (one line of the index).
 */
import React from "react";
import { Link } from "react-router-dom";
import NewTab from "./NewTab";
import { dateRange, repoUrl, WORK } from "./projectUtils";

/*
 * The picture repeats the link of the title beside it, so it is left out of
 * the tab order and hidden from assistive technology.
 */
function Shot({ project, sizes, eager }) {
  if (!project.shot) return <span className="shot" aria-hidden="true" />;
  const { large, small } = project.shot;
  // The eager picture is the first project, and scripts/sync-projects.js keeps a copy of it on this origin.
  const base = eager ? "/work" : WORK;
  const set = small ? { srcSet: `${base}/${small} 800w, ${base}/${large} 1280w`, sizes } : {};
  return (
    <Link className="shot" to={`/project/${project.slug}`} tabIndex={-1} aria-hidden="true">
      <img src={`${base}/${small || large}`} {...set} alt="" width="800" height="450" decoding="async" {...(eager ? { fetchpriority: "high" } : { loading: "lazy" })} />
    </Link>
  );
}

function Links({ project }) {
  const code = repoUrl(project);
  const { title, live, video } = project;
  if (!live && !code && !video) return null;
  return (
    <div className="case__links">
      {live && <NewTab className="link" href={live}>Live site<span className="sr"> of {title}</span></NewTab>}
      {!live && video && <NewTab className="link" href={video}>Video<span className="sr"> of {title}</span></NewTab>}
      {code && <NewTab className="link" href={code}>Source code<span className="sr"> of {title}</span></NewTab>}
    </div>
  );
}

const Title = ({ project }) => <h3><Link to={`/project/${project.slug}`}>{project.title}</Link></h3>;

export function Case({ project, text, eager }) {
  return (
    <article className="case">
      <Shot project={project} eager={eager} sizes="(min-width: 1300px) 700px, (min-width: 900px) 54vw, 92vw" />
      <div>
        <Title project={project} />
        <p className="case__meta">{project.kind}, {dateRange(project)}</p>
        <p>{text || project.tagline}</p>
        <ul className="case__shows">
          {project.shows.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <Links project={project} />
      </div>
    </article>
  );
}

export function Tile({ project, text }) {
  return (
    <article className="tile">
      <Shot project={project} sizes="(min-width: 1300px) 400px, (min-width: 700px) 45vw, 92vw" />
      <Title project={project} />
      <p className="case__meta">{project.kind}, {dateRange(project)}</p>
      <p>{text || project.tagline}</p>
      <Links project={project} />
    </article>
  );
}

export function Row({ project }) {
  return (
    <article className="line">
      <Shot project={project} sizes="144px" />
      <div>
        <Title project={project} />
        <p className="case__meta">{project.kind}, {dateRange(project)}</p>
      </div>
      <Links project={project} />
    </article>
  );
}
