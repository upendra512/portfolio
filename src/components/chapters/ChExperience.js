import Reveal from "@/components/Reveal";
import { experience } from "@/data/journey";
import CylinderDeck from "@/components/CylinderDeck";

export default function ChExperience() {
  return (
    <section id="experience" className="chapter-section chapter--experience bg-transparent text-paper py-28 sm:py-36">
      <div className="chapter-shell">
        <div className="chapter-signal" aria-hidden="true"><span>03</span><b>FRONTIERS / FIELDWORK</b></div>
        <Reveal>
          <p className="chapter-kicker font-mono text-[11px] tracking-[0.3em] uppercase text-fog">03 — Exploring new frontiers · Experience</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="chapter-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05] mt-6 max-w-3xl">
            Research and product work, in three entries.
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <div className="mt-10" data-testid="experience-list">
            <CylinderDeck
              items={experience}
              label="360 degree experience deck"
              renderCard={(entry, index) => (
                <span className="cylinder-card__content">
                  <span className="cylinder-card__top"><b>0{index + 1}</b><small>{entry.status || "EXPERIENCE"}</small></span>
                  <strong>{entry.org}</strong>
                  <small>{entry.role}{entry.field ? ` — ${entry.field}` : ""}</small>
                  <span>{entry.title || entry.summary}</span>
                  {entry.id === "deakin" && entry.expanded?.approach && (
                    <em>{entry.expanded.approach}</em>
                  )}
                </span>
              )}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
