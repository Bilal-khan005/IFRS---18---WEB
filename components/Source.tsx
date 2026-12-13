import { sources, type SourceName } from "@/lib/sources";

// The small "Source: ..." line shown under each fact.
// "from" is a short name in lib/sources.ts; "page" is the page number in a PDF.
export default function Source({ from, page }: { from: SourceName; page?: string }) {
  const source = sources[from];
  // "page 15" for one page, "pages 2 and 4" for several
  const pageWord = page?.includes(" ") ? "pages" : "page";

  return (
    <p className="source">
      Source: <a href={source.url}>{source.name}</a>
      {page && `, ${pageWord} ${page}`}
    </p>
  );
}
