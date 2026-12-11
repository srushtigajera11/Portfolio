"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { journey, type JourneyStop } from "@/data/journey";
import Reveal from "@/components/ui/Reveal";

gsap.registerPlugin(ScrollTrigger);

/**
 * The journey as a git log: each stop is a commit on main, newest first.
 * A stop marked `side` is drawn on a branch that forks off the latest main
 * commit and hasn't merged yet. The main line draws itself on scroll.
 */

// lane centres in px: main on the left, the side branch one lane right
const MAIN_X = 8;
const SIDE_X = 32;

function CommitHeader({ stop }: { stop: JourneyStop }) {
  const isHead = stop.branch?.startsWith("HEAD");
  return (
    <div className="font-code flex flex-wrap items-center gap-x-2 gap-y-1 text-xs mb-1.5">
      <span className="text-amber">{stop.hash}</span>
      {stop.branch && (
        <span
          className={`rounded-full border px-2 py-px ${
            isHead ? "border-amber/50 text-amber" : "border-denim/50 text-denim"
          }`}
        >
          {stop.branch}
        </span>
      )}
      <span className="text-mist">· {stop.period}</span>
    </div>
  );
}

function CommitBody({ stop }: { stop: JourneyStop }) {
  return (
    <>
      <CommitHeader stop={stop} />
      <h3 className="display text-2xl text-cream">{stop.title}</h3>
      <div className="text-sm text-denim mt-0.5">{stop.place}</div>
      <ul className="mt-3 space-y-1.5 text-sm text-mist leading-relaxed">
        {stop.points.map((pt) => (
          <li key={pt}>— {pt}</li>
        ))}
      </ul>
    </>
  );
}

function Node({ x, hollow }: { x: number; hollow?: boolean }) {
  return (
    <span
      className={`absolute top-1.5 w-4 h-4 rounded-full border-2 ${
        hollow ? "border-denim bg-ink" : "border-amber bg-ink"
      }`}
      style={{ left: x - 8 }}
      aria-hidden
    />
  );
}

export default function Journey() {
  const lineRef = useRef<HTMLDivElement>(null);
  const side = journey.filter((s) => s.side);
  const main = journey.filter((s) => !s.side);

  useEffect(() => {
    const line = lineRef.current;
    if (!line) return;
    const tween = gsap.fromTo(
      line,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: line.parentElement,
          start: "top 70%",
          end: "bottom 60%",
          scrub: 0.5,
        },
      },
    );
    return () => { tween.scrollTrigger?.kill(); tween.kill(); };
  }, []);

  return (
    <section id="journey" className="py-28">
      <div className="max-w-4xl mx-auto px-6">
        <Reveal>
          <h2 className="display text-4xl sm:text-6xl text-cream">
            The <span className="outline-text">journey</span> so far
          </h2>
          <p className="font-code text-sm text-mist mt-4 mb-16">
            <span className="text-amber">$</span> git log --graph --oneline career
          </p>
        </Reveal>

        {/* side-branch commits: drawn one lane right, curving into main below */}
        {side.map((stop) => (
          <Reveal key={stop.hash}>
            <div className="relative pl-14 pb-16">
              <svg
                aria-hidden
                className="absolute left-0 top-[14px] bottom-0 w-10 h-[calc(100%-14px)] overflow-visible"
                viewBox="0 0 40 100"
                preserveAspectRatio="none"
              >
                <path
                  d={`M ${SIDE_X} 0 C ${SIDE_X} 55, ${MAIN_X} 45, ${MAIN_X} 100`}
                  fill="none"
                  stroke="var(--color-denim)"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <Node x={SIDE_X} hollow />
              <CommitBody stop={stop} />
            </div>
          </Reveal>
        ))}

        {/* main */}
        <div className="relative">
          <div
            ref={lineRef}
            className="absolute top-0 bottom-2 w-px bg-amber/70 origin-top"
            style={{ left: MAIN_X }}
          />
          <div className="space-y-16">
            {main.map((stop, i) => (
              <Reveal key={stop.hash} delay={i * 0.05}>
                <div className="relative pl-14">
                  <Node x={MAIN_X} />
                  <CommitBody stop={stop} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
