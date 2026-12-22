import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";
import Github from "./Github";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import portraitImg from "../../assets/avatar.webp";
import morskieOko from "../../assets/morskie-oko-2026.webp";
import Toolstack from "./Toolstack";

import aboutBg from "../../assets/Backgrounds/backgroundAbout.webp";

function About() {
  return (
    <>
      {" "}
      <Particle />
      <Container fluid className="about-section">
        <div
          aria-hidden="true"
          className="section-bg-overlay"
          style={{ backgroundImage: `url(${aboutBg})` }}
        />
        <Container>
          <Row className="align-items-center about-intro">
            <Col lg={6}>
              <h1>
                Know Who <strong className="purple">I'M</strong>
              </h1>
              <Aboutcard />
            </Col>
            {/*
              The second photo is from outside work, on a page that is otherwise
              about technology. Its caption carries the place and the date.
            */}
            <Col lg={6} className="about-photos">
              <figure>
                <img
                  src={portraitImg}
                  alt="Portrait of Dawid Olko"
                  width="560"
                  height="560"
                  fetchpriority="high"
                />
                <figcaption>At my desk</figcaption>
              </figure>
              <figure>
                <img
                  src={morskieOko}
                  alt="Dawid Olko standing on a boulder at the shore of Morskie Oko in the Tatra Mountains"
                  width="675"
                  height="900"
                  decoding="async"
                />
                <figcaption>Morskie Oko, 02.08.2026</figcaption>
              </figure>
            </Col>
          </Row>

          <h2 className="project-heading">
            Professional <strong className="purple">Skillset </strong>
          </h2>

          <Techstack />

          <h2 className="project-heading">
            <strong className="purple">Tools</strong> I use
          </h2>
          <Toolstack />

          <Github />
        </Container>
      </Container>
    </>
  );
}

export default About;
