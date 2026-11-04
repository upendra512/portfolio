import Reveal from "@/components/Reveal";
import { growthIdea } from "@/data/journey";

export default function ChNext() {
  return (
    <section id="next" className="chapter-section chapter--next bg-transparent text-paper py-28 sm:py-36">
      <div className="chapter-shell">
        <div className="chapter-signal" aria-hidden="true"><span>06</span><b>NEXT / HORIZON</b></div>
        <Reveal>
          <p className="chapter-kicker font-mono text-[11px] tracking-[0.3em] uppercase text-fog">05 — What comes next · Growth thinking</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="chapter-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05] mt-6">
            Where the signal points next.
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="text-lg sm:text-xl text-mist/90 mt-10 leading-relaxed">
            AI-native products, agentic workflows, product-led growth, GTM systems, emerging technology and communities
            of builders — that is the intersection I want to keep working in.
          </p>
        </Reveal>
        <Reveal delay={240}>
          <div data-testid="growth-idea-panel" className="border border-paper/20 bg-white/[0.03] backdrop-blur-sm p-7 sm:p-10 mt-14">
            <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-signal" data-testid="growth-idea-label">
              {growthIdea.label}
            </p>
            <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-4">{growthIdea.name}</h3>
            <p className="text-lg sm:text-xl mt-5 leading-relaxed font-semibold">{growthIdea.thesis}</p>
            <p className="text-sm sm:text-base text-mist/85 mt-4 leading-relaxed">{growthIdea.desc}</p>
            <p className="font-mono text-[11px] tracking-[0.1em] text-fog mt-6 leading-relaxed">{growthIdea.loop}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
