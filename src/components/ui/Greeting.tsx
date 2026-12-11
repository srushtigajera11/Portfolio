"use client";

import { useSyncExternalStore } from "react";

function greetingFor(hour: number) {
  if (hour < 5) return "Working late? Thanks for stopping by.";
  if (hour < 12) return "Good morning. Thanks for stopping by.";
  if (hour < 17) return "Good afternoon. Thanks for stopping by.";
  return "Good evening. Thanks for stopping by.";
}

const noSubscription = () => () => {};

/**
 * Time-aware one-liner. It depends on the visitor's clock, so the server
 * renders nothing and the browser fills it in (no hydration mismatch).
 */
export default function Greeting() {
  const line = useSyncExternalStore(
    noSubscription,
    () => greetingFor(new Date().getHours()),
    () => "",
  );

  return (
    <p className="text-sm text-mist min-h-5 transition-opacity duration-500">
      {line}
    </p>
  );
}
