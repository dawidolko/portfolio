import React from "react";

/* The trail mark. It names nothing by itself, so it is hidden from assistive technology. */
function Blaze() {
  return <span className="blaze" aria-hidden="true" />;
}

export default Blaze;
