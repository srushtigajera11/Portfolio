import { site } from "@/data/site";
import Mascot from "@/components/ui/Mascot";
import Reveal from "@/components/ui/Reveal";
import HeroActions from "@/components/ui/HeroActions";
import { MascotBubble, MascotMood } from "@/components/ui/MascotBubble";
import Greeting from "@/components/ui/Greeting";
import RoleCycler from "@/components/ui/RoleCycler";
import ScrambleName from "@/components/ui/ScrambleName";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* backdrop glow */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 70% 45%, rgba(234,200,110,0.08), transparent 70%)",
        }}
      />

      <MascotMood
        initial="psst. i follow your cursor."
        idle="still here? the projects are just below."
      >
      <div className="relative max-w-6xl mx-auto px-6 pt-24 pb-12 grid gap-10 md:grid-cols-[1.2fr_1fr] items-center w-full">
        <div>
          <Reveal>
            <p className="border-l-2 border-amber pl-3 text-sm text-mist mb-6">
              {site.status}
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <Greeting />
          </Reveal>

          <Reveal delay={0.1}>
            <ScrambleName first="Srushti" last="Gajera" />
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-5 text-lg sm:text-xl text-cream/90">
              <span className="text-mist">certified*</span>{" "}
              <RoleCycler roles={site.roles} />
            </p>
            <p className="mt-4 text-mist max-w-md leading-relaxed">
              {site.tagline}
            </p>
            <p className="mt-2 text-xs text-mist/80">
              *certification pending. skills very much not.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <HeroActions />
          </Reveal>
        </div>

        <Reveal delay={0.25} y={24}>
          <div className="relative pt-14">
            <div className="mascot-glow" aria-hidden />
            {/* construction drawing behind her, in the blueprint style */}
            <svg
              aria-hidden
              viewBox="0 0 400 400"
              className="absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 w-[108%] max-w-[470px] pointer-events-none"
              fill="none"
              stroke="var(--color-denim)"
            >
              <circle cx="200" cy="200" r="168" strokeOpacity="0.35" strokeDasharray="6 6" />
              <circle cx="200" cy="200" r="118" strokeOpacity="0.18" />
              <line x1="200" y1="10" x2="200" y2="390" strokeOpacity="0.22" strokeDasharray="2 6" />
              <line x1="10" y1="200" x2="390" y2="200" strokeOpacity="0.22" strokeDasharray="2 6" />
              {/* radius dimension */}
              <line x1="200" y1="200" x2="319" y2="81" strokeOpacity="0.5" />
              <path d="M319 81 l-10 2 l8 8 z" fill="var(--color-denim)" fillOpacity="0.6" stroke="none" />
              <text x="286" y="70" fill="var(--color-denim)" fillOpacity="0.8" stroke="none" fontSize="11" className="font-code">R 168</text>
              <text x="396" y="22" textAnchor="end" fill="var(--color-denim)" fillOpacity="0.8" stroke="none" fontSize="10" className="font-code">FIG. 01 · MASCOT, LIVE</text>
            </svg>
            <MascotBubble className="absolute top-0 left-0 sm:left-2 z-10" />
            <Mascot className="relative max-w-xs sm:max-w-sm mx-auto" />
          </div>
        </Reveal>
      </div>
      </MascotMood>
    </section>
  );
}
