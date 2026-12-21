import React, { useEffect } from "react";
import Blaze from "../components/Blaze";
import { Signpost } from "../components/Sign";
import ThemeSwitch from "../components/ThemeSwitch";

const COLOURS = [
  ["--paper", "Page ground"],
  ["--tint", "Second ground"],
  ["--sheet", "Boards and panels"],
  ["--line", "Dividing lines"],
  ["--soft", "Secondary text"],
  ["--ink", "Text and posts"],
  ["--accent", "Trail colour"],
];
const TYPE = [
  ["--t-name", "Dawid Olko", "The name on the home page, nowhere else"],
  ["--t-h1", "Page title", "One on every page"],
  ["--t-h2", "Section title", "Sections and large project rows"],
  ["--t-lead", "Lead text and small titles", "The first paragraph, titles inside a section"],
  ["--t-body", "Body text in Brygada 1918", "Everything that is read"],
  ["--t-small", "Captions and notes in Overpass", "Captions, dates, notes"],
];
const SPACE = ["--s-1", "--s-2", "--s-3", "--s-4", "--s-6", "--s-8"];
const SIGNS = [
  { to: "/project", name: "Projects", note: "a note on the board" },
  { to: "/styleguide", name: "Style guide", note: "you are here" },
];
const sans = (size) => ["--t-body", "--t-lead"].indexOf(size) === -1;

function Styleguide() {
  useEffect(() => {
    document.title = "Style guide | Dawid Olko";
  }, []);

  return (
    <div className="guide wrap page">
      <div className="page-head">
        <h1>Style guide</h1>
        <p className="lead">
          The parts this site is made of. The colours come from a mountain trail: lake mist and the red trail by day,
          deep water and the yellow trail by night.
        </p>
      </div>

      <section aria-labelledby="sg-colour">
        <div className="section__head">
          <h2 id="sg-colour" style={{ marginBottom: 0 }}>Colour</h2>
          <span className="small" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>Day and night <ThemeSwitch /></span>
        </div>
        <ul className="swatches">
          {COLOURS.map(([name, use]) => (
            <li key={name}><i style={{ background: `var(${name})` }} />{use}<br /><span className="soft">{name}</span></li>
          ))}
        </ul>
        <p style={{ marginTop: "var(--s-3)" }}>
          The trail colour marks two things: what you can use, and where you are. Amber belongs to Skribly and appears
          only on what leads there.
        </p>
      </section>

      <section aria-labelledby="sg-type">
        <h2 id="sg-type">Type</h2>
        <ul className="scale">
          {TYPE.map(([size, sample, use]) => (
            <li key={size}>
              <span style={{ display: "block", fontSize: `var(${size})`, lineHeight: 1.15, fontFamily: `var(${sans(size) ? "--sans" : "--serif"})`, fontWeight: sans(size) && size !== "--t-small" ? 800 : 500 }}>{sample}</span>
              <span className="small soft">{use} ({size})</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="sg-space">
        <h2 id="sg-space">Space</h2>
        <ul className="spaces">
          {SPACE.map((name) => <li key={name}><i style={{ width: `var(${name})` }} />{name}</li>)}
        </ul>
      </section>

      <section aria-labelledby="sg-mark">
        <h2 id="sg-mark">Trail mark and signpost</h2>
        <p><Blaze /> The mark stands by the name, by the open page and on every board. It is never a bullet or a border.</p>
        <Signpost label="Sample signpost" items={SIGNS} />
      </section>

      <section aria-labelledby="sg-buttons">
        <h2 id="sg-buttons">Buttons</h2>
        <div className="actions">
          <button type="button" className="btn">Main action</button>
          <button type="button" className="btn btn--quiet">Other action</button>
          <button type="button" className="chip" aria-pressed="false">Filter</button>
          <button type="button" className="chip" aria-pressed="true">Filter in use</button>
        </div>
      </section>
    </div>
  );
}

export default Styleguide;
