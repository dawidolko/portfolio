import React, { memo } from "react";
import GitHubCalendar from "react-github-calendar";
import { Row } from "react-bootstrap";

/* Empty days are a dark square: the default light one glares on this page. */
const calendarTheme = {
  level0: "#17332a",
  level1: "#0b5c45",
  level2: "#0b7f5c",
  level3: "#10b981",
  level4: "#6ee7b7",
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
