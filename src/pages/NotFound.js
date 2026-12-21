import React, { useEffect } from "react";
import { Signpost } from "../components/Sign";

const WAYS = [
  { to: "/", name: "Home", note: "start again" },
  { to: "/project", name: "Projects", note: "what I have built" },
  { to: "/blog", name: "Blog", note: "photo stories" },
];

function NotFound() {
  useEffect(() => {
    document.title = "Page not found | Dawid Olko";
  }, []);

  return (
    <div className="wrap page-head page">
      <h1>Page not found</h1>
      <p className="lead">This address does not exist on this site. The trail goes on this way:</p>
      <div style={{ maxWidth: "30rem", marginTop: "4rem" }}><Signpost label="Ways on" items={WAYS} /></div>
    </div>
  );
}

export default NotFound;
