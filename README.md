# IAS 1 to IFRS 18

A small website that helps finance teams in Pakistan prepare for the move from IAS 1 to IFRS 18.

| Page | What it does |
| --- | --- |
| Home | Says what IFRS 18 is, with four key facts |
| What changes | Explains the five main changes |
| Your dates | Shows your first IFRS 18 year and the year to restate, from your year-end month |
| Checklist | Lists eight tasks to tick off, and counts how many are done |

There is no database and no sign-in. Checklist ticks stay in the browser of the person who ticks them.

## Run it on your computer

1. Install [Node.js](https://nodejs.org) (the "LTS" version), if you do not have it.
2. Open a terminal in this folder. In GitHub Desktop: **Repository > Open in Command Prompt**.
3. Type `npm install` and press Enter. You only need to do this once.
4. Type `npm run dev` and press Enter.
5. Open <http://localhost:3000> in your browser.

To stop the site, press Ctrl + C in the terminal.

Before you publish a change, run these two checks. Both should finish without errors:

- `npm run lint` looks for mistakes in the code.
- `npm run build` builds the site the way Vercel does.

Next.js, the tool the site is built with, collects anonymous usage statistics from the computer that
runs these commands. To turn that off, run `npx next telemetry disable` once.

Next.js also creates a file called `AGENTS.md`, with notes for AI coding tools. You can commit it or
ignore it. It is not part of the site, and it comes back if you delete it.

## Change the colours

Every colour is at the top of one file: `app/globals.css`.

1. Open `app/globals.css` in any text editor, such as Notepad.
2. Change a colour code, for example `--brand: #14532d;` to `--brand: #1e3a8a;` for dark blue.
3. Save. If the site is running, the page updates by itself.

| Name | Where it is used |
| --- | --- |
| `--brand` | Main colour: header, buttons, headings and links |
| `--on-brand` | Text on top of the main colour |
| `--background` | Page background |
| `--panel` | Background of boxes |
| `--text` | Normal text |
| `--text-soft` | Sources and small notes |
| `--border` | Lines around boxes |

Keep text dark on a light background, or light on a dark one, so it stays readable.

## Change the words

| To change | Open |
| --- | --- |
| Home page | `app/page.tsx` |
| The five changes | `app/what-changes/page.tsx` |
| The eight tasks | `components/TaskList.tsx` |
| The date calculation | `lib/dates.ts` |
| The note about Pakistan | `components/PakistanNote.tsx` |
| Links to sources | `lib/sources.ts` |

## Sources

Every fact comes from the IFRS Foundation's website, read on 13 December 2026. The site also shows the
source under each fact.

| Fact | IFRS Foundation source |
| --- | --- |
| Issued on 9 April 2024 | [IFRS 18 supporting material page][support] |
| Effective for annual periods beginning on or after 1 January 2027; may be applied earlier | [IFRS 18 standard page][standard] |
| Replaces IAS 1; some paragraphs moved to IAS 8 and IFRS 7 | [IFRS 18 standard page][standard] |
| Applied retrospectively; prior year restated; applies to interim statements in the first year | [Project Summary][summary], page 15 |
| Presentation changes, but not the overall profit figure | [Project Summary][summary], pages 2 and 4 |
| Recognition and measurement do not change | [Effects Analysis][effects], page 60 |
| Change 1: categories | [Project Summary][summary], pages 5 to 8 |
| Change 2: new subtotals | [Project Summary][summary], pages 4, 5 and 8 |
| Change 3: management-defined performance measures | [Project Summary][summary], pages 9 to 11 |
| Change 4: grouping and operating expenses | [Project Summary][summary], pages 4 and 13 |
| Change 5: statement of cash flows | [Project Summary][summary], page 14 |
| First-year reconciliation to IAS 1, and interim headings and subtotals | [Feedback Statement][feedback], page 29 |
| Chart of accounts mapping | [Effects Analysis][effects], page 46 |
| Training and communication | [Effects Analysis][effects], page 50 |
| Loan covenants and pay linked to profit measures | [Effects Analysis][effects], page 60 |
| Who uses IFRS in Pakistan; past deferrals and exemptions | [Pakistan jurisdiction profile][pakistan], last updated 11 July 2024 |

The checklist was written for this site and is not an official IFRS Foundation list. The site is general
information, not professional advice, and is not connected with the IFRS Foundation.

[standard]: https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/
[support]: https://www.ifrs.org/supporting-implementation/supporting-materials-by-ifrs-standards/ifrs-18/
[summary]: https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf
[effects]: https://www.ifrs.org/content/dam/ifrs/publications/amendments/english/2024/effect-analysis-ifrs18-april2024.pdf
[feedback]: https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/feedbackstatement-ifrs18-april2024.pdf
[pakistan]: https://www.ifrs.org/use-around-the-world/use-of-ifrs-standards-by-jurisdiction/view-jurisdiction/pakistan/
