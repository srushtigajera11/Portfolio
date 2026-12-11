import { ImageResponse } from "next/og";
import { site } from "@/data/site";

// The preview card shown when the site is shared (LinkedIn, WhatsApp, X…).
// Generated once at build time.
export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#0c121a";
const CREAM = "#f2e8d5";
const AMBER = "#eac86e";
const MIST = "#bfb8ae";
const DENIM = "#7c9cbf";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: INK,
          backgroundImage: `linear-gradient(rgba(124,156,191,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(124,156,191,0.10) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
          color: CREAM,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 14,
              background: AMBER,
              color: INK,
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            {site.initials}
          </div>
          <div style={{ display: "flex", fontSize: 26, color: DENIM }}>
            {site.url.replace("https://", "")}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 104, fontWeight: 700, lineHeight: 1 }}>
            <span>Srushti&nbsp;</span>
            <span style={{ color: AMBER }}>Gajera</span>
          </div>
          <div style={{ display: "flex", fontSize: 40, marginTop: 24 }}>{site.role}</div>
          <div style={{ display: "flex", fontSize: 28, color: MIST, marginTop: 20, maxWidth: 960, lineHeight: 1.4 }}>
            {site.tagline}
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, fontSize: 24, color: MIST }}>
          {["React", "Next.js", "Node.js", "Express", "PostgreSQL", "MongoDB"].map((t) => (
            <div
              key={t}
              style={{ display: "flex", border: "1px solid rgba(242,232,213,0.25)", borderRadius: 999, padding: "6px 18px" }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
