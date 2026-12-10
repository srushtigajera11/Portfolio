"use client";

import Magnetic from "@/components/ui/Magnetic";
import { useMascotSay } from "@/components/ui/MascotBubble";

export default function HeroActions() {
  const say = useMascotSay();

  return (
    <div className="mt-9 flex flex-wrap items-center gap-6">
      <Magnetic>
        <a
          href="#contact"
          onMouseEnter={() => say("she types fast. reply faster.")}
          onMouseLeave={() => say(null)}
          onFocus={() => say("she types fast. reply faster.")}
          onBlur={() => say(null)}
          className="inline-block bg-amber hover:bg-amber-deep text-ink font-semibold rounded-full px-8 py-4 transition-colors"
        >
          Email me →
        </a>
      </Magnetic>
      <a
        href="#work"
        onMouseEnter={() => say("finally, someone curious.")}
        onMouseLeave={() => say(null)}
        onFocus={() => say("finally, someone curious.")}
        onBlur={() => say(null)}
        className="text-mist hover:text-cream transition-colors text-sm py-3"
      >
        See my projects ↓
      </a>
    </div>
  );
}
