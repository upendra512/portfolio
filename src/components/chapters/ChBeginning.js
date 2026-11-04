import Reveal from "@/components/Reveal";
import { beginning } from "@/data/journey";

export default function ChBeginning() {
  return (
    <section id="beginning" className="chapter-section chapter--beginning bg-transparent text-paper py-28 sm:py-36">
      <div className="chapter-shell">
        <div className="chapter-signal" aria-hidden="true"><span>01</span><b>ORIGIN / SYSTEMS</b></div>
        <Reveal>
          <p className="chapter-kicker font-mono text-[11px] tracking-[0.3em] uppercase text-fog">01 — The Beginning · Thinking in systems</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="chapter-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05] mt-6">
            Engineering taught me a way of thinking.
          </h2>
        </Reveal>
        <div className="chapter-content">
        <Reveal delay={160}>
          <p className="text-lg sm:text-xl text-mist/90 mt-10 leading-relaxed">{beginning.paras[0]}</p>
        </Reveal>
        <Reveal delay={220}>
          <p className="text-base sm:text-lg text-fog mt-6 leading-relaxed">{beginning.paras[1]}</p>
        </Reveal>
        <Reveal delay={280}>
          <p className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight mt-12">
            {beginning.pull}
          </p>
        </Reveal>
        <Reveal delay={340}>
          <p className="text-base sm:text-lg text-fog mt-6 leading-relaxed">{beginning.after}</p>
        </Reveal>
        </div>
      </div>
    </section>
  );
}
