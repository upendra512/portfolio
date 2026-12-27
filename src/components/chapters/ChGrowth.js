import Reveal from "@/components/Reveal";
import { gtm, gtmStages, productContext } from "@/data/journey";
import CylinderDeck from "@/components/CylinderDeck";

export default function ChGrowth() {
  return (
    <section id="growth" className="chapter-section chapter--growth bg-black/30 text-paper py-28 sm:py-36 backdrop-blur-[2px]">
      <div className="chapter-shell">
        <div className="chapter-signal" aria-hidden="true"><span>02</span><b>GROWTH / MOTION</b></div>
        <Reveal>
          <p className="chapter-kicker font-mono text-[11px] tracking-[0.3em] uppercase text-fog">02 — Building for growth</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="chapter-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05] mt-6">
            OpenflowAI × DVYB.
            <br />
            <span className="text-fog">The growth engine around the product.</span>
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="font-mono text-[11px] tracking-[0.25em] uppercase text-fog mt-9">{gtm.role}</p>
          <p className="text-fog text-base sm:text-lg mt-4 max-w-2xl leading-relaxed">{gtm.intro}</p>
          <div className="growth-visit" data-testid="growth-visit-links">
            {[
              { label: "Visit OpenFlow AI", href: "https://openflowai.io/", id: "openflow" },
              { label: "Visit DVYB", href: "https://dvyb.ai/", id: "dvyb" },
            ].map((l) => (
              <a key={l.id} href={l.href} target="_blank" rel="noopener noreferrer" className="growth-visit__btn" data-testid={`visit-${l.id}-link`}>
                {l.label} <span className="growth-visit__arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </Reveal>

        <div className="mt-10" data-testid="gtm-workflow">
          <CylinderDeck
            items={gtmStages}
            label="360 degree GTM workflow"
            renderCard={(stage, index) => (
              <span className="cylinder-card__content">
                <span className="cylinder-card__top"><b>0{index + 1}</b><small>GTM ENGINE</small></span>
                <strong>{stage.title}</strong>
                <span>{stage.text}</span>
              </span>
            )}
          />
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-6">
          <Reveal className="border border-paper/15 p-7 sm:p-9">
            <div data-testid="product-context-dvyb">
              <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-fog">{productContext.dvyb.name} — product context</p>
              <p className="text-sm text-fog/90 mt-4 leading-relaxed">{productContext.dvyb.desc}</p>
              <div className="flex gap-10 mt-7">
                {productContext.dvyb.figures.map((f) => (
                  <div key={f.label} data-testid="dvyb-figure">
                    <p className="text-4xl sm:text-5xl font-extrabold tracking-tight">{f.value}</p>
                    <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-fog mt-2">{f.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={100} className="border border-paper/15 p-7 sm:p-9">
            <div data-testid="product-context-openflow">
              <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-fog">
                {productContext.openflow.name} — architecture
              </p>
              <p className="text-sm text-fog/90 mt-4 leading-relaxed">{productContext.openflow.desc}</p>
              <ul className="mt-7 space-y-3">
                {productContext.openflow.facts.map((f) => (
                  <li key={f} className="flex gap-3 text-sm text-paper/85 leading-relaxed">
                    <span className="mt-2 h-1 w-1 bg-paper/60 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <p className="text-fog text-base sm:text-lg mt-10 max-w-2xl leading-relaxed border-l-2 border-paper/25 pl-6">
            {gtm.learned}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
