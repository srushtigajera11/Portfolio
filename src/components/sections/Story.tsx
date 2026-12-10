import Reveal from "@/components/ui/Reveal";
import Receipt from "@/components/ui/Receipt";

const TECH = [
  "React", "Node.js", "MongoDB", "Express", "TypeScript", "Next.js",
  "Tailwind", "JWT", "REST APIs", "Git", "Razorpay", "SQL",
];

export default function Story() {
  return (
    <section className="relative py-28">
      {/* tech marquee */}
      <div className="overflow-hidden border-y border-cream/10 py-4 mb-24 select-none">
        <div className="marquee-track flex gap-10 w-max text-mist/70 text-sm uppercase tracking-widest">
          {[...TECH, ...TECH].map((t, i) => (
            <span key={i} className="flex items-center gap-10">
              {t} <span className="text-amber/60">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center">
        <Reveal>
          <p className="display text-3xl sm:text-5xl leading-tight text-cream">
            Six projects shipped.
            <br />
            <span className="text-mist">One invoice app that reads its own receipts.</span>
            <br />
            <span className="text-amber">Zero stuck on localhost.</span>
          </p>
        </Reveal>
      </div>

      {/* the paragraph and the receipt side by side, so the section has no empty middle */}
      <div className="max-w-5xl mx-auto px-6 mt-16 grid gap-14 md:grid-cols-[1.1fr_1fr] items-start">
        <Reveal delay={0.15}>
          <p className="text-mist text-lg leading-relaxed text-center md:text-left md:pt-10">
            Working MERN stack developer, currently building something on the
            side that even she can&apos;t fully explain
            yet — that&apos;s how the good ones start. Fluent in React, Node, and
            explaining why the bug was &quot;actually a feature&quot;. Payment gateways,
            auth flows, REST APIs — and the occasional 2 a.m. fix that turned
            out to be a missing comma.
          </p>
        </Reveal>
        <Receipt />
      </div>
    </section>
  );
}
