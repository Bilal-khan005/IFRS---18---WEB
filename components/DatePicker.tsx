"use client"; // runs in the browser, because the answer changes when a month is picked

import { useState } from "react";
import Source from "@/components/Source";
import { getIfrs18Dates, monthNames } from "@/lib/dates";

export default function DatePicker() {
  // The month picked by the user. It starts on June, which is month 5 counting from 0.
  const [endMonth, setEndMonth] = useState(5);
  const dates = getIfrs18Dates(endMonth);

  return (
    <>
      <div className="field">
        <label htmlFor="year-end">Our financial year ends in</label>
        <select
          id="year-end"
          value={endMonth}
          onChange={(event) => setEndMonth(Number(event.target.value))}
        >
          {monthNames.map((name, index) => (
            <option key={name} value={index}>
              {name}
            </option>
          ))}
        </select>
      </div>

      {/* aria-live makes screen readers read out the new dates */}
      <div className="card-grid" aria-live="polite">
        <section className="card">
          <h2>Your first IFRS 18 year</h2>
          <p className="big-answer">
            {dates.firstYearStart} to {dates.firstYearEnd}
          </p>
          <p>This is your first financial year beginning on or after 1 January 2027.</p>
          <Source from="standardPage" />
        </section>

        <section className="card">
          <h2>Comparative year to restate</h2>
          <p className="big-answer">
            {dates.comparativeStart} to {dates.comparativeEnd}
          </p>
          <p>
            Restate this year under IFRS 18, and reconcile each profit or loss line to the IAS 1
            figures.
          </p>
          <Source from="feedbackStatement" page="29" />
        </section>
      </div>
    </>
  );
}
