import { useEffect, useState } from "react";
import Reveal from "@/components/Reveal";
import TransparentVideo from "@/components/TransparentVideo";
import { intro } from "@/data/journey";

export default function ChIntro({ onStart, onSkip }) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / Math.max(window.innerHeight, 1))));
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  return (
    <section
      id="intro"
      className="hero-section relative min-h-screen flex items-center overflow-hidden bg-void/80"
      style={{ "--hero-progress": scrollProgress }}
    >
      <div className="hero-atmosphere" aria-hidden="true" />
      <div className="hero-layout mx-auto max-w-7xl px-6 sm:px-10 py-24 lg:py-28 w-full grid lg:grid-cols-[1.12fr_0.88fr] gap-10 lg:gap-16 items-center">
        <div>
          <Reveal>
            <div className="hero-eyebrow" aria-label={intro.eyebrow}>
              <div className="hero-eyebrow__viewport">
                <div className="hero-eyebrow__track">
                  <span>{intro.eyebrow}</span>
                  <span aria-hidden="true">{intro.eyebrow}</span>
                </div>
              </div>
              <span className="hero-eyebrow__signal" aria-hidden="true" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="hero-title text-[11vw] sm:text-6xl lg:text-8xl font-extrabold tracking-[-0.06em] leading-[0.94] mt-8">
              <span className="glitch" data-text={intro.headlineA}>{intro.headlineA}</span>{" "}
              {intro.headlineB && <span className="text-fog">{intro.headlineB}</span>}
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="hero-copy text-mist/90 text-base sm:text-lg mt-8 max-w-2xl leading-relaxed">{intro.para}</p>
          </Reveal>
          <Reveal delay={300}>
            <div className="hero-actions flex flex-wrap items-center gap-6 mt-10">
              <button
                data-testid="hero-start-btn"
                onClick={onStart}
                className="hero-cta bg-paper text-ink font-accent font-semibold hover:bg-signal hover:text-paper transition-colors duration-200"
              >
                Start the journey
              </button>
              <button
                data-testid="hero-skip-btn"
                onClick={onSkip}
                className="hero-skip font-mono uppercase text-fog underline underline-offset-8 decoration-paper/30 hover:text-paper transition-colors"
              >
                Skip to experience
              </button>
            </div>
            <div className="hero-scroll-cue font-mono" aria-hidden="true">
              <span className="hero-scroll-cue__line" />
              <span>Scroll to explore</span>
            </div>
          </Reveal>
        </div>
        <Reveal delay={250} className="hidden sm:flex justify-center lg:justify-end">
          <div className="hero-visual text-center">
            <TransparentVideo
              className="hero-animation"
              src={`${process.env.PUBLIC_URL || ""}/media/hero-future.mp4`}
              ariaLabel="Abstract futuristic animation"
            />
            <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-fog mt-5">A future in motion</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
