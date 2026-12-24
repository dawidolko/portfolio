import React from "react";
import { Container } from "react-bootstrap";
import {
  SiNextdotjs,
  SiVuedotjs,
  SiLaravel,
  SiBootstrap,
} from "react-icons/si";
import Javascript from "../../assets/TechIcons/Javascript.svg";
import Typescript from "../../assets/TechIcons/Typescript.svg";
import ReactIcon from "../../assets/TechIcons/React.svg";
import Tailwind from "../../assets/TechIcons/Tailwind.svg";
import Node from "../../assets/TechIcons/Node.svg";
import SQL from "../../assets/TechIcons/SQL.svg";
import Python from "../../assets/TechIcons/Python.svg";
import Docker from "../../assets/TechIcons/Docker.svg";
import Git from "../../assets/TechIcons/Git.svg";

const image = (src) => <img src={src} alt="" loading="lazy" decoding="async" />;

const areas = [
  {
    name: "Frontend",
    tools: [
      ["JavaScript", image(Javascript)],
      ["TypeScript", image(Typescript)],
      ["React.js", image(ReactIcon)],
      ["Next.js", <SiNextdotjs aria-hidden="true" />],
      ["Vue.js", <SiVuedotjs aria-hidden="true" color="#4FC08D" />],
      ["Tailwind CSS", image(Tailwind)],
      ["Bootstrap", <SiBootstrap aria-hidden="true" color="#A98BE0" />],
    ],
  },
  {
    name: "Backend",
    tools: [
      ["Laravel", <SiLaravel aria-hidden="true" color="#FF5A4D" />],
      ["Node.js", image(Node)],
      ["SQL / MySQL", image(SQL)],
    ],
  },
  {
    name: "AI and tools",
    tools: [
      ["Python", image(Python)],
      ["Docker", image(Docker)],
      ["Git", image(Git)],
    ],
  },
];

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container className="home-intro">
        <div className="home-about-description">
          <h2>
            LET ME <span className="purple">INTRODUCE</span> MYSELF
          </h2>
          <p className="home-intro-lead">
            I'm a Fullstack / AI Developer from{" "}
            <b className="purple">Rzeszów, Poland</b> who loves transforming
            ideas into beautiful, functional websites and applications.
          </p>
          <p className="home-about-body">
            I enjoy working across both frontend and backend stacks. My key
            areas of interest include developing{" "}
            <b className="purple">Web Applications</b> and{" "}
            <b className="purple">UI/UX Design</b>, and creating aesthetically
            pleasing, user-friendly digital experiences with strong SEO
            optimization.
          </p>
        </div>
        <dl className="home-stack">
          {areas.map(({ name, tools }) => (
            <div key={name}>
              <dt>{name}</dt>
              {tools.map(([tool, icon]) => (
                <dd key={tool}>
                  {icon}
                  {tool}
                </dd>
              ))}
            </div>
          ))}
        </dl>
      </Container>
    </Container>
  );
}
export default Home2;
