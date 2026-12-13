import Link from "next/link";
import PakistanNote from "@/components/PakistanNote";
import Source from "@/components/Source";

// Page 1: Home
export default function HomePage() {
  return (
    <>
      <h1>Getting ready for IFRS 18</h1>
      <p className="intro">
        IFRS 18 <em>Presentation and Disclosure in Financial Statements</em> sets out how companies
        present and disclose information in their financial statements. Its main focus is the
        statement of profit or loss. It changes how performance is shown, not how it is measured, so
        your overall profit figure stays the same.
      </p>
      <Source from="projectSummary" page="2 and 4" />

      <div className="card-grid">
        <section className="card">
          <h2>Issued</h2>
          <p className="big-answer">9 April 2024</p>
          <p>Issued by the International Accounting Standards Board (IASB).</p>
          <Source from="implementationPage" />
        </section>

        <section className="card">
          <h2>Effective date</h2>
          <p className="big-answer">1 January 2027</p>
          <p>
            For annual reporting periods beginning on or after this date. Companies may apply it
            earlier.
          </p>
          <Source from="standardPage" />
        </section>

        <section className="card">
          <h2>What it replaces</h2>
          <p className="big-answer">IAS 1</p>
          <p>
            Some IAS 1 paragraphs were kept in IFRS 18. Others moved to IAS 8 and IFRS 7.
          </p>
          <Source from="standardPage" />
        </section>

        <section className="card">
          <h2>How it is applied</h2>
          <p className="big-answer">Retrospectively</p>
          <p>
            You restate the prior year&apos;s comparative information. The new requirements also
            apply to interim financial statements in the first year.
          </p>
          <Source from="projectSummary" page="15" />
        </section>
      </div>

      <p>
        Next: read <Link href="/what-changes">what changes</Link>, find{" "}
        <Link href="/your-dates">your dates</Link>, then work through the{" "}
        <Link href="/checklist">checklist</Link>.
      </p>

      <PakistanNote />
    </>
  );
}
