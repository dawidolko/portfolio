import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import morskieOko from "../../assets/morskie-oko-2026.webp";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row className="align-items-center">
          <Col md={8} className="home-about-description">
            <h2>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h2>
            <p className="home-about-body">
              I'm a Fullstack / AI Developer from{" "}
              <b className="purple">Rzeszów, Poland</b> who loves transforming
              ideas into beautiful, functional websites and applications.
              <br />
              <br />
              I'm proficient in
              <i>
                <b className="purple">
                  {" "}
                  JavaScript, TypeScript, React, Vue.js, and PHP{" "}
                </b>
              </i>
              and I enjoy working across both frontend and backend stacks.
              <br />
              <br />
              My key areas of interest include developing
              <i>
                <b className="purple"> Web Applications, UI/UX Design, </b>
              </i>
              and creating aesthetically pleasing, user-friendly digital
              experiences with strong SEO optimization.
              <br />
              <br />
              Whenever possible, I love building projects with
              <b className="purple"> React.js</b>,{" "}
              <b className="purple">Vue.js</b>, and modern frameworks like{" "}
              <i>
                <b className="purple">Next.js</b> and{" "}
                <b className="purple">Laravel</b>.
              </i>
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <img
              src={morskieOko}
              className="img-fluid"
              alt="Dawid Olko standing on a boulder at the shore of Morskie Oko in the Tatra Mountains"
              width="675"
              height="900"
              loading="lazy"
              decoding="async"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
