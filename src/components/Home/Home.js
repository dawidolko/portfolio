import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import portrait from "../../assets/avatar.webp";
import Particle from "../Particle";
import Home2 from "./Home2";
import Home3 from "./Home3";
import Type from "./Type";
import { AiFillGithub, AiFillInstagram, AiFillYoutube } from "react-icons/ai";
import { FaLinkedinIn, FaTiktok, FaFacebookF } from "react-icons/fa";
import { Link } from "react-router-dom";
import Button from "react-bootstrap/Button";
import ProjectCard from "../Projects/ProjectCards";
import frontendskills from "../../assets/Projects/frontend-skills.svg";
import smartrecommender from "../../assets/Projects/smartrecommender.svg";
import bitrecruit from "../../assets/Projects/bitrecruit.svg";
import workstation from "../../assets/Projects/workstation.svg";

import homeBg from "../../assets/Backgrounds/backgroundHome.webp";

function Home() {
  return (
    <section>
      <Container fluid className="home-section" id="home">
        <div
          className="section-bg-overlay"
          style={{ backgroundImage: `url(${homeBg})` }}
        />
        <Particle />
        <Container className="home-content">
          <Row className="align-items-center">
            <Col md={7} className="home-header">
              <p className="heading h1">
                Hi There!{" "}
                <span className="wave" role="img" aria-label="waving hand">
                  👋🏻
                </span>
              </p>

              <h1 className="heading-name h2">
                I'M
                <strong className="main-name"> DAWID OLKO</strong>
              </h1>

              <div className="home-type">
                <Type />
              </div>

              <div className="home-buttons">
                <Button as={Link} to="/project" variant="primary">
                  See my projects
                </Button>
                <Button as={Link} to="/resume" variant="primary" className="btn-quiet">
                  Read my CV
                </Button>
              </div>
            </Col>

            <Col md={5} className="home-portrait">
              <img
                src={portrait}
                alt="Portrait of Dawid Olko"
                className="img-fluid"
                width="560"
                height="560"
                fetchpriority="high"
              />
            </Col>
          </Row>
        </Container>
      </Container>
      <Home2 />

      {/* Featured Projects */}
      <Container fluid className="home-projects-section">
        <Container>
          <h2 className="project-heading">
            Featured <strong className="purple">Projects</strong>
          </h2>
          <p className="home-lead">
            A few highlights from my recent work.
          </p>
          <Row style={{ justifyContent: "center" }}>
            <Col xs={12} sm={6} xl={3} className="project-card">
              <ProjectCard
                slug="frontend-skills"
                imgPath={frontendskills}
                description="Free, open-source front-end skills for 17 AI coding agents: one command learns the project's stack, and the audit checks 288 sourced rules."
              />
            </Col>
            <Col xs={12} sm={6} xl={3} className="project-card">
              <ProjectCard
                slug="bitrecruit"
                imgPath={bitrecruit}
                description="Recruitment platform built with Next.js featuring job listings, candidate management, employer dashboards, and a modern responsive design."
              />
            </Col>
            <Col xs={12} sm={6} xl={3} className="project-card">
              <ProjectCard
                slug="smartrecommender"
                imgPath={smartrecommender}
                description="Recommendation system built with Django and React featuring intelligent content suggestions, user authentication, and a fully responsive interface."
              />
            </Col>
            <Col xs={12} sm={6} xl={3} className="project-card">
              <ProjectCard
                slug="workstation"
                imgPath={workstation}
                description="Workspace app built with Vue.js and TypeScript featuring task management, productivity tools, and a clean, modern user-friendly interface."
              />
            </Col>
          </Row>
          <div
            className="home-all-projects">
            <Button
              as={Link}
              to="/project"
              variant="primary">
              View All Projects &rarr;
            </Button>
          </div>
        </Container>
      </Container>

      <Home3 />

      <Container>
        <Row className="home-find-me">
          <Col md={12} className="home-about-social">
            <h2>Find Me On</h2>
            <p>
              Feel free to <span className="purple">connect </span>with me
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/dawidolko"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub (opens in a new tab)"
                  className="icon-colour  home-social-icons">
                  <AiFillGithub aria-hidden="true" />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/dawidolko/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn (opens in a new tab)"
                  className="icon-colour  home-social-icons">
                  <FaLinkedinIn aria-hidden="true" />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.instagram.com/dawid_olko/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram (opens in a new tab)"
                  className="icon-colour home-social-icons">
                  <AiFillInstagram aria-hidden="true" />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.facebook.com/olkodawid/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook (opens in a new tab)"
                  className="icon-colour home-social-icons">
                  <FaFacebookF aria-hidden="true" />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.youtube.com/@dawid_olko"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube (opens in a new tab)"
                  className="icon-colour home-social-icons">
                  <AiFillYoutube aria-hidden="true" />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.tiktok.com/@dawid_olko"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok (opens in a new tab)"
                  className="icon-colour home-social-icons">
                  <FaTiktok aria-hidden="true" />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Home;
