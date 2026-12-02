// Small line icons, drawn on a 24px grid in the current text colour. Add a shape here to use a new name.
const SHAPES: Record<string, React.ReactNode> = {
  inbox: <><path d="M3 13h5l2 3h4l2-3h5" /><path d="M5.5 5h13L21 13v6H3v-6z" /></>,
  graph: <><circle cx="6" cy="6" r="2.5" /><circle cx="18" cy="7" r="2.5" /><circle cx="12" cy="18" r="2.5" /><path d="M8.5 6.2l7 .6M7.2 8.3l3.6 7.4M16.8 9.3l-3.6 6.4" /></>,
  notes: <><path d="M6 3h9l4 4v14H6z" /><path d="M14 3v5h5M9 12h7M9 16h5" /></>,
  log: <><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1" /><path d="M3.5 3.5V9H9" /><path d="M12 7.5V12l3 2" /></>,
  db: <><ellipse cx="12" cy="5.5" rx="7.5" ry="2.5" /><path d="M4.5 5.5v13c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-13M4.5 12c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5" /></>,
  target: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1" /></>,
  bulb: <><path d="M9.5 18h5M10.5 21h3" /><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z" /></>,
  option: <><circle cx="6" cy="5" r="2" /><circle cx="6" cy="19" r="2" /><circle cx="18" cy="8" r="2" /><path d="M6 7v10M18 10c0 4.5-5.5 4-11 7.5" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7" />,
  scope: <><path d="M6 2.5V16a2 2 0 0 0 2 2h13.5" /><path d="M2.5 6H16a2 2 0 0 1 2 2v13.5" /></>,
  pr: <><circle cx="6" cy="6" r="2.5" /><circle cx="6" cy="18" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="M6 8.5v7M18 15.5V9a3 3 0 0 0-3-3h-3.5" /><path d="M13.5 3.5L11 6l2.5 2.5" /></>,
  loop: <><path d="M4 12a8 8 0 0 1 14-5.3L20 9" /><path d="M20 3.5V9h-5.5" /><path d="M20 12a8 8 0 0 1-14 5.3L4 15" /><path d="M4 20.5V15h5.5" /></>,
  rocket: <><path d="M9 15l-3-3c2-6 6.5-9 13-9 0 6.5-3 11-10 12z" /><circle cx="15" cy="9" r="1.5" /><path d="M6 12H3l2.5-3.5H9M12 18v3l3.5-2.5V15M5 19.5c.4-1.8 1.3-2.8 3-3.3" /></>,
  wrench: <path d="M14.5 3.5a5 5 0 0 0-4.6 6.9L3 17.3 6.7 21l6.9-6.9A5 5 0 0 0 20.5 9.5l-3 3-3.2-.8-.8-3.2 3-3a5 5 0 0 0-2-2z" />,
};

export function Icon({ name, size = 18 }: { name: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {SHAPES[name]}
    </svg>
  );
}
