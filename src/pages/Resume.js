import React, { useEffect, useRef, useState } from "react";
import NewTab from "../components/NewTab";
import { Download } from "../components/icons";

/*
 * The resume page shows the live CV from cv.dawidolko.pl, the only place the CV is kept, in a frame. That page is
 * responsive, so the CV reads well on a phone, and it has real text and links. In a frame it hides its own chrome and
 * posts its height ({type: "cv:height"}, see assets/embed.js there), which sizes the frame so the page scrolls as one.
 */
const CV = "https://cv.dawidolko.pl";

function Resume() {
  const frame = useRef(null);
  const [height, setHeight] = useState(null);

  useEffect(() => {
    const onMessage = (event) => {
      if (event.origin !== CV || event.source !== frame.current?.contentWindow) return;
      const value = event.data?.type === "cv:height" ? Number(event.data.height) : NaN;
      if (Number.isFinite(value) && value > 200 && value < 20000) setHeight(value);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <div className="wrap page">
      <div className="page-head">
        <h1>Resume</h1>
        <p className="lead">The current CV, straight from cv.dawidolko.pl. The PDF is in English and Polish.</p>
        <div className="actions" style={{ marginTop: "var(--s-3)" }}>
          <NewTab className="btn" href={`${CV}/Dawid_Olko_CV_EN.pdf`}><Download /> Download the PDF</NewTab>
          <NewTab className="btn btn--quiet" href={`${CV}/Dawid_Olko_CV_PL.pdf`}>PDF in Polish</NewTab>
          <NewTab className="btn btn--quiet" href={`${CV}/en/`}>Open cv.dawidolko.pl</NewTab>
        </div>
      </div>
      <iframe
        ref={frame}
        className="resume__frame"
        src={`${CV}/en/`}
        title="Resume of Dawid Olko"
        style={height ? { height: `${height}px` } : undefined}
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}

export default Resume;
