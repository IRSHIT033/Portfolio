"use client";

import { useScroll } from "motion/react";
import { useRef, useState } from "react";

import { Hands } from "@/components/visuals/hands";
import { contact, videos } from "@/lib/content";
import { youtubeUrl } from "@/lib/site";

const SOCIALS: [label: string, url: string][] = [["LinkedIn", contact.linkedin], ["X", contact.x], ["GitHub", contact.github]];
// doubled so the scrolling strip loops without a seam
const STRIP = [false, true].flatMap((dup) => videos.map((v) => ({ ...v, dup })));

// Beat 5: the hands start apart and close as the visitor reaches the end of the page.
export function Contact() {
  const hands = useRef<HTMLDivElement>(null);
  const [touch, setTouch] = useState(false);
  const { scrollYProgress } = useScroll({ target: hands, offset: ["start 90%", "start 30%"] });

  return (
    <section id="contact" className="sec deep pt-[88px] pb-10">
      <h2 className="serif relative z-[2] m-0 text-center text-[clamp(64px,9.5vw,150px)] leading-[0.95]">let&apos;s work together</h2>
      <div ref={hands} className="hands relative -mt-2" role="img" aria-label="Two hands reaching for each other, drawn in ASCII. They close as you reach the end of the page until the fingertips touch and glow.">
        {/* where "Let's talk" lands: the hands sit high enough to have touched, with the links in view below */}
        <span id="talk" aria-hidden="true" className="pointer-events-none absolute left-0 h-px w-px" style={{ top: "calc(var(--nav-h) - 22svh)" }} />
        <Hands progress={scrollYProgress} onTouch={setTouch} />
      </div>
      <div className="wrap relative z-[1] flex flex-col items-center gap-5 text-center">
        <span className="t78 inline-flex items-center gap-2.5" aria-live="polite"><span className={"dot" + (touch ? " on" : "")} />{touch ? "Connected. Say hi." : "Connecting…"}</span>
        <div className="flex flex-wrap items-center justify-center gap-x-[26px] gap-y-1">
          {contact.bookingUrl && <a className="cta" href={contact.bookingUrl} target="_blank" rel="noopener">Book a 30-min call</a>}
          {contact.email && <a className="lnk" href={`mailto:${contact.email}`}>{contact.email}</a>}
          {SOCIALS.map(([label, url]) => <a key={label} className="lnk" href={url} target="_blank" rel="noopener">{label} ↗</a>)}
        </div>
      </div>
      <div className="mt-14 flex flex-col gap-3">
        <div className="wrap flex w-full justify-between"><span className="t56 text-sm">Or watch me explain things</span><a className="lnk min-h-0" href={contact.youtube} target="_blank" rel="noopener">YouTube ↗</a></div>
        <div className="strip"><div className="lane">
          {STRIP.map((v) => (
            <a key={v.id + v.dup} className="th" href={youtubeUrl(v.id, v.short)} target="_blank" rel="noopener" aria-label={v.title} tabIndex={v.dup ? -1 : 0} aria-hidden={v.dup}>
              <img src={`/thumbs/${v.id}.jpg`} alt="" loading="lazy" />
            </a>
          ))}
        </div></div>
      </div>
      <footer className="wrap t56 mt-14 flex justify-between gap-4 max-sm:flex-col max-sm:gap-1 pt-5 text-[13px]" style={{ borderTop: "1px solid var(--line)" }}>
        <span>© 2026 Irshit Mukherjee</span><span>Hands after Michelangelo, The Creation of Adam (public domain)</span>
      </footer>
    </section>
  );
}
