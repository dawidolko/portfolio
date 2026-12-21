import React, { useEffect, useState } from "react";
import NewTab from "./NewTab";

const API = "https://github-contributions-api.jogruber.de/v4";
const STRENGTH = ["12%", "32%", "54%", "77%", "100%"];

/*
 * The last year of GitHub activity, one square a day and one column a week. The
 * squares are decoration for the sentence above them, which says the same in
 * words. The box keeps its height while the data loads and when it does not.
 */
function Contributions({ username }) {
  const [year, setYear] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`${API}/${username}?y=last`)
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(response.statusText))))
      .then((data) => active && setYear(data))
      .catch(() => active && setFailed(true));
    return () => {
      active = false;
    };
  }, [username]);

  /* The first column starts on a Sunday, so the first day moves down to its own row. */
  const offset = year ? new Date(year.contributions[0].date).getUTCDay() + 1 : 1;

  return (
    <div style={{ marginTop: "var(--s-3)" }}>
      <p>
        {year && `${year.total.lastYear.toLocaleString("en")} contributions on GitHub in the last year. `}
        {failed && "The activity calendar did not load. "}
        <NewTab className="link" href={`https://github.com/${username}`}>See the profile on GitHub</NewTab>
      </p>
      <div className="year__box">
        {year && (
          /* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */
          <div className="year__scroll" tabIndex={0} role="region" aria-label="Activity calendar">
            <div className="year__grid" aria-hidden="true">
              {year.contributions.map(({ date, count, level }, index) => (
                <i key={date} title={`${date}: ${count}`} style={{ "--v": STRENGTH[level], ...(index ? {} : { gridRowStart: offset }) }} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Contributions;
