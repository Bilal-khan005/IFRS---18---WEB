import Source from "@/components/Source";

// The reminder about local rules, shown on the Home and Your dates pages
export default function PakistanNote() {
  return (
    <section className="card">
      <h2>Check the position in Pakistan</h2>
      <p>
        The dates on this site are the ones set by the IASB. The IFRS Foundation notes that Pakistan
        has deferred or exempted companies from some Standards in the past, so confirm with the SECP
        (and the SBP, for banks) that IFRS 18 applies to your company from the same date.
      </p>
      <p>
        Listed, other public-interest and large-sized companies use IFRS Accounting Standards.
        Medium-sized companies use the IFRS for SMEs Accounting Standard instead.
      </p>
      <Source from="pakistanProfile" />
    </section>
  );
}
