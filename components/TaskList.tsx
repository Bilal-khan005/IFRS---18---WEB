"use client"; // runs in the browser, because the ticks are kept there

import { useSyncExternalStore } from "react";
import Source from "@/components/Source";
import { readTicks, saveTicks, watchTicks } from "@/lib/ticks";
import type { SourceName } from "@/lib/sources";

// The eight tasks. You can reword the title and text freely.
// Do not change an "id": saved ticks are matched to tasks by it.
const tasks: { id: string; title: string; text: string; from: SourceName; page: string }[] = [
  {
    id: "dates",
    title: "Confirm your dates",
    text: "Agree your first IFRS 18 year, the comparative year to restate and your first interim report.",
    from: "projectSummary",
    page: "15",
  },
  {
    id: "accounts",
    title: "Map your chart of accounts",
    text: "Assign every income and expense account to a category. Look inside 'other income' and 'other expenses' and split them where needed.",
    from: "effectsAnalysis",
    page: "46",
  },
  {
    id: "mpms",
    title: "List your performance measures",
    text: "Check annual reports, press releases and investor presentations for adjusted figures, and decide which are MPMs.",
    from: "projectSummary",
    page: "9 and 10",
  },
  {
    id: "expenses",
    title: "Decide how to present operating expenses",
    text: "Choose by nature, by function or a mix. If any are by function, check you can collect the five expenses the note requires.",
    from: "projectSummary",
    page: "13",
  },
  {
    id: "cash-flows",
    title: "Redesign the cash flow statement",
    text: "Start the indirect method from operating profit, and move interest and dividends to their new places.",
    from: "projectSummary",
    page: "14",
  },
  {
    id: "contracts",
    title: "Review loan covenants and bonus plans",
    text: "Find any that rely on operating profit or similar figures from the financial statements, and talk to the other parties early.",
    from: "effectsAnalysis",
    page: "60",
  },
  {
    id: "restate",
    title: "Restate the comparative year",
    text: "Prepare last year's figures under IFRS 18, and reconcile each profit or loss line to the IAS 1 figures.",
    from: "feedbackStatement",
    page: "29",
  },
  {
    id: "people",
    title: "Train your team and tell your readers",
    text: "Train staff and management on the new categories, and explain the new figures to investors and lenders.",
    from: "effectsAnalysis",
    page: "50",
  },
];

export default function TaskList() {
  // The saved ticks, as text such as "dates,mpms". The last part ("") is used
  // while the page is being built, before there is a browser to read from.
  const saved = useSyncExternalStore(watchTicks, readTicks, () => "");
  const tickedIds = saved.split(",");
  const doneCount = tasks.filter((task) => tickedIds.includes(task.id)).length;

  // Adds the tick if it is missing, or removes it if it is there
  function toggle(id: string) {
    const newIds = tasks
      .map((task) => task.id)
      .filter((taskId) => (taskId === id ? !tickedIds.includes(id) : tickedIds.includes(taskId)));
    saveTicks(newIds.join(","));
  }

  return (
    <>
      <p className="big-answer" aria-live="polite">
        {doneCount} of {tasks.length} tasks done
      </p>
      <progress
        className="progress-bar"
        value={doneCount}
        max={tasks.length}
        aria-label="Tasks done"
      />

      <ul className="stack">
        {tasks.map((task) => (
          <li key={task.id} className="card task">
            <input
              type="checkbox"
              id={task.id}
              checked={tickedIds.includes(task.id)}
              onChange={() => toggle(task.id)}
            />
            <div>
              <label htmlFor={task.id}>{task.title}</label>
              <p>{task.text}</p>
              <Source from={task.from} page={task.page} />
            </div>
          </li>
        ))}
      </ul>

      <button type="button" className="button" onClick={() => saveTicks("")}>
        Clear all ticks
      </button>
    </>
  );
}
