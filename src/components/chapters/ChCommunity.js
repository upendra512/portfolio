import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";
import Constellation from "@/components/Constellation";
import { community } from "@/data/journey";

const STATS = [
  { value: 50, label: "organisers" },
  { value: 1000, label: "attendees" },
  { value: 500, label: "submissions" },
];
const PARTNERS = ["Bybit", "Avalanche", "Arbitrum", "ICP", "IEEE Blockchain Community"];

function Counter({ value, label }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(value);
      return undefined;
    }
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / 1600, 1);
        setN(Math.round(value * (1 - (1 - p) ** 3)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);

  return (
    <div ref={ref} className="community-stat" data-testid={`community-stat-${label}`}>
      <span className="community-stat__value">{n.toLocaleString("en-IN")}+</span>
      <span className="community-stat__label">{label}</span>
    </div>
  );
}

export default function ChCommunity() {
  return (
    <section id="community" className="chapter-section chapter--community community-v2 bg-black/30 text-paper py-28 sm:py-36 backdrop-blur-[2px]">
      <div className="chapter-shell">
        <div className="chapter-signal" aria-hidden="true"><span>04</span><b>PEOPLE / SIGNAL</b></div>
        <div className="community-head">
          <Reveal>
            <p className="chapter-kicker font-mono text-[11px] tracking-[0.3em] uppercase text-fog">04 — Bringing people together</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="community-title" data-testid="community-title">Building isn't a solo act.</h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="community-lead" data-testid="community-lead">I bring builders together. We make things happen.</p>
          </Reveal>
        </div>
        <div className="community-grid">
          <div className="community-text">
            <Reveal delay={120}>
              <p className="community-copy">{community.paras[0]}</p>
            </Reveal>
            <Reveal delay={160}>
              <p data-testid="community-eibs" className="community-copy community-copy--eibs">{community.eibs}</p>
            </Reveal>
            <Reveal delay={200}>
              <p className="community-copy community-copy--after">{community.after}</p>
            </Reveal>
          </div>
          <div className="community-side">
            <div className="community-sticky" data-testid="community-sticky">
              <Reveal delay={200}>
                <Constellation />
              </Reveal>
              <Reveal delay={260}>
                <div className="community-stats" data-testid="community-stats">
                  {STATS.map((s) => <Counter key={s.label} {...s} />)}
                </div>
              </Reveal>
              <Reveal delay={320}>
                <div className="community-partners" data-testid="community-partners">
                  {PARTNERS.map((p) => <span key={p} className="community-chip">{p}</span>)}
                  <span className="community-partners__note">among others</span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
