import React, { memo } from "react";
import GitHubCalendar from "react-github-calendar";
import { Row } from "react-bootstrap";

/* Empty days are a dark square: the default light one glares on this page. */
const calendarTheme = {
  level0: "#2b2236",
  level1: "#5f1078",
  level2: "#a800d1",
  level3: "#d97bf7",
  level4: "#f6d9ff",
};

function Github() {
  return (
    <Row
      style={{
        justifyContent: "center",
        paddingBottom: "10px",
        color: "white",
      }}>
      <h2 className="project-heading pb-4" style={{ paddingBottom: "20px" }}>
        Days I <strong className="purple">Code</strong>
      </h2>
      <div className="github-calendar-wrapper">
        <GitHubCalendar
          username="dawidolko"
          blockSize={15}
          blockMargin={5}
          theme={calendarTheme}
          fontSize={16}
        />
      </div>
    </Row>
  );
}

export default memo(Github);
