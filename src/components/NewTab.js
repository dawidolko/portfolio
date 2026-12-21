import React from "react";

/* A link that leaves the site says so to a screen reader. */
function NewTab({ href, children, ...rest }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
      <span className="sr"> (opens in a new tab)</span>
    </a>
  );
}

export default NewTab;
