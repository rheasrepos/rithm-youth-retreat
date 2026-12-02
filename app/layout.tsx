import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { RouteTint } from "@/components/RouteTint";
import { AIControls } from "@/components/AIControls";

export const metadata: Metadata = {
  title: { default: "The Rithm Project: Youth Portal", template: "%s · The Rithm Project: Youth Portal" },
  description: "What young changemakers wrote at the Rithm retreat, word for word, and who in the network is already working on each concern.",
};

const READYMAG = "https://readymag.website/u918716038/6521655/";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Google+Sans:wght@400..700&family=Space+Grotesk:wght@400;500;700&family=Hanken+Grotesk:ital,wght@0,400;0,700;1,400&display=swap" />
      </head>
      <body>
        <RouteTint />
        <div className="wrap">
          <nav>
            <a className="brand" href="https://www.therithmproject.org/" target="_blank" rel="noopener"><span className="rmark" aria-hidden="true" />The Rithm Project: Youth Portal</a>
            <div className="topnav">
              <Link href="/">Changemaker Network</Link>
              <Link href="/wall">Ecosystem Mapping</Link>
              <Link href="/words">The words</Link>
              <Link href="/zine">The Rithm Review</Link>
              <Link href="/team">Team</Link>
              <Link href="/submit">Add yourself / claim a note</Link>
              <a href={READYMAG} target="_blank" rel="noopener">Rithm&apos;s work ↗</a>
            </div>
          </nav>
          {children}
          <footer className="slim">
            <p><Link href="/faq">FAQ: how this site works, how to reach someone, what the dashed underline means</Link></p>
            <p><a href={READYMAG} target="_blank" rel="noopener">Rithm&apos;s work ↗</a></p>
          </footer>
        </div>
        <AIControls />
      </body>
    </html>
  );
}
