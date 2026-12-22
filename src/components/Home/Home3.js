/*
 * Skribly on the home page: what the project is, its three main parts with
 * links, and a picture of the desktop app. It closes the page's story after
 * the featured projects, because it is the largest of them.
 */
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";
import mark from "../../assets/Skribly/mark.svg";
import agent from "../../assets/Skribly/agent.svg";
import skills from "../../assets/Skribly/skills.svg";
import tracker from "../../assets/Skribly/tracker.svg";
import shot from "../../assets/Skribly/agent.webp";
import shotSmall from "../../assets/Skribly/agent-700.webp";

const parts = [
  {
    name: "Skribly Agent",
    icon: agent,
    href: "https://agent.skribly.pl/",
    text: "Desktop app that runs Claude Code, Codex, Cursor and other coding agents side by side. Open source.",
  },
  {
    name: "agent-skills",
    icon: skills,
    href: "https://skills.skribly.pl/",
    text: "60 ready skills for coding agents: commits, reviews, tests and audits. Open source.",
  },
  {
    name: "Skribly Tracker",
    icon: tracker,
    href: "https://tracker.skribly.pl/",
    text: "Issue tracker with boards, a roadmap and a Gantt chart, and an API that agents can use.",
  },
];

function Home3() {
  return (
    <Container fluid as="section" className="home-skribly-section" aria-labelledby="skribly-title">
      <Container>
        <Row className="align-items-center">
          <Col lg={6} className="home-skribly-text">
            <h2 className="project-heading" id="skribly-title">
              <img src={mark} alt="" width="44" height="44" className="home-skribly-mark" />
              My biggest project: <strong className="skribly-name">Skribly</strong>
            </h2>
            <p>
              Tools for people who work with AI coding agents. I build it with
              four friends, as a private and non-commercial project.
            </p>
            <ul className="home-skribly-parts">
              {parts.map((part) => (
                <li key={part.name}>
                  <img src={part.icon} alt="" width="36" height="36" loading="lazy" />
                  <div>
                    <a
                      href={part.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${part.name} (opens in a new tab)`}>
                      {part.name}
                    </a>
                    <p>{part.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="home-skribly-buttons">
              <Button
                variant="primary"
                className="btn-skribly"
                href="https://skribly.pl/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit skribly.pl (opens in a new tab)">
                Visit skribly.pl
              </Button>
              <Button as={Link} to="/project/skribly" variant="primary">
                Project details
              </Button>
            </div>
          </Col>
          <Col lg={6}>
            <img
              src={shot}
              srcSet={`${shotSmall} 700w, ${shot} 1200w`}
              sizes="(max-width: 991px) calc(100vw - 24px), 560px"
              alt="Dashboard of Skribly Agent with running coding agents, tasks and repository activity"
              className="img-fluid home-skribly-shot"
              width="1200"
              height="746"
              loading="lazy"
              decoding="async"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home3;
