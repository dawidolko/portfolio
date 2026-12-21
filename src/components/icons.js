/* Line icons drawn on one 24px grid with one stroke, so they sit together in the bar. */
import React from "react";

function Line({ children }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

export const Moon = () => <Line><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" /></Line>;
export const Sun = () => <Line><circle cx="12" cy="12" r="4" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8" /></Line>;
export const Heart = () => <Line><path d="M12 20S3.5 15 3.5 9A4.6 4.6 0 0 1 12 6.5 4.6 4.6 0 0 1 20.5 9C20.5 15 12 20 12 20Z" /></Line>;
export const Cup = () => <Line><path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9ZM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v2.5M13 3v2.5" /></Line>;
export const Download = () => <Line><path d="M12 3v12M7 10.5l5 5 5-5M4 20h16" /></Line>;
export const Cross = () => <Line><path d="M5 5l14 14M19 5 5 19" /></Line>;
export const Left = () => <Line><path d="M15 5l-7 7 7 7" /></Line>;
export const Right = () => <Line><path d="M9 5l7 7-7 7" /></Line>;
