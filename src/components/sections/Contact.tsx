import { site, socials } from "@/data/site";
import Reveal from "@/components/ui/Reveal";
import ContactCta from "@/components/ui/ContactCta";

export default function Contact() {
  return (
    <section id="contact" className="relative pt-32 pb-10 overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 100%, rgba(234,200,110,0.1), transparent 70%)",
        }}
      />

      <div className="relative max-w-5xl mx-auto px-6 text-center">
        <Reveal>
          <p className="text-xs uppercase tracking-widest text-amber mb-6">
            {site.status}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="display text-5xl sm:text-6xl lg:text-7xl text-cream">
            Got a bug, a role,
            <br />
            or a mystery project?
            <br />
            <span className="text-amber">Send it over.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <ContactCta email={site.email}>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-mist">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber transition-colors"
                >
                  {s.label} ↗
                </a>
              ))}
            </div>
          </ContactCta>
        </Reveal>

        {/* drawing title block, like the corner of a blueprint sheet */}
        <div className="font-code mt-20 mb-4 mx-auto max-w-xl grid grid-cols-2 sm:grid-cols-4 border border-denim/30 text-left text-[10px] uppercase tracking-wider">
          {[
            ["Drawing", "Portfolio"],
            ["Drawn by", site.name],
            ["Sheet", "1 of 1"],
            ["Rev", String(new Date().getFullYear())],
          ].map(([k, v]) => (
            <div key={k} className="border-denim/30 border-r border-b px-3 py-2 even:border-r-0 nth-[n+3]:border-b-0 sm:border-b-0 sm:even:border-r sm:last:border-r-0">
              <div className="text-denim/80">{k}</div>
              <div className="text-cream mt-0.5 normal-case tracking-normal text-xs">{v}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-mist/80 pb-4">
          © {new Date().getFullYear()} {site.name} · built with Next.js, one very
          attentive mascot, and an irresponsible amount of coffee
        </p>
      </div>
    </section>
  );
}
