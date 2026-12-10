"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { stats } from "@/data/site";

gsap.registerPlugin(ScrollTrigger);

/**
 * The stats, printed as a till receipt. It feeds out of the printer slot
 * once, in jerky printer steps, the first time it scrolls into view.
 */
export default function Receipt() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const paper = paperRef.current;
    if (!wrap || !paper) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      paper.style.transform = "none";
      return;
    }

    const tween = gsap.fromTo(
      paper,
      // y: 0 clears the px offset GSAP would otherwise parse from the
      // inline starting transform and keep for the whole tween
      { y: 0, yPercent: -100 },
      {
        yPercent: 0,
        duration: 2.4,
        ease: "steps(16)",
        scrollTrigger: { trigger: wrap, start: "top 75%", once: true },
      },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <div ref={wrapRef} className="max-w-sm mx-auto">
      {/* printer slot */}
      <div className="relative h-4 rounded-full bg-ink-soft border border-cream/15 shadow-[0_8px_24px_rgba(0,0,0,0.6)] z-10">
        <span className="absolute right-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-amber" aria-hidden />
      </div>

      <div className="-mt-2 px-3 pb-4 overflow-hidden">
        <div
          ref={paperRef}
          className="receipt"
          style={{ transform: "translateY(-100%)" }}
        >
          <div className="text-center">
            <p className="text-lg font-bold tracking-[0.3em]">RECEIPTRY</p>
            <p className="text-[11px] opacity-70 mt-1">ORDER #SG-0001 · CASHIER: THE MASCOT</p>
          </div>

          <hr className="receipt-rule" />

          <ul className="space-y-2.5 text-[13px]">
            {stats.map((s) => (
              <li key={s.label} className="flex items-baseline gap-2">
                <span>{s.label}</span>
                <span className="flex-1 border-b border-dotted border-ink/40 translate-y-[-3px]" aria-hidden />
                <span className="font-bold">
                  ×{s.value}
                  {s.suffix}
                </span>
              </li>
            ))}
          </ul>

          <hr className="receipt-rule" />

          <div className="flex items-baseline justify-between gap-4 text-sm font-bold">
            <span>TOTAL</span>
            <span className="text-right">1 developer, ready to start</span>
          </div>

          <hr className="receipt-rule" />

          <p className="text-center text-[11px] opacity-70">
            NO REFUNDS. BUGS FIXED FOR FREE.
          </p>
          <div className="receipt-barcode mt-3" aria-hidden />
        </div>
      </div>
    </div>
  );
}
