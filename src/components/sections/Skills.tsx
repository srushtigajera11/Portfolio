"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { skillGroups, type Skill } from "@/data/skills";
import { projects } from "@/data/projects";
import Reveal from "@/components/ui/Reveal";

/**
 * Skills as a mechanical keyboard. Every keycap is a skill: click it, or
 * type its letter on your real keyboard, and the panel below lists the
 * projects that used it. When the section first comes into view the board
 * "types" a short demo on its own.
 */

type Key = Skill & { id: string; shortcut: string; usedBy: string[] };

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const shortTitle = (title: string) => title.split(" – ")[0];

function projectsFor(skill: Skill): string[] {
  const names = (skill.matches ?? [skill.label]).map(norm);
  const all = skill.matches?.includes("*")
    ? projects
    : projects.filter((p) => p.stack.some((t) => names.includes(norm(t))));
  const extra = projects.filter((p) => skill.usedIn?.some((u) => p.title.startsWith(u)));
  return [...new Set([...all, ...extra].map((p) => shortTitle(p.title)))];
}

// Letters for frontend/backend keys (first free letter of the label, else
// any free letter); digits for the tools row, like a number row.
const ROWS: { title: string; keys: Key[] }[] = (() => {
  const used = new Set<string>();
  const pickLetter = (label: string) => {
    const fromLabel = [...label.toUpperCase()].find((c) => /[A-Z]/.test(c) && !used.has(c));
    const letter = fromLabel ?? [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].find((c) => !used.has(c)) ?? "";
    used.add(letter);
    return letter;
  };
  return skillGroups.map((group) => ({
    title: group.title,
    keys: group.items.map((skill, i) => ({
      ...skill,
      id: `${group.title}-${skill.label}`,
      shortcut: group.title === "Tools" ? String(i + 1) : pickLetter(skill.label),
      usedBy: projectsFor(skill),
    })),
  }));
})();

const ALL_KEYS = ROWS.flatMap((r) => r.keys);
const BY_SHORTCUT = new Map(ALL_KEYS.map((k) => [k.shortcut, k]));
const DEMO = ["Next.js", "Node.js", "PostgreSQL", "React.js"];
const MOD_LABEL: Record<string, string> = { Frontend: "tab", Backend: "caps", Tools: "shift" };

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useRef(false);
  const demoTimers = useRef<number[]>([]);
  const [down, setDown] = useState<Set<string>>(new Set());
  const [selected, setSelected] = useState<Key | null>(null);

  const press = useCallback((key: Key) => {
    setSelected(key);
    setDown((s) => new Set(s).add(key.id));
    window.setTimeout(() => {
      setDown((s) => {
        const next = new Set(s);
        next.delete(key.id);
        return next;
      });
    }, 170);
  }, []);

  const stopDemo = useCallback(() => {
    demoTimers.current.forEach((t) => window.clearTimeout(t));
    demoTimers.current = [];
  }, []);

  // track visibility; play the demo once on first view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let played = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        inView.current = entry.isIntersecting;
        if (entry.isIntersecting && !played && !reduced) {
          played = true;
          DEMO.forEach((label, i) => {
            const key = ALL_KEYS.find((k) => k.label === label);
            if (key) demoTimers.current.push(window.setTimeout(() => press(key), 500 + i * 420));
          });
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      stopDemo();
    };
  }, [press, stopDemo]);

  // the visitor's real keyboard presses the matching keycap
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!inView.current || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      const key = BY_SHORTCUT.get(e.key.toUpperCase());
      if (!key) return;
      stopDemo();
      press(key);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [press, stopDemo]);

  const SelectedIcon = selected?.icon;

  return (
    <section id="skills" ref={sectionRef} className="py-28">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <h2 className="display text-4xl sm:text-6xl text-cream mb-4">
            Skills, <span className="outline-text">typed</span>
          </h2>
          <p className="text-mist mb-12 max-w-xl">
            Every key is a skill I&apos;ve shipped with. Click one, or type on
            your own keyboard: try <kbd className="font-code text-amber">R</kbd>,{" "}
            <kbd className="font-code text-amber">N</kbd> or{" "}
            <kbd className="font-code text-amber">P</kbd>.
          </p>
        </Reveal>

        <div className="keyboard-stage">
          <div className="keyboard">
            <div className="flex items-center justify-between mb-4 px-1">
              <span className="font-code text-[10px] uppercase tracking-[0.25em] text-denim">
                SG-87 · stack edition
              </span>
              <span className="flex items-center gap-2 font-code text-[10px] uppercase text-mist">
                <span className="w-1.5 h-1.5 rounded-full bg-amber shadow-[0_0_8px_var(--color-amber)]" />
                caps: always
              </span>
            </div>

            <div className="space-y-3">
              {ROWS.map((row) => (
                <div
                  key={row.title}
                  className="grid grid-cols-4 sm:grid-cols-5 gap-2 md:flex md:gap-2"
                >
                  <div className="keycap-mod col-span-4 sm:col-span-5" aria-hidden>
                    <span className="font-code text-[10px] opacity-60">{MOD_LABEL[row.title]}</span>
                    <span className="text-xs font-semibold">{row.title}</span>
                  </div>
                  {row.keys.map((key) => {
                    const Icon = key.icon;
                    const isDown = down.has(key.id);
                    const isSel = selected?.id === key.id;
                    return (
                      <button
                        key={key.id}
                        type="button"
                        aria-pressed={isSel}
                        aria-keyshortcuts={key.shortcut}
                        onClick={() => {
                          stopDemo();
                          press(key);
                        }}
                        className={`keycap md:flex-1 md:min-w-0 ${isDown ? "is-down" : ""} ${isSel ? "is-selected" : ""}`}
                      >
                        <span className="keycap-legend font-code">{key.shortcut}</span>
                        {Icon && <Icon className="text-xl shrink-0" aria-hidden />}
                        <span className="text-[11px] leading-tight text-center">{key.label}</span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* what the pressed key "prints" */}
        <div
          aria-live="polite"
          className="mt-10 min-h-[7.5rem] rounded-2xl border border-denim/25 bg-ink-soft/80 p-5 sm:p-6 flex gap-5 items-start"
        >
          {selected ? (
            <>
              {SelectedIcon && <SelectedIcon className="text-4xl text-amber shrink-0 mt-1" aria-hidden />}
              <div className="min-w-0">
                <p className="font-code text-xs text-denim">
                  $ where-used <span className="text-cream">&quot;{selected.label}&quot;</span>
                </p>
                <h3 className="display text-2xl text-cream mt-1">{selected.label}</h3>
                {selected.usedBy.length > 0 ? (
                  <ul className="flex flex-wrap gap-2 mt-3">
                    {selected.usedBy.map((title) => (
                      <li key={title}>
                        <a
                          href="#work"
                          className="inline-block text-sm border border-amber/40 text-amber hover:bg-amber hover:text-ink rounded-full px-3 py-1 transition-colors"
                        >
                          {title}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-mist text-sm mt-2">
                    {selected.note ?? "In the toolbox. Not in a listed project yet."}
                  </p>
                )}
              </div>
            </>
          ) : (
            <p className="font-code text-sm text-mist self-center">
              <span className="text-amber">$</span> press a key to see where I used it
              <span className="caret" aria-hidden />
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
