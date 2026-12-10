"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

/**
 * A speech bubble for the mascot. Anything inside <MascotMood> can make her
 * say something (hovering a button, copying the email…); when nobody has
 * said anything for a while she says her idle line once.
 */

type MascotMoodValue = {
  line: string;
  say: (line: string | null) => void;
};

const MascotMoodContext = createContext<MascotMoodValue | null>(null);

export function MascotMood({
  initial,
  idle,
  idleAfterMs = 7000,
  children,
}: {
  initial: string;
  idle?: string;
  idleAfterMs?: number;
  children: ReactNode;
}) {
  const [line, setLine] = useState(initial);
  const touched = useRef(false);

  // say(null) goes back to the resting line
  const say = useCallback(
    (next: string | null) => {
      touched.current = true;
      setLine(next ?? initial);
    },
    [initial],
  );

  useEffect(() => {
    if (!idle) return;
    const timer = window.setTimeout(() => {
      if (!touched.current) setLine(idle);
    }, idleAfterMs);
    return () => window.clearTimeout(timer);
  }, [idle, idleAfterMs]);

  return (
    <MascotMoodContext.Provider value={{ line, say }}>
      {children}
    </MascotMoodContext.Provider>
  );
}

export function useMascotSay() {
  const ctx = useContext(MascotMoodContext);
  return ctx?.say ?? (() => {});
}

export function MascotBubble({
  className = "",
  tail = "left",
  live = false,
}: {
  className?: string;
  tail?: "left" | "right";
  /** announce changes to screen readers (for confirmations like "copied") */
  live?: boolean;
}) {
  const ctx = useContext(MascotMoodContext);
  if (!ctx) return null;
  return (
    <div
      className={`mascot-bubble ${tail === "left" ? "rounded-bl-none" : "rounded-br-none"} ${className}`}
      aria-live={live ? "polite" : undefined}
      aria-hidden={live ? undefined : true}
    >
      {/* the key restarts the pop animation on every new line */}
      <span key={ctx.line} className="mascot-bubble-text">
        {ctx.line}
      </span>
    </div>
  );
}
