import type { Metadata } from "next";
import DatePicker from "@/components/DatePicker";
import PakistanNote from "@/components/PakistanNote";
import Source from "@/components/Source";

export const metadata: Metadata = { title: "Your dates" };

// Page 3: Your dates
export default function YourDatesPage() {
  return (
    <>
      <h1>Your dates</h1>
      <p className="intro">
        Pick the month your financial year ends to see your first IFRS 18 year and the year you need
        to restate.
      </p>

      <DatePicker />

      <div className="stack">
        <section className="card">
          <h2>Interim reports come first</h2>
          <p>
            In the first year, condensed interim financial statements must already show the headings
            and subtotals required by IFRS 18, and include the reconciliation to IAS 1. Your first
            quarterly or half-yearly report will need them before your annual report does.
          </p>
          <Source from="feedbackStatement" page="29" />
        </section>

        <PakistanNote />
      </div>

      <p className="source">
        These dates assume a 12-month year ending on the last day of the month, no early
        application, and one year of comparative information.
      </p>
    </>
  );
}
