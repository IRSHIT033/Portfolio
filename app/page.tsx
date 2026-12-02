import { Capabilities } from "@/components/sections/capabilities";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Process } from "@/components/sections/process";
import { Proof } from "@/components/sections/proof";
import { Series } from "@/components/sections/series";
import { Signals } from "@/components/sections/signals";
import { Works } from "@/components/sections/works";
import { signals } from "@/lib/content";

// The page, top to bottom. Reorder, remove or add a section here; each one stands alone.
const SECTIONS = [Hero, Proof, Works, Capabilities, Process, Series, Signals, Contact];

// Nav links, in order. The anchors are the section ids.
const NAV: [label: string, href: string, show?: boolean][] = [
  ["Work", "#work"],
  ["Process", "#process"],
  ["Series", "#series"],
  ["Signals", "#signals", signals.length > 0],
  ["Contact", "#contact"],
];

export default function Page() {
  return (
    <div className="pg">
      <div className="grain" aria-hidden="true" />
      <header className="bar">
        <a href="#top" className="disp brand text-[22px] font-medium tracking-[-0.03em]">Irshit Mukherjee</a>
        <nav aria-label="Sections">
          {NAV.filter(([, , show = true]) => show).map(([label, href]) => <a key={href} className="lnk" href={href}>{label}</a>)}
        </nav>
      </header>
      <main>
        {SECTIONS.map((Section, i) => <Section key={i} />)}
      </main>
    </div>
  );
}
