/*
 * The Skribly mark drawn in the page, so its blocks can move apart while the
 * pointer is over the link, heading or row it stands in (`skribly-host`, see
 * style.css). `part` picks the colour and the sign cut into the second block:
 * agent, skills or tracker; without it the mark of the whole project.
 */
import React from "react";

const PARTS = {
  skribly: { colour: "#f5b653" },
  agent: { colour: "#fb923c", sign: "M40.6 19.4l3.6 3.6-3.6 3.6M45.6 28.4h2.6" },
  skills: { colour: "#a78bfa", sign: "M44 18.6v8.8M39.6 23h8.8" },
  tracker: { colour: "#38bdf8", sign: "M40.4 23.6l2.8 2.8 4.8-5.4" },
};

function SkriblyMark({ part = "skribly", size = 20, className = "" }) {
  const { colour, sign } = PARTS[part];
  const cut = `sk-cut-${part}`;

  return (
    <svg
      className={`skribly-mark ${className}`.trim()}
      viewBox="3 3 58 61.5"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false">
      <rect className="skribly-mark-a" x="13" y="13" width="20" height="20" rx="2.5" fill={colour} />
      {sign && (
        <mask id={cut} maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
          <rect width="64" height="64" fill="#fff" />
          <path d={sign} fill="none" stroke="#000" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </mask>
      )}
      <rect className="skribly-mark-b" x="37" y="13" width="14" height="20" rx="2" fill="#ecedf0" mask={sign && `url(#${cut})`} />
      <rect x="13" y="37" width="38" height="7.5" rx="2" fill="#ecedf0" />
      <rect className="skribly-mark-c" x="13" y="48" width="19" height="6" rx="2" fill="#ecedf0" />
      <circle className="skribly-mark-d" cx="38.5" cy="51" r="3" fill={colour} />
      <circle className="skribly-mark-d" cx="47.5" cy="51" r="3" fill={colour} opacity="0.55" />
    </svg>
  );
}

export default SkriblyMark;
