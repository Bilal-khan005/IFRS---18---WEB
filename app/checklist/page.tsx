import type { Metadata } from "next";
import TaskList from "@/components/TaskList";

export const metadata: Metadata = { title: "Checklist" };

// Page 4: Checklist
export default function ChecklistPage() {
  return (
    <>
      <h1>Transition checklist</h1>
      <p className="intro">
        Eight tasks to work through. Your ticks are saved in this browser only, so colleagues will
        not see them.
      </p>
      <p className="source">
        This list was written for this site. It is not an official IFRS Foundation checklist. Each
        task links to the document it is based on.
      </p>

      <TaskList />
    </>
  );
}
