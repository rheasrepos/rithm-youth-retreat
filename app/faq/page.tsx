import Link from "next/link";
import { CopyEmail } from "@/components/CopyEmail";

export const metadata = { title: "FAQ" };

const READYMAG = "https://readymag.website/u918716038/6521655/";
const EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@therithmproject.org";

/* These were the site footer; they moved here word for word. */
export default function FaqPage() {
  return (
    <>
      <header className="hero">
        <h1>FAQ</h1>
      </header>
      <section className="faq">
        <h2>Part of Rithm&apos;s work.</h2>
        <p>This map and wall extend what the Rithm Project already does with young people; see <a href={READYMAG} target="_blank" rel="noopener">Rithm&apos;s Readymag page ↗</a> for the bigger picture.</p>
        <h2>How to reach someone.</h2>
        <p>Each organization links to its website. For a warm introduction to a specific person, email the Rithm team at <span className="mail">{EMAIL}</span> <CopyEmail email={EMAIL} /> and say who you&apos;d like to meet and why.</p>
        <h2>How the links were made.</h2>
        <p>Sticky notes are transcribed from photos of the retreat wall, word for word, with spelling mistakes fixed (<em>[illegible]</em> and <em>[crossed out]</em> mark what couldn&apos;t be read). An organization is placed next to a note only when there is a named project, report, product or law that addresses it; that evidence is linked on every connection. “Nearby” means the organization works in the area but nothing specific to that note was found, so treat it as a lead, not a match. New people, organizations and evidence come in through the <Link href="/submit">submission form</Link> and are reviewed by the Rithm team before they appear.</p>
        <h2>What the dashed underline means.</h2>
        <p><span className="ai-generated">Text with a dashed underline</span> was drafted by AI (Claude) from the retreat materials: the concern labels, domain and organization descriptions, the evidence summaries and the cross-domain notes. Figures in a dashed frame were made by code Claude wrote. The sticky notes themselves were read from photos with AI help and checked by hand; they are people&apos;s own words and are never underlined. Use the switch at the bottom right to blur AI-drafted text so only people&apos;s own words stand out. <Link href="/ai">How we used AI, in full.</Link></p>
        <h2>Sources.</h2>
        <p>The public Changemaker Network roster, Rithm&apos;s team, youth fellows and facilitators, the sticky notes from the October 2026 youth retreat, and the organizations&apos; own websites and reports. Personal contact details aren&apos;t published here; ask Rithm for those.</p>
      </section>
    </>
  );
}
