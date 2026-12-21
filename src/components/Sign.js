import React from "react";
import { Link } from "react-router-dom";
import Blaze from "./Blaze";

/* One board of the signpost: where it leads and what is there. */
export function Sign({ to, name, note }) {
  return (
    <Link className="sign" to={to}>
      <Blaze />
      <span className="sign__name">{name}</span>
      <span className="sign__note">{note}</span>
    </Link>
  );
}

export function Signpost({ label, items }) {
  return (
    <nav aria-label={label} className="signpost">
      <ul className="signs">
        {items.map((item, index) => (
          <li key={item.to} style={{ "--n": index }}>
            <Sign {...item} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
