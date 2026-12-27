import Reveal from "@/components/Reveal";
import SystemsEngine from "@/components/SystemsEngine";
import { beginning } from "@/data/journey";
import "@/beginning-v2.css";

const SPECS = [
  { k: "Degree", v: "Mechanical Engineering & Manufacturing Science, IIT Kharagpur" },
  { k: "Micro-specialisation", v: "Artificial Intelligence and Applications" },
  { k: "Hands-on", v: "Robotics, mechatronics and battery modelling" },
];

const NOTES = ["01 / Component analysis", "02 / System constraints", "03 / Measurement", "04 / Iteration"];

export default function ChBeginning() {
  return (
    <section id="beginning" className="chapter-section chapter--beginning beginning-v2 bg-transparent text-paper py-28 sm:py-36">
      <div className="chapter-shell">
        <div className="chapter-signal" aria-hidden="true"><span>01</span><b>ORIGIN / SYSTEMS</b></div>
        <div className="beginning-grid">
          <div className="beginning-text">
            <Reveal>
              <p className="chapter-kicker font-mono text-[11px] tracking-[0.3em] uppercase text-fog">01 — The Beginning · Thinking in systems</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="beginning-title" data-testid="beginning-title">
                I learned to <span className="beginning-title__accent">think in systems.</span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <dl className="beginning-specs" data-testid="beginning-specs">
                {SPECS.map((s) => (
                  <div key={s.k} className="beginning-spec">
                    <dt>{s.k}</dt>
                    <dd>{s.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={220}>
              <p className="beginning-copy">Complex systems become approachable when you break them into the parts that matter.</p>
            </Reveal>
            <Reveal delay={260}>
              <p className="beginning-pull" data-testid="beginning-pull">{beginning.pull}</p>
            </Reveal>
            <Reveal delay={300}>
              <p className="beginning-copy">Models are only half the story. Measurement and iteration close the gap to reality.</p>
            </Reveal>
            <Reveal delay={340}>
              <p className="beginning-copy beginning-copy--after">{beginning.after}</p>
            </Reveal>
          </div>
          <Reveal delay={200} className="beginning-visual">
            <div className="systems-engine" data-testid="systems-engine">
              <SystemsEngine />
              {NOTES.map((n, i) => (
                <span key={n} className={`systems-note systems-note--${i + 1}`} data-testid={`systems-note-${i + 1}`}>{n}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
