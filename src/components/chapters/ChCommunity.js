import Reveal from "@/components/Reveal";
import { community } from "@/data/journey";

export default function ChCommunity() {
  return (
    <section id="community" className="chapter-section chapter--community bg-black/30 text-paper py-28 sm:py-36 backdrop-blur-[2px]">
      <div className="chapter-shell">
        <div className="chapter-signal" aria-hidden="true"><span>04</span><b>PEOPLE / SIGNAL</b></div>
        <Reveal>
          <p className="chapter-kicker font-mono text-[11px] tracking-[0.3em] uppercase text-fog">04 — Bringing people together</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="chapter-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05] mt-6">
            Community is the other half of building.
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="chapter-copy text-lg sm:text-xl text-paper/85 mt-10 leading-relaxed">{community.paras[0]}</p>
        </Reveal>
        <Reveal delay={220}>
          <p
            data-testid="community-eibs"
            className="chapter-copy text-fog text-base sm:text-lg mt-8 leading-relaxed border-l-2 border-paper/25 pl-6"
          >
            {community.eibs}
          </p>
        </Reveal>
        <Reveal delay={280}>
          <p className="chapter-copy text-base sm:text-lg text-paper/70 mt-8 leading-relaxed">{community.after}</p>
        </Reveal>
      </div>
    </section>
  );
}
