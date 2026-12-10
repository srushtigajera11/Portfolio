"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import Magnetic from "@/components/ui/Magnetic";
import { MascotBubble, MascotMood, useMascotSay } from "@/components/ui/MascotBubble";

/** Email button that copies the address; the mascot below reacts. */
function CopyEmail({ email }: { email: string }) {
  const say = useMascotSay();
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      say("copied. she's already drafting a reply.");
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // clipboard blocked (e.g. insecure context): fall back to the mail app
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <Magnetic strength={0.25}>
        <button
          type="button"
          onClick={copy}
          className="inline-block bg-amber hover:bg-amber-deep active:scale-[0.98] text-ink font-semibold rounded-full px-10 py-5 text-lg transition"
        >
          {copied ? "Copied to clipboard ✓" : email}
        </button>
      </Magnetic>
      <p className="text-xs text-mist">
        click to copy ·{" "}
        <a href={`mailto:${email}`} className="underline underline-offset-4 hover:text-amber transition-colors">
          or open your mail app
        </a>
      </p>
    </div>
  );
}

export default function ContactCta({ email, children }: { email: string; children?: ReactNode }) {
  return (
    <MascotMood initial="she'll be waiting 👋">
      <div className="mt-12 flex flex-col items-center gap-6">
        <CopyEmail email={email} />
        {children}
      </div>

      {/* mascot waves goodbye */}
      <div className="relative w-40 mx-auto mt-16">
        <Image
          src="/mascot/look_up.webp"
          alt=""
          width={543}
          height={701}
          className="w-full h-auto"
        />
        <MascotBubble live className="absolute -top-12 left-1/2 -translate-x-1/2 sm:-top-6 sm:left-[85%] sm:translate-x-0 w-max max-w-[11rem] text-xs" />
      </div>
    </MascotMood>
  );
}
