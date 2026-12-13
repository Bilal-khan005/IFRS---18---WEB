import type { Metadata } from "next";
import Source from "@/components/Source";

export const metadata: Metadata = { title: "What changes" };

// The five changes. To reword one, edit the text between the quotation marks.
// "page" is the page number in the IFRS 18 Project Summary.
const changes = [
  {
    title: "Income and expenses go into set categories",
    text: "Each item in profit or loss is classified as operating, investing or financing, or as income taxes or discontinued operations. Operating is the default: anything that does not belong in another category goes there, even if it is unusual or volatile. Companies such as banks and insurers put some investing and financing items in operating, because that is their main business.",
    page: "5 to 8",
  },
  {
    title: "Two new subtotals in profit or loss",
    text: "Companies must report operating profit, and profit before financing and income taxes. Both are now defined, so the figures can be compared between companies. In most cases banks would not present the second one.",
    page: "4, 5 and 8",
  },
  {
    title: "Management's own performance measures are explained in a note",
    text: "If you publish measures such as adjusted operating profit outside the financial statements, they may be management-defined performance measures (MPMs). All MPMs go in a single note that says how each is calculated and why it is used. The note also reconciles each one to the closest IFRS subtotal, with the tax and non-controlling interest effect of every adjustment.",
    page: "9 to 11",
  },
  {
    title: "Clearer rules on grouping information",
    text: "Items that share characteristics are grouped together, and items that differ are shown separately, without hiding material information. Amounts labelled 'other' need further information. If you present operating expenses by function, a note must show the depreciation, amortisation, employee benefits, impairment losses and inventory write-downs included in each line.",
    page: "4 and 13",
  },
  {
    title: "The cash flow statement changes too",
    text: "Under the indirect method, cash flows from operating activities now start from operating profit. For most companies, interest and dividends paid are financing cash flows, and interest and dividends received are investing cash flows. The earlier choice of where to show them is removed.",
    page: "14",
  },
];

// Page 2: What changes
export default function WhatChangesPage() {
  return (
    <>
      <h1>What changes</h1>
      <p className="intro">
        The five main changes, including one to the cash flow statement (IAS 7). Recognition and
        measurement do not change.
      </p>
      <Source from="effectsAnalysis" page="60" />

      <ol className="stack">
        {changes.map((change, index) => (
          <li key={change.title} className="card">
            <h2>
              {index + 1}. {change.title}
            </h2>
            <p>{change.text}</p>
            <Source from="projectSummary" page={change.page} />
          </li>
        ))}
      </ol>
    </>
  );
}
