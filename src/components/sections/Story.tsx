import Reveal from "@/components/ui/Reveal";
import Receipt from "@/components/ui/Receipt";

const TECH = [
  "React", "Node.js", "MongoDB", "Express", "TypeScript", "Next.js",
  "Tailwind", "JWT", "REST APIs", "Git", "Razorpay", "PostgreSQL",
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
            Three projects, end to end.
            <br />
            <span className="text-mist">One invoice app that reads its own receipts.</span>
            <br />
            <span className="text-amber">All of the code on GitHub.</span>
          </p>
        </Reveal>
      </div>

      {/* the paragraph and the receipt side by side, so the section has no empty middle */}
      <div className="max-w-5xl mx-auto px-6 mt-16 grid gap-14 md:grid-cols-[1.1fr_1fr] items-start">
        <Reveal delay={0.15}>
          <p className="text-mist text-lg leading-relaxed text-center md:text-left md:pt-10">
            Full-stack developer who started with the MERN stack and went deeper
            into the backend: PostgreSQL, background job queues, file storage,
            and keeping a record correct when two people click the same button.
            I&apos;ve built payment flows with Razorpay, JWT auth with role-based
            access, and REST APIs from the schema up to deployment.
          </p>
        </Reveal>
        <Receipt />
      </div>
    </section>
  );
}
