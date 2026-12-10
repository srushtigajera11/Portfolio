"use client";

import { useEffect, useState } from "react";

/**
 * Blueprint paper extras (the grid itself is the body background in
 * globals.css): a vignette, and a ruler down the left edge whose labels
 * count the page's height in px as you scroll.
 */
const LABEL_EVERY = 240; // px, every second major grid line

export default function Blueprint() {
  const [labels, setLabels] = useState(0);

  useEffect(() => {
    const update = () =>
      setLabels(Math.floor(document.documentElement.scrollHeight / LABEL_EVERY));
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="blueprint-vignette" aria-hidden />
      <div className="blueprint-ruler hidden md:block" aria-hidden>
        {Array.from({ length: labels }, (_, i) => (
          <span
            key={i}
            className="font-code absolute left-0.5 text-[9px] leading-none text-denim/70 -rotate-90 origin-top-left"
            style={{ top: (i + 1) * LABEL_EVERY + 18 }}
          >
            {(i + 1) * LABEL_EVERY}
          </span>
        ))}
      </div>
    </>
  );
}
