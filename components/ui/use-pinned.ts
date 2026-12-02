"use client";

import { useEffect, useState } from "react";

// pin a scene only where there is room for it and the visitor has not asked for less motion
const PIN_QUERY = "(min-width: 900px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)";

/** True when scroll-pinned scenes should hold the screen. */
export function usePinned() {
  const [pinned, setPinned] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(PIN_QUERY), sync = () => setPinned(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return pinned;
}
